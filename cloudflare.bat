@echo off
title ChatVerse - Cloudflare (Onerilen)
echo Sunucu arka planda baslatiliyor...
start "ChatVerse Server" node server.js
echo.
echo Cloudflare Tunnel baglantisi kuruluyor...
echo (Lutfen ayni anda acilan diger siyah pencereyi kapatmayin, o sunucudur.)
echo.
npx -y untun@latest tunnel http://localhost:3000
pause
