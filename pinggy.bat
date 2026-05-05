@echo off
title ChatVerse - Pinggy
echo Sunucu arka planda baslatiliyor...
start "ChatVerse Server" node server.js
echo.
echo Pinggy SSH baglantisi kuruluyor...
echo (Lutfen ayni anda acilan diger siyah pencereyi kapatmayin, o sunucudur.)
echo SSH uyarisi gelirse 'yes' yazip Enter'a basin.
echo.
ssh -p 443 -R0:localhost:3000 a.pinggy.io
pause
