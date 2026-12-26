@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo ======================================
echo       IMPOSTOR - GERADOR ANDROID
echo ======================================
echo.
where node >nul 2>nul || (echo ERRO: instale o Node.js LTS primeiro. & pause & exit /b 1)
where npm >nul 2>nul || (echo ERRO: npm nao encontrado. & pause & exit /b 1)
if not exist node_modules (
  echo Instalando dependencias do projeto...
  call npm install || (echo Falha ao instalar dependencias. & pause & exit /b 1)
)
if not exist android (
  echo Criando projeto Android...
  call npx cap add android || (echo Falha ao criar projeto Android. & pause & exit /b 1)
)
echo Sincronizando arquivos e icones...
call npx cap sync android || (echo Falha na sincronizacao. & pause & exit /b 1)
echo.
echo Projeto Android pronto. Abrindo no Android Studio...
call npx cap open android
pause
