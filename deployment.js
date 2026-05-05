const { server, initData } = require('./server.js');
const https = require('https');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const CLOUDFLARED_PATH = path.join(__dirname, 'cloudflared');
const CLOUDFLARED_URL = 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64';
let tunnelRetries = 0;
const MAX_TUNNEL_RETRIES = 10;
const PORT = process.env.PORT || 3000;

function downloadCloudflared() {
    return new Promise((resolve, reject) => {
        if (fs.existsSync(CLOUDFLARED_PATH)) {
            return resolve();
        }
        console.log('  ⬇️  cloudflared indiriliyor...');
        const file = fs.createWriteStream(CLOUDFLARED_PATH);
        const download = (url) => {
            https.get(url, (res) => {
                if (res.statusCode === 301 || res.statusCode === 302) {
                    return download(res.headers.location);
                }
                if (res.statusCode !== 200) {
                    return reject(new Error(`İndirme başarısız: HTTP ${res.statusCode}`));
                }
                res.pipe(file);
                file.on('finish', () => {
                    file.close();
                    try { fs.chmodSync(CLOUDFLARED_PATH, 0o755); } catch(e) {}
                    console.log('  ✅ cloudflared indirildi ve hazır.');
                    resolve();
                });
            }).on('error', reject);
        };
        download(CLOUDFLARED_URL);
    });
}

async function startTunnel(PORT) {
    if (tunnelRetries >= MAX_TUNNEL_RETRIES) {
        console.log('  ❌ Tunnel başlatma denemesi limiti aşıldı. Tunnel devre dışı.');
        return;
    }
    tunnelRetries++;
    console.log(`  ☁️  Cloudflare Tunnel başlatılıyor... (deneme ${tunnelRetries}/${MAX_TUNNEL_RETRIES})\n`);

    try {
        await downloadCloudflared();
    } catch (err) {
        console.error('  ❌ cloudflared indirilemedi:', err.message);
        setTimeout(() => startTunnel(PORT), 10000);
        return;
    }

    const tunnelProcess = spawn(CLOUDFLARED_PATH, [
        'tunnel', '--url', `http://localhost:${PORT}`, '--no-autoupdate'
    ], {
        stdio: ['ignore', 'pipe', 'pipe']
    });

    let tunnelUrl = null;

    const parseUrl = (text) => {
        const urlMatch = text.match(/https?:\/\/[^\s]+\.trycloudflare\.com[^\s]*/i)
            || text.match(/https?:\/\/[^\s]+/i);
        if (urlMatch && !tunnelUrl && urlMatch[0].includes('trycloudflare.com')) {
            tunnelUrl = urlMatch[0];
            console.log(`\n  ╔══════════════════════════════════════════════════════╗`);
            console.log(`  ║  🔗 PUBLIC TUNNEL URL:                               ║`);
            console.log(`  ║  ${tunnelUrl}`);
            console.log(`  ╚══════════════════════════════════════════════════════╝\n`);
            console.log(`  📋 Bu URL'yi kopyalayıp paylaşabilirsiniz!\n`);
            tunnelRetries = 0; // Başarılı olunca sayacı sıfırla
        }
    };

    tunnelProcess.stdout.on('data', (data) => {
        const text = data.toString();
        // console.log('[tunnel-out]', text.trim());
        parseUrl(text);
    });

    tunnelProcess.stderr.on('data', (data) => {
        const text = data.toString();
        // Sadece URL'i arıyoruz, log kalabalığı yapmasın
        parseUrl(text);
    });

    tunnelProcess.on('close', (code) => {
        console.log(`  ⚠️  Tunnel kapandı (code: ${code}). 5 saniye sonra yeniden başlatılacak...`);
        tunnelUrl = null;
        setTimeout(() => startTunnel(PORT), 5000);
    });

    tunnelProcess.on('error', (err) => {
        console.error('  ❌ Tunnel başlatma hatası:', err.message);
        setTimeout(() => startTunnel(PORT), 5000);
    });
}

// ── Start Application ──
initData();
server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  🚀 ChatVerse sunucusu çalışıyor!`);
    console.log(`  🌐 Port: ${PORT} (Localhost Only)`);
    console.log(`  📅 ${new Date().toLocaleString()}\n`);
});
