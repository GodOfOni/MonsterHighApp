@echo off
setlocal
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%USERPROFILE%\Documents\GitHub\MonsterHighApp\dollector-react"

echo === Zamykanie starych procesow Node (jesli istnieja) ===
taskkill /IM node.exe /F >nul 2>&1

echo === Uruchamianie serwera Vite ===
start "DOLLECTOR-SERVER" cmd /k "npx vite --host 127.0.0.1 --port 5173 --strictPort"

timeout /t 4 /nobreak >nul
start "" msedge --user-data-dir="%LOCALAPPDATA%\DollectorEdgeProfile" --app="http://127.0.0.1:5173/"
endlocal
