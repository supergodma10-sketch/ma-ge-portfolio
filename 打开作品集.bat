@echo off
cd /d "%~dp0"
start "作品集预览服务" /min cmd.exe /c "npm.cmd run preview"
timeout /t 2 /nobreak >nul
start "马哥的个人作品集" "http://127.0.0.1:4173"
