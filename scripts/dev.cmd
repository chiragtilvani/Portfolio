@echo off
set "PATH=C:\Users\chirag\AppData\Local\nvm\v24.14.1;%PATH%"
cd /d D:\Portfolio
if "%PORT%"=="" set "PORT=5174"
node node_modules\vite\bin\vite.js --port %PORT% --strictPort
