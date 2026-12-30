@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%USERPROFILE%\Documents\GitHub\MonsterHighApp\dollector-react"

netstat -ano | findstr ":5173" >nul
if %errorlevel% neq 0 (
    start "DOLLECTOR-SERVER" /min cmd /c "npm run dev"
    timeout /t 2 /nobreak >nul
)

start "" msedge --app="http://localhost:5173/"
