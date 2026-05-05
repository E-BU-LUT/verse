@echo off
title ChatVerse - Localhost.run
echo Sunucu arka planda baslatiliyor...
start "ChatVerse Server" node server.js
echo.
echo Localhost.run SSH baglantisi kuruluyor...
echo (Lutfen ayni anda acilan diger siyah pencereyi kapatmayin, o sunucudur.)
echo SSH uyarisi gelirse 'yes' yazip Enter'a basin.
echo.
ssh -R 80:localhost:3000 nokey@localhost.run
pause
