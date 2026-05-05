@echo off
title ChatVerse - Localtunnel
echo Sunucu arka planda baslatiliyor...
start "ChatVerse Server" node server.js
echo.
echo Localtunnel baglantisi kuruluyor...
echo (Lutfen ayni anda acilan diger siyah pencereyi kapatmayin, o sunucudur.)
echo.
npx -y localtunnel --port 3000
pause
