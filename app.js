/* ===== ChatVerse — app.js ===== */
// (Part 2 appended below after full part-1 load — this line is replaced to trigger append)
(() => {
    'use strict';

    // ── i18n ──
    const I18N = {
        tr: {
            login_subtitle: 'Sohbete katıl, bağlantı kur', login_username_label: 'Kullanıcı Adı',
            login_username_placeholder: 'Adınızı girin...', login_avatar_label: 'Avatar Seçin',
            login_btn: 'Sohbete Başla', sidebar_channels: 'Kanallar', sidebar_voice_channels: 'Sesli Odalar',
            sidebar_dm: 'Özel Mesajlar', sidebar_online: 'Çevrimiçi', status_online: 'Çevrimiçi',
            channel_genel_desc: 'Genel sohbet kanalı', btn_members: 'Üyeler',
            meeting_connecting: 'Bağlanıyor...', screen_sharing_badge: 'Ekran Paylaşımı',
            btn_mute: 'Mikrofonu Kapat/Aç', btn_share_screen: 'Ekran Paylaş', btn_leave: 'Odadan Ayrıl',
            welcome_title: 'Hoş Geldin!', welcome_desc: 'kanalına hoş geldin. Bir mesaj yazarak sohbete başla!',
            typing_indicator: 'birisi yazıyor...', btn_emoji: 'Emoji',
            chat_input_placeholder: 'Mesajınızı yazın...', btn_send: 'Gönder',
            emoji_title: 'Emoji', emoji_search_placeholder: 'Ara...',
            sys_join: '{name} sohbete katıldı! 🎉', sys_leave: '{name} ayrıldı.',
            month_today: 'Bugün', month_yesterday: 'Dün',
            meeting_joined: 'Toplantıya katıldı',
            meeting_left: 'Toplantıdan ayrıldı',
            btn_fullscreen: 'Tam Ekran',
            modal_confirm_action: 'Emin misin?',
            server_screen_title: 'Sunucu Seç', server_screen_sub: 'Bir sunucuya katıl veya yeni oluştur',
            btn_create_server: 'Yeni Sunucu Oluştur', btn_join_server: 'Sunucuya Katıl',
            server_list_title: 'Mevcut Sunucular', server_list_empty: 'Henüz sunucu yok. İlk sunucuyu oluştur!',
            btn_leave_server: 'Sunucudan Ayrıl',
            btn_add_channel: 'Kanal Ekle', btn_add_voice_room: 'Sesli Oda Ekle',
            modal_add_channel: 'Kanal Ekle', modal_edit_channel: 'Kanalı Düzenle',
            modal_add_voice_room: 'Sesli Oda Ekle', modal_edit_voice_room: 'Sesli Odayı Düzenle',
            label_channel_name: 'Kanal Adı', label_channel_icon: 'İkon',
            label_room_name: 'Oda Adı', btn_save: 'Kaydet',
            modal_confirm_delete: 'Silmek istediğine emin misin?',
            btn_cancel: 'İptal', btn_delete: 'Sil', ctx_edit: '✏️ Düzenle', ctx_delete: '🗑️ Sil',
            create_server_title: 'Yeni Sunucu Oluştur', label_server_name: 'Sunucu Adı',
            label_server_password: 'Şifre (opsiyonel)', server_name_placeholder: 'Sunucu adı...',
            server_password_placeholder: 'Şifre (boş bırakılırsa açık)', btn_create: 'Oluştur',
            join_server_title: 'Sunucuya Katıl', label_join_password: 'Şifre',
            join_password_placeholder: 'Şifre girin...', btn_join: 'Katıl',
            error_wrong_password: 'Yanlış şifre!', error_server_not_found: 'Sunucu bulunamadı!',
            error_not_admin: 'Yetkiniz yok (Admin değilsiniz)', error_last_channel: 'Son kanal silinemez!',
            admin_badge: 'Admin', btn_make_admin: 'Admin Yap',
            members_online: '{n} üye çevrimiçi',
            login_password_label: 'Şifre (İsteğe Bağlı)', login_password_placeholder: 'Şifreniz...',
            login_divider: 'veya', login_metamask_btn: 'MetaMask ile Giriş Yap',
            login_metamask_info: 'MetaMask cüzdanı kurmak ücretsizdir.', server_search_placeholder: 'Sunucu Ara...',
            btn_delete_server: 'Sunucuyu Sil', modal_confirm_delete_server: 'Sunucuyu tamamen silmek istediğinize emin misiniz?'
        },
        en: {
            login_subtitle: 'Join the chat, connect with others', login_username_label: 'Username',
            login_username_placeholder: 'Enter your name...', login_avatar_label: 'Choose Avatar',
            login_btn: 'Start Chatting', sidebar_channels: 'Channels', sidebar_voice_channels: 'Voice Rooms',
            sidebar_dm: 'Direct Messages', sidebar_online: 'Online', status_online: 'Online',
            channel_genel_desc: 'General chat channel', btn_members: 'Members',
            meeting_connecting: 'Connecting...', screen_sharing_badge: 'Screen Sharing',
            btn_mute: 'Mute/Unmute', btn_share_screen: 'Share Screen', btn_leave: 'Leave Room',
            welcome_title: 'Welcome!', welcome_desc: 'welcome to the channel. Send a message to start!',
            typing_indicator: 'someone is typing...', btn_emoji: 'Emoji',
            chat_input_placeholder: 'Type your message...', btn_send: 'Send',
            emoji_title: 'Emoji', emoji_search_placeholder: 'Search...',
            sys_join: '{name} joined the chat! 🎉', sys_leave: '{name} left.',
            month_today: 'Today', month_yesterday: 'Yesterday',
            meeting_joined: 'joined the meeting',
            meeting_left: 'left the meeting',
            btn_fullscreen: 'Fullscreen',
            modal_confirm_action: 'Are you sure?',
            server_screen_title: 'Select Server', server_screen_sub: 'Join or create a server',
            btn_create_server: 'Create New Server', btn_join_server: 'Join Server',
            server_list_title: 'Available Servers', server_list_empty: 'No servers yet. Create the first one!',
            btn_leave_server: 'Leave Server',
            btn_add_channel: 'Add Channel', btn_add_voice_room: 'Add Voice Room',
            modal_add_channel: 'Add Channel', modal_edit_channel: 'Edit Channel',
            modal_add_voice_room: 'Add Voice Room', modal_edit_voice_room: 'Edit Voice Room',
            label_channel_name: 'Channel Name', label_channel_icon: 'Icon',
            label_room_name: 'Room Name', btn_save: 'Save',
            modal_confirm_delete: 'Are you sure you want to delete?',
            btn_cancel: 'Cancel', btn_delete: 'Delete', ctx_edit: '✏️ Edit', ctx_delete: '🗑️ Delete',
            create_server_title: 'Create New Server', label_server_name: 'Server Name',
            label_server_password: 'Password (optional)', server_name_placeholder: 'Server name...',
            server_password_placeholder: 'Password (leave empty for public)', btn_create: 'Create',
            join_server_title: 'Join Server', label_join_password: 'Password',
            join_password_placeholder: 'Enter password...', btn_join: 'Join',
            error_wrong_password: 'Wrong password!', error_server_not_found: 'Server not found!',
            error_not_admin: 'Not authorized (not an admin)', error_last_channel: 'Cannot delete the last channel!',
            admin_badge: 'Admin', btn_make_admin: 'Make Admin',
            members_online: '{n} members online',
            login_password_label: 'Password (Optional)', login_password_placeholder: 'Your password...',
            login_divider: 'or', login_metamask_btn: 'Login with MetaMask',
            login_metamask_info: 'Creating a MetaMask wallet is free.', server_search_placeholder: 'Search Servers...',
            btn_delete_server: 'Delete Server', modal_confirm_delete_server: 'Are you sure you want to completely delete this server?'
        },
        de: {
            login_subtitle: 'Tritt dem Chat bei, verbinde dich', login_username_label: 'Benutzername',
            login_username_placeholder: 'Gib deinen Namen ein...', login_avatar_label: 'Avatar Wählen',
            login_btn: 'Chat Starten', sidebar_channels: 'Kanäle', sidebar_voice_channels: 'Sprachräume',
            sidebar_dm: 'Direktnachrichten', sidebar_online: 'Online', status_online: 'Online',
            channel_genel_desc: 'Allgemeiner Chat-Kanal', btn_members: 'Mitglieder',
            meeting_connecting: 'Verbinde...', screen_sharing_badge: 'Bildschirmfreigabe',
            btn_mute: 'Stummschalten/Aufheben', btn_share_screen: 'Bildschirm Teilen', btn_leave: 'Raum Verlassen',
            welcome_title: 'Willkommen!', welcome_desc: 'Willkommen im Kanal. Schreib eine Nachricht!',
            typing_indicator: 'jemand tippt...', btn_emoji: 'Emoji',
            chat_input_placeholder: 'Schreibe deine Nachricht...', btn_send: 'Senden',
            emoji_title: 'Emoji', emoji_search_placeholder: 'Suchen...',
            sys_join: '{name} ist beigetreten! 🎉', sys_leave: '{name} hat verlassen.',
            month_today: 'Heute', month_yesterday: 'Gestern',
            meeting_joined: 'ist beigetreten',
            meeting_left: 'hat verlassen',
            btn_fullscreen: 'Vollbild',
            modal_confirm_action: 'Bist du sicher?',
            server_screen_title: 'Server Wählen', server_screen_sub: 'Einem Server beitreten oder erstellen',
            btn_create_server: 'Server Erstellen', btn_join_server: 'Server Beitreten',
            server_list_title: 'Verfügbare Server', server_list_empty: 'Noch kein Server. Erstelle den ersten!',
            btn_leave_server: 'Server Verlassen',
            btn_add_channel: 'Kanal Hinzufügen', btn_add_voice_room: 'Sprachraum Hinzufügen',
            modal_add_channel: 'Kanal Hinzufügen', modal_edit_channel: 'Kanal Bearbeiten',
            modal_add_voice_room: 'Sprachraum Hinzufügen', modal_edit_voice_room: 'Sprachraum Bearbeiten',
            label_channel_name: 'Kanalname', label_channel_icon: 'Symbol',
            label_room_name: 'Raumname', btn_save: 'Speichern',
            modal_confirm_delete: 'Wirklich löschen?',
            btn_cancel: 'Abbrechen', btn_delete: 'Löschen', ctx_edit: '✏️ Bearbeiten', ctx_delete: '🗑️ Löschen',
            create_server_title: 'Neuen Server Erstellen', label_server_name: 'Servername',
            label_server_password: 'Passwort (optional)', server_name_placeholder: 'Servername...',
            server_password_placeholder: 'Passwort (leer = öffentlich)', btn_create: 'Erstellen',
            join_server_title: 'Server Beitreten', label_join_password: 'Passwort',
            join_password_placeholder: 'Passwort eingeben...', btn_join: 'Beitreten',
            error_wrong_password: 'Falsches Passwort!', error_server_not_found: 'Server nicht gefunden!',
            error_not_admin: 'Nicht autorisiert (kein Admin)', error_last_channel: 'Letzten Kanal nicht löschbar!',
            admin_badge: 'Admin', btn_make_admin: 'Zum Admin machen',
            members_online: '{n} Mitglieder online',
            login_password_label: 'Passwort (Optional)', login_password_placeholder: 'Dein Passwort...',
            login_divider: 'oder', login_metamask_btn: 'Mit MetaMask Anmelden',
            login_metamask_info: 'Das Erstellen einer MetaMask-Wallet ist kostenlos.', server_search_placeholder: 'Server Suchen...',
            btn_delete_server: 'Server Löschen', modal_confirm_delete_server: 'Möchtest du diesen Server wirklich komplett löschen?'
        },
        ar: {
            login_subtitle: 'انضم إلى الدردشة، وتواصل', login_username_label: 'اسم المستخدم',
            login_username_placeholder: 'أدخل اسمك...', login_avatar_label: 'اختر صورة رمزية',
            login_btn: 'ابدأ الدردشة', sidebar_channels: 'القنوات', sidebar_voice_channels: 'غرف صوتية',
            sidebar_dm: 'رسائل مباشرة', sidebar_online: 'متصل الآن', status_online: 'متصل',
            channel_genel_desc: 'قناة الدردشة العامة', btn_members: 'الأعضاء',
            meeting_connecting: 'جاري الاتصال...', screen_sharing_badge: 'مشاركة الشاشة',
            btn_mute: 'كتم / إلغاء الكتم', btn_share_screen: 'مشاركة الشاشة', btn_leave: 'مغادرة الغرفة',
            welcome_title: 'مرحباً!', welcome_desc: 'مرحباً بك في القناة. أرسل رسالة للبدء!',
            typing_indicator: 'شخص ما يكتب...', btn_emoji: 'رموز تعبيرية',
            chat_input_placeholder: 'اكتب رسالتك...', btn_send: 'إرسال',
            emoji_title: 'رموز تعبيرية', emoji_search_placeholder: 'بحث...',
            sys_join: 'انضم {name}! 🎉', sys_leave: 'غادر {name}.',
            month_today: 'اليوم', month_yesterday: 'أمس',
            meeting_joined: 'انضم إلى الاجتماع',
            meeting_left: 'غادر الاجتماع',
            btn_fullscreen: 'ملء الشاشة',
            modal_confirm_action: 'هل أنت متأكد؟',
            server_screen_title: 'اختر خادمًا', server_screen_sub: 'انضم أو أنشئ خادمًا',
            btn_create_server: 'إنشاء خادم', btn_join_server: 'الانضمام لخادم',
            server_list_title: 'الخوادم المتاحة', server_list_empty: 'لا توجد خوادم بعد. أنشئ أول خادم!',
            btn_leave_server: 'مغادرة الخادم',
            btn_add_channel: 'إضافة قناة', btn_add_voice_room: 'إضافة غرفة صوتية',
            modal_add_channel: 'إضافة قناة', modal_edit_channel: 'تعديل القناة',
            modal_add_voice_room: 'إضافة غرفة صوتية', modal_edit_voice_rom: 'تعديل الغرفة الصوتية',
            label_channel_name: 'اسم القناة', label_channel_icon: 'أيقونة',
            label_room_name: 'اسم الغرفة', btn_save: 'حفظ',
            modal_confirm_delete: 'هل أنت متأكد من الحذف؟',
            btn_cancel: 'إلغاء', btn_delete: 'حذف', ctx_edit: '✏️ تعديل', ctx_delete: '🗑️ حذف',
            create_server_title: 'إنشاء خادم جديد', label_server_name: 'اسم الخادم',
            label_server_password: 'كلمة المرور (اختياري)', server_name_placeholder: 'اسم الخادم...',
            server_password_placeholder: 'كلمة المرور (اتركها فارغة للعامة)', btn_create: 'إنشاء',
            join_server_title: 'الانضمام لخادم', label_join_password: 'كلمة المرور',
            join_password_placeholder: 'أدخل كلمة المرور...', btn_join: 'انضم',
            error_wrong_password: 'كلمة مرور خاطئة!', error_server_not_found: 'الخادم غير موجود!',
            error_not_admin: 'غير مصرح (لست مسؤولاً)', error_last_channel: 'لا يمكن حذف القناة الأخيرة!',
            admin_badge: 'مسؤول', btn_make_admin: 'تعيين كمسؤول',
            members_online: '{n} أعضاء متصلون',
            login_password_label: 'كلمة المرور (اختياري)', login_password_placeholder: 'كلمة المرور الخاصة بك...',
            login_divider: 'أو', login_metamask_btn: 'تسجيل الدخول باستخدام MetaMask',
            login_metamask_info: 'إنشاء محفظة MetaMask مجاني.', server_search_placeholder: 'البحث عن خوادم...',
            btn_delete_server: 'حذف الخادم', modal_confirm_delete_server: 'هل أنت متأكد أنك تريد حذف هذا الخادم بالكامل؟'
        }
    };

    let currentLang = localStorage.getItem('chatverse_lang') || 'tr';
    function t(key, params = {}) {
        let text = (I18N[currentLang] && I18N[currentLang][key]) ? I18N[currentLang][key] : (I18N.en[key] || key);
        for (const [k, v] of Object.entries(params)) text = text.replace(`{${k}}`, v);
        return text;
    }
    function applyI18n() {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = t(el.getAttribute('data-i18n-placeholder')));
        document.querySelectorAll('[data-i18n-title]').forEach(el => el.title = t(el.getAttribute('data-i18n-title')));
        if (currentUser && currentServerId) { renderChannels(); renderVoiceRooms(); renderOnlineUsers(); }
    }

    // ── Constants ──
    const AVATARS = ['😎', '🦊', '🐱', '🐶', '🦁', '🐸', '🐻', '🐼', '🐨', '🦅', '🐲', '👻'];
    const CHANNEL_ICONS = ['💬', '💻', '🎮', '🎵', '🎬', '📚', '🍕', '🏆', '🌍', '🎨', '🔬', '💡'];
    const EMOJI_DATA = {
        '😀 Yüzler': ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😋', '😛', '😜', '🤪', '😝', '🤗', '🤭', '🤫', '🤔', '🫡', '🤐', '🤨', '😐', '😑', '😶', '🫥', '😏', '😒', '🙄', '😬', '😮‍💨', '🤥', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🥴', '😵', '🤯', '🥳', '🥸', '😎', '🤓', '🧐'],
        '👋 El': ['👋', '🤚', '🖐️', '✋', '🖖', '🫱', '🫲', '🫳', '🫴', '👌', '🤌', '🤏', '✌️', '🤞', '🫰', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '🫵', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '🫶', '👐', '🤲', '🤝', '🙏']
    };

    // ── State ──
    let currentUser = null;
    let selectedAvatar = null;
    let currentServerId = null;
    let currentServerData = null; // { channels, voiceRooms, admins, owner, name }
    let isAdmin = false;
    let activeChannel = null;
    let activeDm = null;
    let ws = null;
    let onlineUsers = [];
    const messages = {};
    const dmMessages = {};

    // WebRTC
    let activeVoiceRoom = null;
    let localStream = null;
    let localScreenStream = null;
    let isMuted = false;
    let isSharingScreen = false;
    const peerConnections = {};
    const iceCandidateQueues = {};
    const ICE_SERVERS = { urls: 'stun:stun.l.google.com:19302' };

    // Context menu state
    let ctxTarget = null; // { type:'channel'|'voice', id, name }

    // ── DOM ──
    const $ = sel => document.querySelector(sel);
    const $$ = sel => document.querySelectorAll(sel);
    const dom = {
        langSelect: $('#lang-select'),
        loginScreen: $('#login-screen'),
        serverScreen: $('#server-screen'),
        chatApp: $('#chat-app'),
        usernameInput: $('#username-input'),
        passwordInput: $('#password-input'),
        avatarGrid: $('#avatar-grid'),
        loginBtn: $('#login-btn'),
        metamaskBtn: $('#metamask-btn'),
        metamaskInfo: $('#metamask-info'),

        sidebar: $('#sidebar'),
        sidebarOverlay: $('#sidebar-overlay'),
        sidebarServerName: $('#sidebar-server-name'),
        channelList: $('#channel-list'),
        voiceList: $('#voice-list'),
        dmList: $('#dm-list'),
        userList: $('#user-list'),
        onlineCount: $('#online-count'),
        sidebarUserAvatar: $('#sidebar-user-avatar'),
        sidebarUserName: $('#sidebar-user-name'),
        menuBtn: $('#menu-btn'),
        headerChannel: $('#chat-header-channel'),
        headerDesc: $('#chat-header-desc'),
        chatMessages: $('#chat-messages'),
        chatWelcome: $('#chat-welcome'),
        welcomeChannel: $('#welcome-channel-name'),
        typingIndicator: $('#typing-indicator'),
        typingText: $('#typing-text'),
        messageInput: $('#message-input'),
        sendBtn: $('#send-btn'),
        emojiBtn: $('#emoji-btn'),
        emojiPicker: $('#emoji-picker'),
        emojiSearch: $('#emoji-search'),
        emojiCategories: $('#emoji-categories'),
        emojiGrid: $('#emoji-grid'),
        meetingUi: $('#meeting-ui'),
        meetingStatus: $('#meeting-status'),
        meetingRoomName: $('#meeting-room-name'),
        participantGrid: $('#participant-grid'),
        screenShareContainer: $('#screen-share-container'),
        screenShareVideo: $('#screen-share-video'),
        remoteAudios: $('#remote-audios'),
        btnMeetMute: $('#meet-mute-btn'),
        btnMeetShare: $('#meet-share-btn'),
        btnMeetLeave: $('#meet-leave-btn'),
        fullscreenBtn: $('#fullscreen-btn'),
        serverList: $('#server-list'),
        serverSearchInput: $('#server-search-input'),
        btnCreateServer: $('#btn-create-server'),
        addChannelBtn: $('#add-channel-btn'),
        addVoiceRoomBtn: $('#add-voice-room-btn'),
        btnLeaveServer: $('#btn-leave-server'),
        btnDeleteServer: $('#btn-delete-server'),
        serverModal: $('#server-modal'),
        serverModalClose: $('#server-modal-close'),
        serverModalTitle: $('#server-modal-title'),
        serverModalBody: $('#server-modal-body'),
        channelModal: $('#channel-modal'),
        channelModalClose: $('#channel-modal-close'),
        channelModalTitle: $('#channel-modal-title'),
        channelModalName: $('#channel-modal-name'),
        channelModalIcon: $('#channel-modal-icon'),
        channelModalEditId: $('#channel-modal-edit-id'),
        channelIconPicker: $('#channel-icon-picker'),
        channelModalSubmit: $('#channel-modal-submit'),
        voiceRoomModal: $('#voice-room-modal'),
        voiceRoomModalClose: $('#voice-room-modal-close'),
        voiceRoomModalTitle: $('#voice-room-modal-title'),
        voiceRoomModalName: $('#voice-room-modal-name'),
        voiceRoomModalEditId: $('#voice-room-modal-edit-id'),
        voiceRoomModalSubmit: $('#voice-room-modal-submit'),
        confirmModal: $('#confirm-modal'),
        confirmModalTitle: $('#confirm-modal-title'),
        confirmModalDesc: $('#confirm-modal-desc'),
        confirmModalCancel: $('#confirm-modal-cancel'),
        confirmModalOk: $('#confirm-modal-ok'),
        contextMenu: $('#context-menu'),
        ctxEdit: $('#ctx-edit'),
        ctxDelete: $('#ctx-delete'),
    };

    // ── Init ──
    function init() {
        dom.langSelect.value = currentLang;
        dom.langSelect.addEventListener('change', e => {
            currentLang = e.target.value;
            localStorage.setItem('chatverse_lang', currentLang);
            applyI18n();
        });
        applyI18n();
        renderAvatars();
        renderEmojiPicker();
        renderIconPicker();
        bindEvents();
    }

    // ── WebSocket ──
    function connectWebSocket(onOpen) {
        const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
        ws = new WebSocket(`${protocol}//${location.host}`);
        ws.onopen = () => { if (onOpen) onOpen(); };
        ws.onmessage = e => handleServerMessage(JSON.parse(e.data));
        ws.onclose = () => setTimeout(() => connectWebSocket(), 3000);
    }

    function wsSend(obj) {
        if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
    }

    // ── Server Screen ──
    function showServerScreen() {
        dom.loginScreen.classList.add('hidden');
        dom.serverScreen.classList.remove('hidden');
        wsSend({ type: 'get_servers' });
    }

    function renderServerList(servers) {
        if (!servers || servers.length === 0) {
            dom.serverList.innerHTML = `<div class="server-list-empty">${t('server_list_empty')}</div>`;
            return;
        }
        dom.serverList.innerHTML = servers.map(srv => `
    <div class="server-card" data-server-id="${srv.id}">
      <div class="server-card-icon">${srv.hasPassword ? '🔒' : '🌐'}</div>
      <div class="server-card-info">
        <div class="server-card-name">${escapeHtml(srv.name)}</div>
        <div class="server-card-meta">${srv.memberCount} ${t('sidebar_online').toLowerCase()} · ${srv.channels ? srv.channels.length : 0} kanal</div>
      </div>
      <button class="server-join-btn" data-server-id="${srv.id}" data-has-password="${srv.hasPassword}">
        ${t('btn_join')} ${srv.hasPassword ? '🔒' : ''}
      </button>
    </div>`).join('');
    }

    function openCreateServerModal() {
        dom.serverModalTitle.textContent = t('create_server_title');
        dom.serverModalBody.innerHTML = `
    <label class="modal-label">${t('label_server_name')}</label>
    <input type="text" id="new-server-name" class="modal-input" maxlength="40" placeholder="${t('server_name_placeholder')}">
    <label class="modal-label">${t('label_server_password')}</label>
    <input type="password" id="new-server-password" class="modal-input" placeholder="${t('server_password_placeholder')}">
    <p id="server-modal-error" class="modal-error hidden"></p>
    <button id="server-modal-create-btn" class="modal-submit-btn">${t('btn_create')}</button>`;
        dom.serverModal.classList.remove('hidden');
        document.getElementById('server-modal-create-btn').addEventListener('click', doCreateServer);
    }

    function doCreateServer() {
        const name = document.getElementById('new-server-name').value.trim();
        if (!name) return;
        const password = document.getElementById('new-server-password').value;
        wsSend({ type: 'create_server', name, password: password || null, creatorName: currentUser.name, creatorAvatar: currentUser.avatar });
        dom.serverModal.classList.add('hidden');
    }

    function openJoinServerModal(serverId, hasPassword) {
        if (!hasPassword) { doJoinServer(serverId, ''); return; }
        dom.serverModalTitle.textContent = t('join_server_title');
        dom.serverModalBody.innerHTML = `
    <label class="modal-label">${t('label_join_password')}</label>
    <input type="password" id="join-server-password" class="modal-input" placeholder="${t('join_password_placeholder')}">
    <p id="server-modal-error" class="modal-error hidden"></p>
    <button id="server-modal-join-btn" class="modal-submit-btn">${t('btn_join')}</button>`;
        dom.serverModal.classList.remove('hidden');
        document.getElementById('server-modal-join-btn').addEventListener('click', () => {
            const pw = document.getElementById('join-server-password').value;
            doJoinServer(serverId, pw);
        });
    }

    function doJoinServer(serverId, password) {
        wsSend({ type: 'join_server', serverId, password, name: currentUser.name, avatar: currentUser.avatar });
    }

    function enterServer(serverData, adminFlag) {
        dom.serverScreen.classList.add('hidden');
        dom.chatApp.classList.remove('hidden');
        currentServerData = serverData;
        isAdmin = adminFlag;
        dom.sidebarServerName.textContent = serverData.name;
        dom.sidebarUserAvatar.textContent = currentUser.avatar;
        dom.sidebarUserName.textContent = currentUser.name;
        dom.messageInput.focus();
        updateAdminUI();
        renderChannels();
        renderVoiceRooms();
        if (serverData.channels && serverData.channels.length > 0) {
            switchChannel(serverData.channels[0].id);
        }
    }

    function updateAdminUI() {
        $$('.admin-only').forEach(el => el.classList.toggle('hidden', !isAdmin));
        if (dom.btnDeleteServer) dom.btnDeleteServer.classList.toggle('hidden', !isAdmin);
    }

    // ── Handle Server Messages ──
    function handleServerMessage(msg) {
        switch (msg.type) {
            case 'login_success':
                currentUser = { name: msg.name, avatar: msg.avatar };
                dom.loginScreen.classList.add('hidden');
                dom.serverScreen.classList.remove('hidden');
                wsSend({ type: 'get_servers' });
                break;

            case 'login_error':
                alert(msg.message);
                // Reset buttons
                if (dom.loginBtn) {
                    dom.loginBtn.disabled = false;
                    dom.loginBtn.innerHTML = `<span data-i18n="login_btn">${t('login_btn')}</span> <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor"><path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" /></svg>`;
                }
                if (dom.metamaskBtn) {
                    dom.metamaskBtn.disabled = false;
                    dom.metamaskBtn.innerHTML = `<svg viewBox="0 0 64 64" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M60.1 23.3l-13-17.6c-.3-.5-1-.6-1.5-.3l-12.7 7.7-12.7-7.7c-.5-.3-1.2-.2-1.5.3l-13 17.6c-.3.4-.3 1 0 1.4L20.8 45.4c.4.5 1.1.5 1.5 0L33 33l10.7 12.4c.4.5 1.1.5 1.5 0l15.1-20.7c.2-.4.1-1-.2-1.4z" fill="#f6851b"/><path d="M33 33c-3.1 0-5.7-2.5-5.7-5.7V17c0-3.1 2.5-5.7 5.7-5.7s5.7 2.5 5.7 5.7v10.3c0 3.2-2.5 5.7-5.7 5.7z" fill="#e2761b"/></svg> <span data-i18n="login_metamask_btn">${t('login_metamask_btn')}</span>`;
                }
                break;

            case 'server_deleted':
                alert(t('modal_confirm_delete_server').replace('?', '') + " (Silindi)");
                if (activeVoiceRoom) leaveMeeting();
                currentServerId = null; currentServerData = null; isAdmin = false;
                activeChannel = null; activeDm = null; onlineUsers = [];
                Object.keys(messages).forEach(k => delete messages[k]);
                dom.chatApp.classList.add('hidden');
                dom.serverScreen.classList.remove('hidden');
                wsSend({ type: 'get_servers' });
                break;

            case 'servers_list':
            case 'servers_list_update':
                renderServerList(msg.servers);
                break;

            case 'server_created':
                currentServerId = msg.serverId;
                wsSend({ type: 'join_server', serverId: msg.serverId, password: null, name: currentUser.name, avatar: currentUser.avatar });
                break;

            case 'error': {
                const errMap = { WRONG_PASSWORD: 'error_wrong_password', SERVER_NOT_FOUND: 'error_server_not_found', NOT_ADMIN: 'error_not_admin', LAST_CHANNEL: 'error_last_channel' };
                const errEl = document.getElementById('server-modal-error');
                if (errEl) { errEl.textContent = t(errMap[msg.code] || msg.code); errEl.classList.remove('hidden'); }
                else alert(t(errMap[msg.code] || msg.code));
                break;
            }

            case 'init':
                currentServerId = currentServerId || msg.server?.id;
                currentServerData = msg.server;
                isAdmin = msg.isAdmin || false;
                Object.keys(msg.messages || {}).forEach(ch => messages[ch] = msg.messages[ch] || []);
                if (msg.dms) Object.keys(msg.dms).forEach(k => dmMessages[k] = msg.dms[k] || []);
                onlineUsers = msg.onlineUsers || [];
                dom.serverModal.classList.add('hidden');
                enterServer(msg.server, msg.isAdmin);
                renderOnlineUsers();
                renderDmList();
                updateVoiceRoomBadges(msg.voiceRooms || {});
                renderMessages();
                scrollToBottom();
                break;

            case 'channels_update':
                if (currentServerData) currentServerData.channels = msg.channels;
                renderChannels();
                if (activeChannel && !msg.channels.find(c => c.id === activeChannel)) {
                    switchChannel(msg.channels[0]?.id);
                }
                break;

            case 'voice_rooms_config_update':
                if (currentServerData) currentServerData.voiceRooms = msg.voiceRooms;
                renderVoiceRooms();
                if (activeVoiceRoom && !msg.voiceRooms.find(r => r.id === activeVoiceRoom)) {
                    leaveMeeting();
                }
                break;

            case 'admin_update':
                if (currentServerData) { currentServerData.admins = msg.admins; currentServerData.owner = msg.owner; }
                isAdmin = msg.admins.includes(currentUser.name) || msg.owner === currentUser.name;
                updateAdminUI();
                renderOnlineUsers();
                break;

            case 'new_message':
                if (!messages[msg.message.channel]) messages[msg.message.channel] = [];
                messages[msg.message.channel].push(msg.message);
                if (activeChannel === msg.message.channel) { renderMessages(); scrollToBottom(); }
                hideTyping();
                break;

            case 'new_dm':
                if (!dmMessages[msg.dmKey]) dmMessages[msg.dmKey] = [];
                dmMessages[msg.dmKey].push(msg.message);
                renderDmList();
                if (activeDm && activeDm.dmKey === msg.dmKey) { renderMessages(); scrollToBottom(); }
                hideTyping();
                break;

            case 'system': {
                const txt = msg.textKey ? t(msg.textKey, { name: msg.name }) : msg.text;
                if (!messages[msg.channel]) messages[msg.channel] = [];
                messages[msg.channel].push({ id: Date.now(), author: 'Sistem', avatar: '🔔', text: txt, channel: msg.channel, time: new Date().toISOString(), system: true });
                if (activeChannel === msg.channel) renderMessages();
                break;
            }

            case 'users_update':
                onlineUsers = msg.onlineUsers || [];
                renderOnlineUsers();
                renderDmList();
                break;

            case 'typing':
                if ((msg.dmKey && activeDm && activeDm.dmKey === msg.dmKey) ||
                    (msg.channel && activeChannel === msg.channel && !activeDm)) {
                    showTyping(msg.name);
                }
                break;

            case 'voice_rooms_update':
                updateVoiceRoomBadges(msg.rooms);
                if (activeVoiceRoom && msg.rooms[activeVoiceRoom]) {
                    updateParticipantGrid(msg.rooms[activeVoiceRoom]);
                }
                break;

            case 'voice_user_joined':
                if (activeVoiceRoom === msg.room && msg.name !== currentUser.name) {
                    initPeerConnection(msg.name, true);
                }
                break;

            case 'voice_user_left':
                if (activeVoiceRoom === msg.room) closePeerConnection(msg.name);
                break;

            case 'webrtc_offer':
                if (activeVoiceRoom) handleWebRtcOffer(msg.sender, msg.offer);
                break;
            case 'webrtc_answer':
                if (activeVoiceRoom) handleWebRtcAnswer(msg.sender, msg.answer);
                break;
            case 'webrtc_ice_candidate':
                if (activeVoiceRoom) handleWebRtcIceCandidate(msg.sender, msg.candidate);
                break;
        }
    }

    // ── WebRTC ──
    async function joinMeeting(roomId) {
        if (activeVoiceRoom) await leaveMeeting();
        try {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                localStream = await navigator.mediaDevices.getUserMedia({ audio: true }).catch(err => { console.warn('Mic error:', err); return null; });
            } else {
                console.warn('getUserMedia is not supported in this browser (requires HTTPS).');
                localStream = null;
            }
            activeVoiceRoom = roomId;
            dom.chatMessages.classList.add('hidden');
            dom.chatWelcome.classList.add('hidden');
            $$('.chat-input-area').forEach(el => el.classList.add('hidden'));
            dom.meetingUi.classList.remove('hidden');
            dom.meetingStatus.textContent = t('status_online');
            closeSidebar();

            const room = currentServerData?.voiceRooms?.find(r => r.id === roomId);
            dom.meetingRoomName.textContent = room ? room.name : roomId;
            dom.headerChannel.textContent = '🔊 ' + (room ? room.name : roomId);
            dom.headerDesc.textContent = t('sidebar_voice_channels');
            updateParticipantGrid([currentUser.name]);
            wsSend({ type: 'join_voice', room: activeVoiceRoom });
            if (localStream) setupAudioAnalyzer(localStream, currentUser.name);
            else dom.btnMeetMute.classList.add('muted');
        } catch (e) { console.error('Meeting setup error:', e); }
    }

    async function leaveMeeting() {
        if (!activeVoiceRoom) return;
        wsSend({ type: 'leave_voice', room: activeVoiceRoom });
        Object.keys(peerConnections).forEach(closePeerConnection);
        if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; }
        if (localScreenStream) { localScreenStream.getTracks().forEach(t => t.stop()); localScreenStream = null; }
        activeVoiceRoom = null; isMuted = false; isSharingScreen = false;
        dom.btnMeetMute.classList.remove('muted');
        dom.btnMeetShare.classList.remove('active');
        dom.meetingUi.classList.add('hidden');
        dom.chatMessages.classList.remove('hidden');
        $$('.chat-input-area').forEach(el => el.classList.remove('hidden'));
        dom.screenShareContainer.classList.add('hidden');
        dom.screenShareVideo.srcObject = null;
        dom.remoteAudios.innerHTML = '';
        if (activeChannel) switchChannel(activeChannel);
        else if (activeDm) openDm(activeDm.otherUser);
    }

    function toggleMute() {
        if (!localStream) return;
        isMuted = !isMuted;
        localStream.getAudioTracks().forEach(tr => tr.enabled = !isMuted);
        dom.btnMeetMute.classList.toggle('muted', isMuted);
    }

    async function toggleScreenShare() {
        if (!activeVoiceRoom) return;
        if (isSharingScreen) {
            if (localScreenStream) { localScreenStream.getTracks().forEach(tr => tr.stop()); localScreenStream = null; }
            isSharingScreen = false;
            dom.btnMeetShare.classList.remove('active');
            dom.screenShareContainer.classList.add('hidden');
            dom.screenShareVideo.srcObject = null;
            reorganizeAllPeerConnections();
        } else {
            try {
                localScreenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
                localScreenStream.getVideoTracks()[0].onended = toggleScreenShare;
                isSharingScreen = true;
                dom.btnMeetShare.classList.add('active');
                dom.screenShareContainer.classList.remove('hidden');
                dom.screenShareVideo.srcObject = localScreenStream;
                reorganizeAllPeerConnections();
            } catch (e) { console.error('Screen share error:', e); }
        }
    }

    function toggleFullscreen() {
        const el = dom.screenShareContainer;
        if (!document.fullscreenElement) {
            el.requestFullscreen().catch(err => console.error('Fullscreen error:', err));
        } else {
            document.exitFullscreen();
        }
    }

    async function initPeerConnection(targetUserName, isInitiator) {
        const pc = new RTCPeerConnection({ iceServers: [ICE_SERVERS] });
        peerConnections[targetUserName] = pc;
        if (localStream) localStream.getTracks().forEach(tr => pc.addTrack(tr, localStream));
        if (localScreenStream) localScreenStream.getTracks().forEach(tr => pc.addTrack(tr, localScreenStream));
        pc.onicecandidate = e => { if (e.candidate) wsSend({ type: 'webrtc_ice_candidate', target: targetUserName, candidate: e.candidate }); };
        pc.ontrack = e => {
            const stream = e.streams[0];
            if (e.track.kind === 'video') {
                dom.screenShareContainer.classList.remove('hidden');
                dom.screenShareVideo.srcObject = stream;
            } else {
                let audioEl = document.getElementById('audio-' + targetUserName);
                if (!audioEl) { audioEl = document.createElement('audio'); audioEl.id = 'audio-' + targetUserName; audioEl.autoplay = true; dom.remoteAudios.appendChild(audioEl); }
                audioEl.srcObject = stream;
                if (!document.getElementById('card-' + targetUserName)) createParticipantCard(targetUserName);
                setupAudioAnalyzer(stream, targetUserName);
            }
        };
        if (isInitiator) {
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            wsSend({ type: 'webrtc_offer', target: targetUserName, offer });
        }
    }

    async function handleWebRtcOffer(sender, offer) {
        if (!peerConnections[sender]) await initPeerConnection(sender, false);
        const pc = peerConnections[sender];
        await pc.setRemoteDescription(new RTCSessionDescription(offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        wsSend({ type: 'webrtc_answer', target: sender, answer });
        processIceQueue(sender);
    }
    async function handleWebRtcAnswer(sender, answer) {
        const pc = peerConnections[sender];
        if (pc) { await pc.setRemoteDescription(new RTCSessionDescription(answer)); processIceQueue(sender); }
    }
    async function handleWebRtcIceCandidate(sender, candidate) {
        const pc = peerConnections[sender];
        if (pc) {
            if (pc.remoteDescription && pc.remoteDescription.type) await pc.addIceCandidate(new RTCIceCandidate(candidate)).catch(console.error);
            else { if (!iceCandidateQueues[sender]) iceCandidateQueues[sender] = []; iceCandidateQueues[sender].push(candidate); }
        }
    }
    function processIceQueue(sender) {
        const pc = peerConnections[sender];
        if (pc && pc.remoteDescription && pc.remoteDescription.type && iceCandidateQueues[sender]) {
            iceCandidateQueues[sender].forEach(c => pc.addIceCandidate(new RTCIceCandidate(c)).catch(console.error));
            iceCandidateQueues[sender] = [];
        }
    }
    function closePeerConnection(name) {
        if (peerConnections[name]) { peerConnections[name].close(); delete peerConnections[name]; }
        delete iceCandidateQueues[name];
        const audioEl = document.getElementById('audio-' + name);
        if (audioEl) audioEl.remove();
        if (dom.screenShareVideo.srcObject) { dom.screenShareVideo.srcObject = null; dom.screenShareContainer.classList.add('hidden'); }
    }
    function reorganizeAllPeerConnections() {
        const targets = Object.keys(peerConnections);
        targets.forEach(closePeerConnection);
        targets.forEach(target => initPeerConnection(target, true));
    }

    function createParticipantCard(userName) {
        if (document.getElementById('card-' + userName)) return;
        const avatar = getUserAvatar(userName);
        dom.participantGrid.insertAdjacentHTML('beforeend', `
    <div class="participant-card" id="card-${userName}">
      <div class="participant-muted-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2"/></svg></div>
      <div class="participant-avatar">${avatar}</div>
      <div class="participant-name">${userName}</div>
    </div>`);
    }
    function updateParticipantGrid(users) {
        dom.participantGrid.innerHTML = '';
        users.forEach(u => createParticipantCard(u));
    }
    function setupAudioAnalyzer(stream, userName) {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const analyser = audioCtx.createAnalyser();
            audioCtx.createMediaStreamSource(stream).connect(analyser);
            analyser.fftSize = 256;
            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            const check = () => {
                if (!activeVoiceRoom) return;
                analyser.getByteFrequencyData(dataArray);
                const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
                const card = document.getElementById('card-' + userName);
                if (card) card.classList.toggle('speaking', avg > 15);
                requestAnimationFrame(check);
            };
            check();
        } catch (e) { console.error('AudioContext error', e); }
    }
    function updateVoiceRoomBadges(rooms) {
        $$('.voice-item').forEach(el => {
            const roomId = el.dataset.voice;
            const users = rooms[roomId] || [];
            let badge = el.querySelector('.voice-users');
            if (!badge) { badge = document.createElement('span'); badge.className = 'voice-users'; el.appendChild(badge); }
            badge.textContent = users.length > 0 ? users.length : '';
            badge.style.display = users.length > 0 ? 'inline-block' : 'none';
        });
    }

    // ── Channel CRUD ──
    function openAddChannelModal() {
        dom.channelModalTitle.setAttribute('data-i18n', 'modal_add_channel');
        dom.channelModalTitle.textContent = t('modal_add_channel');
        dom.channelModalName.value = '';
        dom.channelModalEditId.value = '';
        dom.channelModalIcon.value = '💬';
        renderIconPicker(); dom.channelModal.classList.remove('hidden');
    }
    function openEditChannelModal(id, name, icon) {
        dom.channelModalTitle.textContent = t('modal_edit_channel');
        dom.channelModalName.value = name;
        dom.channelModalEditId.value = id;
        dom.channelModalIcon.value = icon || '💬';
        renderIconPicker(); dom.channelModal.classList.remove('hidden');
    }
    function submitChannelModal() {
        const name = dom.channelModalName.value.trim();
        if (!name) return;
        const editId = dom.channelModalEditId.value;
        const icon = dom.channelModalIcon.value || '💬';
        if (editId) wsSend({ type: 'edit_channel', channelId: editId, name, icon });
        else wsSend({ type: 'add_channel', name, icon });
        dom.channelModal.classList.add('hidden');
    }

    // ── Voice Room CRUD ──
    function openAddVoiceRoomModal() {
        dom.voiceRoomModalTitle.textContent = t('modal_add_voice_room');
        dom.voiceRoomModalName.value = '';
        dom.voiceRoomModalEditId.value = '';
        dom.voiceRoomModal.classList.remove('hidden');
    }
    function openEditVoiceRoomModal(id, name) {
        dom.voiceRoomModalTitle.textContent = t('modal_edit_voice_room');
        dom.voiceRoomModalName.value = name;
        dom.voiceRoomModalEditId.value = id;
        dom.voiceRoomModal.classList.remove('hidden');
    }
    function submitVoiceRoomModal() {
        const name = dom.voiceRoomModalName.value.trim();
        if (!name) return;
        const editId = dom.voiceRoomModalEditId.value;
        if (editId) wsSend({ type: 'edit_voice_room', roomId: editId, name });
        else wsSend({ type: 'add_voice_room', name });
        dom.voiceRoomModal.classList.add('hidden');
    }

    // ── Confirm modal ──
    function openConfirmModal(desc, onOk, okLabel, isDestructive) {
        dom.confirmModalTitle.textContent = isDestructive === false ? t('modal_confirm_action') : t('modal_confirm_delete');
        dom.confirmModalDesc.textContent = desc;
        dom.confirmModalOk.textContent = okLabel || t('btn_delete');
        dom.confirmModalOk.className = isDestructive === false ? 'modal-confirm-btn' : 'modal-delete-btn';
        dom.confirmModal.classList.remove('hidden');
        const cleanup = () => dom.confirmModal.classList.add('hidden');
        dom.confirmModalOk.onclick = () => { onOk(); cleanup(); };
        dom.confirmModalCancel.onclick = cleanup;
    }

    // ── Context menu ──
    function showContextMenu(e, type, id, name) {
        e.preventDefault(); e.stopPropagation();
        ctxTarget = { type, id, name };
        dom.contextMenu.style.left = Math.min(e.clientX, window.innerWidth - 160) + 'px';
        dom.contextMenu.style.top = Math.min(e.clientY, window.innerHeight - 80) + 'px';
        dom.contextMenu.classList.remove('hidden');
        // Only show edit for admin
        dom.ctxEdit.style.display = isAdmin ? 'block' : 'none';
        dom.ctxDelete.style.display = isAdmin ? 'block' : 'none';
    }
    function hideContextMenu() { dom.contextMenu.classList.add('hidden'); ctxTarget = null; }

    // ── Admin ──
    function promoteToAdmin(targetName) {
        openConfirmModal(
            `"${targetName}" kullanıcısına admin yetkisi verilsin mi?`,
            () => { wsSend({ type: 'promote_admin', targetName }); },
            t('btn_make_admin'),
            false
        );
    }

    // ── Render ──
    function renderAvatars() {
        dom.avatarGrid.innerHTML = AVATARS.map(a => `<button class="avatar-option" data-avatar="${a}" type="button">${a}</button>`).join('');
    }

    function renderIconPicker() {
        dom.channelIconPicker.innerHTML = CHANNEL_ICONS.map(ic => `<button class="icon-option ${dom.channelModalIcon.value === ic ? 'selected' : ''}" data-icon="${ic}" type="button">${ic}</button>`).join('');
    }

    function renderChannels() {
        if (!currentServerData || !currentServerData.channels) return;
        dom.channelList.innerHTML = currentServerData.channels.map(ch => `
    <li class="channel-item ${ch.id === activeChannel ? 'active' : ''}" data-channel="${ch.id}">
      <span class="channel-hash">${ch.icon || '#'}</span> ${escapeHtml(ch.name)}
      ${isAdmin ? `<span class="item-actions"><button class="item-edit-btn" data-type="channel" data-id="${ch.id}" data-name="${ch.name}" data-icon="${ch.icon || '💬'}">⋯</button></span>` : ''}
    </li>`).join('');
    }

    function renderVoiceRooms() {
        if (!currentServerData || !currentServerData.voiceRooms) return;
        dom.voiceList.innerHTML = currentServerData.voiceRooms.map(vr => `
    <li class="voice-item" data-voice="${vr.id}">
      <span class="voice-icon">🔊</span> ${escapeHtml(vr.name)}
      ${isAdmin ? `<span class="item-actions"><button class="item-edit-btn" data-type="voice" data-id="${vr.id}" data-name="${vr.name}">⋯</button></span>` : ''}
    </li>`).join('');
        updateVoiceRoomBadges({});
    }

    function switchChannel(channelId) {
        if (activeVoiceRoom) leaveMeeting();
        activeDm = null; activeChannel = channelId;
        const ch = currentServerData?.channels?.find(c => c.id === channelId);
        $$('.channel-item').forEach(el => el.classList.toggle('active', el.dataset.channel === channelId));
        $$('.dm-item').forEach(el => el.classList.remove('active'));
        $$('.voice-item').forEach(el => el.classList.remove('active'));
        dom.headerChannel.textContent = `${ch?.icon || '#'} ${ch?.name || channelId}`;
        dom.headerDesc.textContent = t('channel_genel_desc');
        dom.welcomeChannel.textContent = `${ch?.icon || '#'} ${ch?.name || channelId}`;
        dom.meetingUi.classList.add('hidden');
        dom.chatMessages.classList.remove('hidden');
        $$('.chat-input-area').forEach(el => el.classList.remove('hidden'));
        renderMessages(); scrollToBottom(); closeSidebar(); hideTyping();
    }

    function renderDmList() {
        const dmKeys = Object.keys(dmMessages);
        if (!dmKeys.length) { dom.dmList.innerHTML = ''; return; }
        dom.dmList.innerHTML = dmKeys.map(key => {
            const other = getOtherUser(key);
            const avatar = getUserAvatar(other);
            const isActive = activeDm && activeDm.dmKey === key;
            return `<li class="dm-item ${isActive ? 'active' : ''}" data-dm-key="${key}" data-dm-user="${other}"><span class="dm-avatar">${avatar}</span> ${other}</li>`;
        }).join('');
    }

    function openDm(otherUserName) {
        if (otherUserName === currentUser.name) return;
        if (activeVoiceRoom) leaveMeeting();
        const dmKey = getDmKey(currentUser.name, otherUserName);
        activeChannel = null; activeDm = { dmKey, otherUser: otherUserName };
        if (!dmMessages[dmKey]) dmMessages[dmKey] = [];
        $$('.channel-item').forEach(el => el.classList.remove('active'));
        $$('.voice-item').forEach(el => el.classList.remove('active'));
        $$('.dm-item').forEach(el => el.classList.toggle('active', el.dataset.dmKey === dmKey));
        const avatar = getUserAvatar(otherUserName);
        dom.headerChannel.textContent = `${avatar} ${otherUserName}`;
        dom.headerDesc.textContent = t('sidebar_dm');
        dom.welcomeChannel.textContent = otherUserName;
        renderDmList(); renderMessages(); scrollToBottom(); closeSidebar(); hideTyping();
    }

    function renderOnlineUsers() {
        if (!onlineUsers) return;
        dom.onlineCount.textContent = onlineUsers.length;
        const admins = currentServerData?.admins || [];
        const owner = currentServerData?.owner;
        dom.userList.innerHTML = onlineUsers.map(u => {
            const isSelf = currentUser && u.name === currentUser.name;
            const uIsAdmin = admins.includes(u.name) || u.name === owner;
            return `<li class="user-item" data-username="${u.name}">
      <span class="user-avatar-small">${u.avatar}<span class="user-status-dot ${u.status}"></span></span>
      <span>${u.name}${isSelf ? ' (sen)' : ''}${uIsAdmin ? ` <span class="admin-badge">${t('admin_badge')}</span>` : ''}</span>
      ${!isSelf ? '<span class="dm-hint">DM</span>' : ''}
      ${isAdmin && !isSelf && !uIsAdmin ? `<button class="make-admin-btn" data-username="${u.name}" title="${t('btn_make_admin')}">👑</button>` : ''}
    </li>`;
        }).join('');
    }

    function sendMessage() {
        const text = dom.messageInput.value.trim();
        if (!text || !currentUser || !ws || ws.readyState !== WebSocket.OPEN) return;
        if (activeDm) wsSend({ type: 'dm', to: activeDm.otherUser, text });
        else if (activeChannel) wsSend({ type: 'message', text, channel: activeChannel });
        dom.messageInput.value = '';
    }

    function renderMessages() {
        const msgs = activeDm ? (dmMessages[activeDm.dmKey] || []) : (messages[activeChannel] || []);
        if (!msgs.length) {
            dom.chatWelcome.classList.remove('hidden');
            dom.chatMessages.querySelectorAll('.message-group,.date-divider').forEach(el => el.remove());
            return;
        }
        dom.chatWelcome.classList.add('hidden');
        const frag = document.createDocumentFragment();
        let lastDate = null;
        msgs.forEach(msg => {
            const msgDate = formatDate(msg.time);
            if (msgDate !== lastDate) {
                lastDate = msgDate;
                const div = document.createElement('div'); div.className = 'date-divider'; div.textContent = msgDate; frag.appendChild(div);
            }
            const isOwn = currentUser && msg.author === currentUser.name;
            const group = document.createElement('div');
            if (msg.system) {
                group.className = 'message-group system-msg';
                group.innerHTML = `<div class="msg-content" style="max-width:100%;text-align:center;width:100%"><div class="msg-bubble" style="background:rgba(124,58,237,0.12);color:var(--text-secondary);font-size:13px;border-radius:8px;display:inline-block">${escapeHtml(msg.text)}</div></div>`;
            } else {
                group.className = `message-group ${isOwn ? 'own' : ''}`;
                group.innerHTML = `<div class="msg-avatar">${msg.avatar}</div><div class="msg-content"><div class="msg-header"><span class="msg-author">${escapeHtml(msg.author)}</span><span class="msg-time">${formatTime(msg.time)}</span></div><div class="msg-bubble">${escapeHtml(msg.text)}</div></div>`;
            }
            frag.appendChild(group);
        });
        dom.chatMessages.querySelectorAll('.message-group,.date-divider').forEach(el => el.remove());
        dom.chatMessages.appendChild(frag);
    }

    function scrollToBottom() { requestAnimationFrame(() => { dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight; }); }

    let typingTimer = null;
    function showTyping(name) {
        dom.typingText.textContent = t('typing_indicator').replace('birisi', name).replace('someone', name);
        dom.typingIndicator.classList.remove('hidden');
        clearTimeout(typingTimer); typingTimer = setTimeout(hideTyping, 3000);
    }
    function hideTyping() { dom.typingIndicator.classList.add('hidden'); clearTimeout(typingTimer); }
    function emitTyping() {
        if (ws && ws.readyState === WebSocket.OPEN) {
            if (activeDm) wsSend({ type: 'typing', dmTo: activeDm.otherUser });
            else if (activeChannel) wsSend({ type: 'typing', channel: activeChannel });
        }
    }

    function renderEmojiPicker() {
        const cats = Object.keys(EMOJI_DATA);
        dom.emojiCategories.innerHTML = cats.map((cat, i) => `<button class="emoji-cat-btn ${i === 0 ? 'active' : ''}" data-cat="${cat}" title="${cat}">${cat.split(' ')[0]}</button>`).join('');
        renderEmojiCategory(cats[0]);
    }
    function renderEmojiCategory(cat) {
        dom.emojiGrid.innerHTML = (EMOJI_DATA[cat] || []).map(e => `<button class="emoji-item" data-emoji="${e}" type="button">${e}</button>`).join('');
        $$('.emoji-cat-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.cat === cat));
    }
    function searchEmoji(q) { if (!q) return renderEmojiCategory(Object.keys(EMOJI_DATA)[0]); dom.emojiGrid.innerHTML = Object.values(EMOJI_DATA).flat().map(e => `<button class="emoji-item" data-emoji="${e}" type="button">${e}</button>`).join(''); }
    let emojiPickerOpen = false;
    function toggleEmojiPicker() { emojiPickerOpen = !emojiPickerOpen; dom.emojiPicker.classList.toggle('hidden', !emojiPickerOpen); }
    function openSidebar() { dom.sidebar.classList.add('open'); dom.sidebarOverlay.classList.add('visible'); }
    function closeSidebar() { dom.sidebar.classList.remove('open'); dom.sidebarOverlay.classList.remove('visible'); }

    // ── Validation ──
    function validateLogin() {
        const valid = dom.usernameInput.value.trim().length >= 2 && selectedAvatar;
        dom.loginBtn.disabled = !valid;
    }

    function setLoginLoading(btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner" style="width:18px;height:18px;border:2px solid currentColor;border-bottom-color:transparent;border-radius:50%;display:inline-block;animation:spin 1s linear infinite;"></span> Yükleniyor...<style>@keyframes spin {100%{transform:rotate(360deg)}}</style>`;
    }

    function enterChat(isMetaMask = false, address = null) {
        const name = dom.usernameInput.value.trim();
        const pwd = dom.passwordInput.value.trim();
        if (!isMetaMask && (name.length < 2 || !selectedAvatar)) return;

        if (isMetaMask && !selectedAvatar) {
            alert(t('login_avatar_label')); // Ensure avatar for metamask too
            return;
        }

        if (isMetaMask) setLoginLoading(dom.metamaskBtn);
        else setLoginLoading(dom.loginBtn);

        connectWebSocket(() => {
            wsSend({
                type: 'login',
                name: name,
                password: pwd,
                avatar: selectedAvatar,
                isMetaMask: isMetaMask,
                address: address
            });
        });
    }

    async function handleMetaMaskLogin() {
        if (!selectedAvatar) {
            alert("Lütfen önce bir avatar seçin!");
            return;
        }
        if (typeof window.ethereum !== 'undefined') {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                if (accounts.length > 0) {
                    enterChat(true, accounts[0]);
                }
            } catch (error) {
                console.error("MetaMask login error:", error);
            }
        } else {
            dom.metamaskInfo.classList.remove('hidden');
            window.open('https://metamask.io/download.html', '_blank');
        }
    }

    // ── Events ──
    function bindEvents() {
        dom.usernameInput.addEventListener('input', validateLogin);
        dom.usernameInput.addEventListener('keydown', e => { if (e.key === 'Enter') enterChat(); });
        dom.avatarGrid.addEventListener('click', e => {
            const btn = e.target.closest('.avatar-option');
            if (!btn) return;
            $$('.avatar-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedAvatar = btn.dataset.avatar;
            validateLogin();
        });
        dom.loginBtn.addEventListener('click', () => enterChat(false));
        if (dom.metamaskBtn) dom.metamaskBtn.addEventListener('click', handleMetaMaskLogin);

        // Server screen
        dom.btnCreateServer.addEventListener('click', openCreateServerModal);

        // Search servers filter
        if (dom.serverSearchInput) {
            dom.serverSearchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase().trim();
                const btnCols = dom.serverList.querySelectorAll('.server-col');
                btnCols.forEach(col => {
                    const txt = col.textContent.toLowerCase();
                    if (txt.includes(term)) {
                        col.style.display = 'block';
                    } else {
                        col.style.display = 'none';
                    }
                });
            });
        }

        dom.serverModalClose.addEventListener('click', () => dom.serverModal.classList.add('hidden'));
        dom.serverList.addEventListener('click', e => {
            const joinBtn = e.target.closest('.server-join-btn');
            if (joinBtn) {
                const sid = joinBtn.dataset.serverId;
                const hasPw = joinBtn.dataset.hasPassword === 'true';
                openJoinServerModal(sid, hasPw);
            }
        });

        // Leave server
        dom.btnLeaveServer.addEventListener('click', () => {
            if (activeVoiceRoom) leaveMeeting();
            if (ws) ws.close();
            currentServerId = null; currentServerData = null; isAdmin = false;
            activeChannel = null; activeDm = null; onlineUsers = [];
            Object.keys(messages).forEach(k => delete messages[k]);
            dom.chatApp.classList.add('hidden');
            dom.serverScreen.classList.remove('hidden');
            connectWebSocket(() => wsSend({ type: 'get_servers' }));
        });

        // Delete server
        if (dom.btnDeleteServer) {
            dom.btnDeleteServer.addEventListener('click', () => {
                openConfirmModal(
                    t('modal_confirm_delete_server'),
                    () => {
                        wsSend({ type: 'delete_server', serverId: currentServerId });
                    },
                    t('btn_delete'),
                    true
                );
            });
        }

        // Channels
        dom.channelList.addEventListener('click', e => {
            const editBtn = e.target.closest('.item-edit-btn');
            if (editBtn) { showContextMenu(e, 'channel', editBtn.dataset.id, editBtn.dataset.name); return; }
            const item = e.target.closest('.channel-item');
            if (item) switchChannel(item.dataset.channel);
        });
        dom.addChannelBtn.addEventListener('click', openAddChannelModal);
        dom.channelModalClose.addEventListener('click', () => dom.channelModal.classList.add('hidden'));
        dom.channelIconPicker.addEventListener('click', e => {
            const btn = e.target.closest('.icon-option');
            if (!btn) return;
            dom.channelModalIcon.value = btn.dataset.icon;
            $$('.icon-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
        dom.channelModalSubmit.addEventListener('click', submitChannelModal);

        // Voice rooms
        dom.voiceList.addEventListener('click', e => {
            const editBtn = e.target.closest('.item-edit-btn');
            if (editBtn) { showContextMenu(e, 'voice', editBtn.dataset.id, editBtn.dataset.name); return; }
            const item = e.target.closest('.voice-item');
            if (item) {
                $$('.channel-item').forEach(el => el.classList.remove('active'));
                $$('.dm-item').forEach(el => el.classList.remove('active'));
                $$('.voice-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');
                joinMeeting(item.dataset.voice);
            }
        });
        dom.addVoiceRoomBtn.addEventListener('click', openAddVoiceRoomModal);
        dom.voiceRoomModalClose.addEventListener('click', () => dom.voiceRoomModal.classList.add('hidden'));
        dom.voiceRoomModalSubmit.addEventListener('click', submitVoiceRoomModal);

        // Context menu
        dom.ctxEdit.addEventListener('click', () => {
            if (!ctxTarget) { hideContextMenu(); return; }
            if (ctxTarget.type === 'channel') {
                const ch = currentServerData?.channels?.find(c => c.id === ctxTarget.id);
                openEditChannelModal(ctxTarget.id, ctxTarget.name, ch?.icon || '💬');
            } else {
                openEditVoiceRoomModal(ctxTarget.id, ctxTarget.name);
            }
            hideContextMenu();
        });
        dom.ctxDelete.addEventListener('click', () => {
            if (!ctxTarget) { hideContextMenu(); return; }
            const target = ctxTarget;
            openConfirmModal(`"${target.name}" silinsin mi?`, () => {
                if (target.type === 'channel') wsSend({ type: 'delete_channel', channelId: target.id });
                else wsSend({ type: 'delete_voice_room', roomId: target.id });
            });
            hideContextMenu();
        });
        document.addEventListener('click', () => hideContextMenu());
        document.addEventListener('contextmenu', e => { if (!e.target.closest('.item-edit-btn')) hideContextMenu(); });

        // User list (DM + admin promote)
        dom.userList.addEventListener('click', e => {
            const adminBtn = e.target.closest('.make-admin-btn');
            if (adminBtn) { promoteToAdmin(adminBtn.dataset.username); return; }
            const item = e.target.closest('.user-item');
            if (item && item.dataset.username !== currentUser.name) openDm(item.dataset.username);
        });

        // DM list
        dom.dmList.addEventListener('click', e => {
            const item = e.target.closest('.dm-item');
            if (item) openDm(item.dataset.dmUser);
        });

        // Meeting controls
        dom.btnMeetMute.addEventListener('click', toggleMute);
        dom.btnMeetShare.addEventListener('click', toggleScreenShare);
        dom.btnMeetLeave.addEventListener('click', leaveMeeting);
        dom.fullscreenBtn.addEventListener('click', toggleFullscreen);
        document.addEventListener('fullscreenchange', () => {
            const isFs = !!document.fullscreenElement;
            dom.fullscreenBtn.innerHTML = isFs
                ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>`
                : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`;
        });

        // Chat
        dom.sendBtn.addEventListener('click', sendMessage);
        dom.messageInput.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
        let lastTypingEmit = 0;
        dom.messageInput.addEventListener('input', () => { const now = Date.now(); if (now - lastTypingEmit > 2000) { emitTyping(); lastTypingEmit = now; } });
        dom.emojiBtn.addEventListener('click', e => { e.stopPropagation(); toggleEmojiPicker(); });
        dom.emojiGrid.addEventListener('click', e => { const item = e.target.closest('.emoji-item'); if (item) { dom.messageInput.value += item.dataset.emoji; dom.messageInput.focus(); } });
        dom.emojiCategories.addEventListener('click', e => { const btn = e.target.closest('.emoji-cat-btn'); if (btn) renderEmojiCategory(btn.dataset.cat); });
        dom.emojiSearch.addEventListener('input', e => searchEmoji(e.target.value.trim()));
        document.addEventListener('click', e => { if (emojiPickerOpen && !dom.emojiPicker.contains(e.target) && e.target !== dom.emojiBtn) { emojiPickerOpen = false; dom.emojiPicker.classList.add('hidden'); } });
        dom.menuBtn.addEventListener('click', openSidebar);
        dom.sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // ── Utilities ──
    function getDmKey(u1, u2) { return [u1, u2].sort().join('::'); }
    function getOtherUser(key) { const p = key.split('::'); return p[0] === currentUser.name ? p[1] : p[0]; }
    function getUserAvatar(name) { const u = onlineUsers.find(u => u.name === name); return u ? u.avatar : '👤'; }
    function formatTime(date) { return new Date(date).toLocaleTimeString(currentLang, { hour: '2-digit', minute: '2-digit' }); }
    function formatDate(date) {
        const d = new Date(date), today = new Date(), yes = new Date(today); yes.setDate(today.getDate() - 1);
        if (d.toDateString() === today.toDateString()) return t('month_today');
        if (d.toDateString() === yes.toDateString()) return t('month_yesterday');
        return d.toLocaleDateString(currentLang, { day: 'numeric', month: 'long' });
    }
    function escapeHtml(str) { const div = document.createElement('div'); div.textContent = str; return div.innerHTML; }

    init();
})();
