@echo off
setlocal
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%USERPROFILE%\Documents\GitHub\MonsterHighApp\dollector-react"

if not exist "package.json" (
    echo Brak package.json w: %CD%
    pause
    exit /b 1
)

REM Sprawdź czy :5173 jest już w stanie LISTENING
netstat -ano | findstr /R ":5173 .*LISTENING" >nul
if %errorlevel% neq 0 (
    start "DOLLECTOR-SERVER" cmd /k "npm run dev"
)

REM Czekaj aż Vite faktycznie zacznie słuchać na 5173 (max ~20s)
set /a tries=0
:wait_vite
netstat -ano | findstr /R ":5173 .*LISTENING" >nul
if %errorlevel% equ 0 goto open_app
set /a tries+=1
if %tries% geq 20 (
    echo Serwer Vite nie wystartowal na porcie 5173. Sprawdz okno DOLLECTOR-SERVER.
    pause
    exit /b 1
)
timeout /t 1 /nobreak >nul
goto wait_vite

:open_app
start "" msedge --app="http://localhost:5173/"
endlocal
