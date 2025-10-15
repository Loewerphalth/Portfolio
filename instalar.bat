@echo off
echo ========================================
echo    INSTALACAO DO PORTFOLIO REACT
echo ========================================
echo.

echo [1/3] Navegando para a pasta do projeto...
cd /d "%~dp0"

echo [2/3] Instalando dependencias...
call npm install

echo.
echo [3/3] Instalacao concluida!
echo.
echo Para executar o projeto:
echo   npm run dev
echo.
echo O projeto sera aberto em: http://localhost:5173
echo.
pause

