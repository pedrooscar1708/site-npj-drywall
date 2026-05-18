@echo off
REM Servidor local simples para visualizar o site

cd /d "%~dp0"

echo.
echo ============================================
echo   Iniciando Servidor Local do Site NPJ
echo ============================================
echo.

REM Tentar com Python
python -m http.server 8000 2>nul
if %errorlevel% equ 0 goto success

REM Se Python não funcionar, tentar abrir apenas no navegador
echo.
echo Abrindo no navegador...
start http://localhost:8000
timeout /t 2 /nobreak

exit /b 0

:success
echo.
echo Acesse em: http://localhost:8000
echo.
echo Pressione CTRL+C para encerrar
pause
