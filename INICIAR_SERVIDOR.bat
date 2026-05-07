@echo off
title Servidor Dev — HJ6ABC Radio
color 0A

echo ============================================
echo   PROYECTO HJ6ABC RADIO — SERVIDOR LOCAL
echo ============================================
echo.

:: Verificar Node.js
echo [1/3] Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js no encontrado.
    echo Descarga desde https://nodejs.org
    pause
    exit /b 1
)
for /f %%i in ('node --version') do echo   Node.js %%i
for /f %%i in ('npm --version') do echo   npm %%i
echo.

:: Ir a la carpeta web
cd /d "%~dp0web"

:: Verificar si ya hay node_modules
if exist "node_modules\" (
    echo [2/3] Dependencias ya instaladas. OK
) else (
    echo [2/3] Instalando dependencias con registro oficial...
    npm install --registry https://registry.npmjs.org
    if errorlevel 1 (
        echo ERROR en npm install.
        pause
        exit /b 1
    )
    echo Dependencias instaladas OK
)
echo.

:: Levantar servidor
echo [3/3] Levantando servidor Astro...
echo.
echo  ===========================================
echo   Abre tu navegador en: http://localhost:4321
echo  ===========================================
echo.
echo  Presiona Ctrl+C para detener el servidor.
echo.
npm run dev

pause
