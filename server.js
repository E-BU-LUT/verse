const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawn } = require('child_process');


// ── Config ──
const DATA_FILE = path.join(__dirname, 'data.json');

// ── Data helpers ──
function loadData() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const raw = fs.readFileSync(DATA_FILE, 'utf-8');
            const d = JSON.parse(raw);
            // Migrate old format
            if (!d.servers) d.servers = {};
            if (!d.dm) d.dm = {};
            return d;
        }
    } catch (e) {
        console.error('Error reading data file:', e.message);
    }
    return { servers: {}, dm: {} };
}

function saveData(data) {
    try {
        // Convert sets to arrays for JSON serialization
        const serializable = JSON.parse(JSON.stringify(data, (key, value) => {
            if (value instanceof Set) return Array.from(value);
            return value;
        }));
        fs.writeFileSync(DATA_FILE, JSON.stringify(serializable, null, 2), 'utf-8');
    } catch (e) {
        console.error('Error writing data file:', e.message);
    }
}

function initData() {
    const data = loadData();
    if (!data.servers) data.servers = {};
    if (!data.dm) data.dm = {};
    if (!data.users) data.users = {};
    saveData(data);
    return data;
}

// ── Auth Helpers ──
function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return { salt, hash };
}

function verifyPassword(password, salt, hash) {
    const freshHash = crypto.scryptSync(password, salt, 64).toString('hex');
    return freshHash === hash;
}

function getDmKey(user1, user2) {
    return [user1, user2].sort().join('::');
}

// ── In-Memory State ──
// voiceRooms: { serverId: { roomId: Set<username> } }
const voiceRoomsActive = {};

function getVoiceRoomsData(serverId) {
    const result = {};
    const rooms = voiceRoomsActive[serverId] || {};
    for (const roomId in rooms) {
        result[roomId] = Array.from(rooms[roomId]);
    }
    return result;
}

// ── Server setup ──
const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(__dirname));

// ── WebSocket ──
// connectedClients: ws -> { name, avatar, serverId }
const connectedClients = new Map();

function broadcast(message, excludeWs = null) {
    const payload = JSON.stringify(message);
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN && client !== excludeWs) {
            client.send(payload);
        }
    });
}

function broadcastToServer(serverId, message, excludeWs = null) {
    const payload = JSON.stringify(message);
    connectedClients.forEach((user, clientWs) => {
        if (user.serverId === serverId && clientWs.readyState === WebSocket.OPEN && clientWs !== excludeWs) {
            clientWs.send(payload);
        }
    });
}

function broadcastAll(message) {
    const payload = JSON.stringify(message);
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(payload);
        }
    });
}

function sendToWs(clientWs, message) {
    if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(message));
    }
}

function sendToUser(username, serverId, message) {
    const payload = JSON.stringify(message);
    connectedClients.forEach((user, clientWs) => {
        if (user.name === username && user.serverId === serverId && clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(payload);
        }
    });
}

function getOnlineUsers(serverId) {
    const users = [];
    const seen = new Set();
    connectedClients.forEach((user) => {
        if (user.serverId === serverId && !seen.has(user.name)) {
            seen.add(user.name);
            users.push({ name: user.name, avatar: user.avatar, status: 'online' });
        }
    });
    return users;
}

// Helper: get server safely
function getServer(data, serverId) {
    return data.servers[serverId] || null;
}

function isAdmin(srv, username) {
    return srv && (srv.owner === username || (Array.isArray(srv.admins) && srv.admins.includes(username)));
}

// Build the safe server info (no password hash)
function serverInfo(id, srv) {
    return {
        id,
        name: srv.name,
        hasPassword: !!srv.password,
        channels: srv.channels || [],
        voiceRooms: srv.voiceRooms || [],
        owner: srv.owner,
        admins: srv.admins || [],
        memberCount: 0 // filled dynamically
    };
}

wss.on('connection', (ws) => {
    console.log('New client connected');

    ws.on('message', (raw) => {
        let msg;
        try { msg = JSON.parse(raw); } catch (e) { return; }

        const data = loadData();

        switch (msg.type) {

            // ── Auth / Server lobby ──
            case 'login': {
                // msg: { name, password, isMetaMask, address, avatar }
                try {
                    let username = msg.name;
                    if (msg.isMetaMask) {
                        username = msg.address.substring(0, 6) + '...' + msg.address.substring(msg.address.length - 4);
                    }

                    if (!username || username.trim() === '') {
                        sendToWs(ws, { type: 'login_error', message: 'Geçersiz kullanıcı adı.' });
                        return;
                    }

                    if (!data.users[username]) {
                        // Register new user
                        const newUser = { avatar: msg.avatar, isMetaMask: !!msg.isMetaMask };
                        if (!msg.isMetaMask && msg.password) {
                            const { salt, hash } = hashPassword(msg.password);
                            newUser.salt = salt;
                            newUser.passwordHash = hash;
                        } else if (!msg.isMetaMask) {
                            // password empty => allowed based on user request "giriş işlemi zorunlu değil"
                        } else {
                            newUser.address = msg.address;
                        }
                        data.users[username] = newUser;
                        saveData(data);
                    } else {
                        // Existing user login check
                        const u = data.users[username];
                        if (msg.isMetaMask) {
                            if (!u.isMetaMask || u.address !== msg.address) {
                                sendToWs(ws, { type: 'login_error', message: 'Bu cüzdan başka bir hesaba ait.' });
                                return;
                            }
                        } else {
                            if (u.isMetaMask) {
                                sendToWs(ws, { type: 'login_error', message: 'Bu hesap MetaMask ile kayıtlı.' });
                                return;
                            }
                            if (u.passwordHash) {
                                if (!msg.password || !verifyPassword(msg.password, u.salt, u.passwordHash)) {
                                    sendToWs(ws, { type: 'login_error', message: 'Hatalı şifre.' });
                                    return;
                                }
                            }
                        }
                    }

                    // Store auth state temporarily on WS (until they join a server)
                    ws.authName = username;
                    ws.authAvatar = msg.avatar;

                    sendToWs(ws, { type: 'login_success', name: username, avatar: msg.avatar });
                } catch (err) {
                    sendToWs(ws, { type: 'login_error', message: 'Giriş sırasında hata oluştu.' });
                }
                break;
            }

            case 'get_servers': {
                // Return list of servers (without passwords)
                const list = Object.entries(data.servers).map(([id, srv]) => {
                    const info = serverInfo(id, srv);
                    info.memberCount = getOnlineUsers(id).length;
                    return info;
                });
                sendToWs(ws, { type: 'servers_list', servers: list });
                break;
            }

            case 'create_server': {
                // msg: { name, password? (plain), creatorName, creatorAvatar }
                const id = crypto.randomBytes(6).toString('hex');
                const newServer = {
                    name: msg.name,
                    password: msg.password ? msg.password : null,
                    owner: msg.creatorName,
                    admins: [msg.creatorName],
                    channels: [
                        { id: 'genel', name: 'genel', icon: '💬' },
                        { id: 'teknoloji', name: 'teknoloji', icon: '💻' }
                    ],
                    voiceRooms: [
                        { id: 'toplanti-1', name: 'Toplantı Odası 1' }
                    ],
                    messages: {},
                };
                // init messages for default channels
                newServer.channels.forEach(ch => { newServer.messages[ch.id] = []; });

                data.servers[id] = newServer;
                saveData(data);

                // Broadcast updated list
                const list = Object.entries(data.servers).map(([sid, srv]) => {
                    const info = serverInfo(sid, srv);
                    info.memberCount = getOnlineUsers(sid).length;
                    return info;
                });
                broadcastAll({ type: 'servers_list_update', servers: list });

                sendToWs(ws, { type: 'server_created', serverId: id, server: serverInfo(id, newServer) });
                break;
            }

            case 'join_server': {
                // msg: { serverId, password?, name, avatar }
                const srv = getServer(data, msg.serverId);
                if (!srv) {
                    sendToWs(ws, { type: 'error', code: 'SERVER_NOT_FOUND' });
                    return;
                }
                if (srv.password && srv.password !== msg.password) {
                    sendToWs(ws, { type: 'error', code: 'WRONG_PASSWORD' });
                    return;
                }

                const user = { name: msg.name, avatar: msg.avatar, serverId: msg.serverId };
                connectedClients.set(ws, user);

                // Collect DM conversations for this user
                const userDms = {};
                Object.keys(data.dm).forEach(key => {
                    if (key.includes(user.name)) userDms[key] = data.dm[key];
                });

                // Init voice rooms for this server if needed
                if (!voiceRoomsActive[msg.serverId]) voiceRoomsActive[msg.serverId] = {};

                const srvInfo = serverInfo(msg.serverId, srv);
                const amAdmin = isAdmin(srv, user.name);

                sendToWs(ws, {
                    type: 'init',
                    messages: srv.messages || {},
                    dms: userDms,
                    onlineUsers: getOnlineUsers(msg.serverId),
                    voiceRooms: getVoiceRoomsData(msg.serverId),
                    server: srvInfo,
                    isAdmin: amAdmin,
                });

                broadcastToServer(msg.serverId, {
                    type: 'users_update',
                    onlineUsers: getOnlineUsers(msg.serverId),
                });

                broadcastToServer(msg.serverId, {
                    type: 'system',
                    channel: srv.channels[0]?.id || 'genel',
                    textKey: 'sys_join',
                    name: user.name
                });
                break;
            }

            // ── Promote admin ──
            case 'promote_admin': {
                // msg: { serverId, targetName }
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, msg.serverId || user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' });
                    return;
                }
                if (!srv.admins.includes(msg.targetName)) {
                    srv.admins.push(msg.targetName);
                    saveData(data);
                }
                broadcastToServer(user.serverId, {
                    type: 'admin_update',
                    admins: srv.admins,
                    owner: srv.owner,
                });
                break;
            }

            case 'delete_server': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }

                const sId = user.serverId;
                delete data.servers[sId];
                saveData(data);

                // Notify all users in the server and boot them
                broadcastToServer(sId, { type: 'server_deleted' });

                // Clear state for clients in that server
                connectedClients.forEach((u, cws) => {
                    if (u.serverId === sId) {
                        u.serverId = null;
                        u.channelId = null;
                    }
                });

                // Broadcast updated server list to everyone (lobby)
                const list = Object.entries(data.servers).map(([id, s]) => {
                    const info = serverInfo(id, s);
                    info.memberCount = getOnlineUsers(id).length;
                    return info;
                });
                broadcastAll({ type: 'servers_list_update', servers: list });
                break;
            }

            // ── Channel CRUD ──
            case 'add_channel': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }
                const chId = msg.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '') + '-' + Date.now().toString(36);
                const ch = { id: chId, name: msg.name, icon: msg.icon || '💬' };
                srv.channels.push(ch);
                if (!srv.messages[chId]) srv.messages[chId] = [];
                saveData(data);
                broadcastToServer(user.serverId, {
                    type: 'channels_update',
                    channels: srv.channels,
                });
                break;
            }

            case 'edit_channel': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }
                const ch = srv.channels.find(c => c.id === msg.channelId);
                if (!ch) return;
                if (msg.name) ch.name = msg.name;
                if (msg.icon) ch.icon = msg.icon;
                saveData(data);
                broadcastToServer(user.serverId, { type: 'channels_update', channels: srv.channels });
                break;
            }

            case 'delete_channel': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }
                if (srv.channels.length <= 1) { sendToWs(ws, { type: 'error', code: 'LAST_CHANNEL' }); return; }
                srv.channels = srv.channels.filter(c => c.id !== msg.channelId);
                delete srv.messages[msg.channelId];
                saveData(data);
                broadcastToServer(user.serverId, { type: 'channels_update', channels: srv.channels });
                break;
            }

            // ── Voice Room CRUD ──
            case 'add_voice_room': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }
                const vrId = 'vr-' + Date.now().toString(36);
                srv.voiceRooms.push({ id: vrId, name: msg.name });
                saveData(data);
                broadcastToServer(user.serverId, { type: 'voice_rooms_config_update', voiceRooms: srv.voiceRooms });
                break;
            }

            case 'edit_voice_room': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }
                const vr = srv.voiceRooms.find(r => r.id === msg.roomId);
                if (!vr) return;
                if (msg.name) vr.name = msg.name;
                saveData(data);
                broadcastToServer(user.serverId, { type: 'voice_rooms_config_update', voiceRooms: srv.voiceRooms });
                break;
            }

            case 'delete_voice_room': {
                const user = connectedClients.get(ws);
                if (!user) return;
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }
                srv.voiceRooms = srv.voiceRooms.filter(r => r.id !== msg.roomId);
                // Kick users from deleted room
                if (voiceRoomsActive[user.serverId] && voiceRoomsActive[user.serverId][msg.roomId]) {
                    delete voiceRoomsActive[user.serverId][msg.roomId];
                }
                saveData(data);
                broadcastToServer(user.serverId, { type: 'voice_rooms_config_update', voiceRooms: srv.voiceRooms });
                broadcastToServer(user.serverId, { type: 'voice_rooms_update', rooms: getVoiceRoomsData(user.serverId) });
                break;
            }

            // ── Messaging ──
            case 'message': {
                const sender = connectedClients.get(ws);
                if (!sender) return;
                const srv = getServer(data, sender.serverId);
                if (!srv) return;

                const chatMsg = {
                    id: Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                    author: sender.name,
                    avatar: sender.avatar,
                    text: msg.text,
                    channel: msg.channel,
                    time: new Date().toISOString(),
                };
                if (!srv.messages[msg.channel]) srv.messages[msg.channel] = [];
                srv.messages[msg.channel].push(chatMsg);
                saveData(data);

                broadcastToServer(sender.serverId, { type: 'new_message', message: chatMsg });
                break;
            }

            case 'dm': {
                const sender = connectedClients.get(ws);
                if (!sender) return;
                const dmKey = getDmKey(sender.name, msg.to);
                const dmMsg = {
                    id: Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                    author: sender.name,
                    avatar: sender.avatar,
                    to: msg.to,
                    text: msg.text,
                    time: new Date().toISOString(),
                };
                if (!data.dm[dmKey]) data.dm[dmKey] = [];
                data.dm[dmKey].push(dmMsg);
                saveData(data);

                // Send to sender and receiver (may be in different servers)
                const payload = JSON.stringify({ type: 'new_dm', dmKey, message: dmMsg });
                connectedClients.forEach((u, cws) => {
                    if ((u.name === sender.name || u.name === msg.to) && cws.readyState === WebSocket.OPEN) {
                        cws.send(payload);
                    }
                });
                break;
            }

            case 'typing': {
                const typer = connectedClients.get(ws);
                if (!typer) return;
                if (msg.dmTo) {
                    const dmKey = getDmKey(typer.name, msg.dmTo);
                const srv = getServer(data, user.serverId);
                if (!srv || !isAdmin(srv, user.name)) {
                    sendToWs(ws, { type: 'error', code: 'NOT_ADMIN' }); return;
                }

                const sId = user.serverId;
                delete data.servers[sId];
                saveData(data);

                // Notify all users in the server and boot them
                broadcastToServer(sId, { type: 'server_deleted' });

                // Clear state for clients in that server
                connectedClients.forEach((u, cws) => {
                    if (u.serverId === sId) {
                        u.serverId = null;
                        u.channelId = null;
                    }
                });

                // Broadcast updated server list to everyone (lobby)
                const list = Object.entries(data.servers).map(([id, s]) => {
                    const info = serverInfo(id, s);
                    info.memberCount = getOnlineUsers(id).length;
                    return info;
                });
                broadcastAll({ type: 'servers_list_update', servers: list });
                break;
            }
            }

            case 'webrtc_offer':
            case 'webrtc_answer':
            case 'webrtc_ice_candidate': {
                const sender = connectedClients.get(ws);
                if (!sender) return;
            }

            case 'webrtc_offer':
            case 'webrtc_answer':
            case 'webrtc_ice_candidate': {
                const sender = connectedClients.get(ws);
                if (!sender) return;
                sendToUser(msg.target, sender.serverId, {
                    type: msg.type,
                    sender: sender.name,
                    offer: msg.offer,
                    answer: msg.answer,
                    candidate: msg.candidate
                });
                break;
            }
        }
    });

    ws.on('close', () => {
        const user = connectedClients.get(ws);
        if (user) {
            console.log(`${user.name} disconnected`);
            const sid = user.serverId;
            connectedClients.delete(ws);

            // Remove from voice rooms
            if (sid && voiceRoomsActive[sid]) {
                for (const room in voiceRoomsActive[sid]) {
                    if (voiceRoomsActive[sid][room].has(user.name)) {
                        voiceRoomsActive[sid][room].delete(user.name);
                        if (voiceRoomsActive[sid][room].size === 0) delete voiceRoomsActive[sid][room];
                        broadcastToServer(sid, { type: 'voice_rooms_update', rooms: getVoiceRoomsData(sid) });
                        broadcastToServer(sid, { type: 'voice_user_left', room, name: user.name });
                    }
                }
            }

            if (sid) {
                const data = loadData();
                const srv = getServer(data, sid);
                broadcastToServer(sid, { type: 'users_update', onlineUsers: getOnlineUsers(sid) });
                if (srv) {
                    broadcastToServer(sid, {
                        type: 'system',
                        channel: srv.channels[0]?.id || 'genel',
                        textKey: 'sys_leave',
                        name: user.name
                    });
                }
            }
        }
    });
});
// ── Export Application ──
module.exports = { server, initData };
