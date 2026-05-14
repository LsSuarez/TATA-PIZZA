@echo off
echo ========================================
echo  Tata Pizza - Iniciando sistema local
echo ========================================
echo.
echo Instalando dependencias...
call pnpm install
echo.
echo Abriendo 3 terminales...
start "BACKEND - API" cmd /k "cd backend && pnpm run dev"
timeout /t 3 /nobreak >nul
start "FRONTEND CLIENTE" cmd /k "cd frontend-cliente && pnpm run dev"
timeout /t 2 /nobreak >nul
start "FRONTEND ADMIN" cmd /k "cd frontend-admin && pnpm run dev"
echo.
echo Sistema iniciado!
echo   Portal cliente : http://localhost:5173
echo   Panel admin    : http://localhost:5174
echo   API backend    : http://localhost:8080/api/menu
echo.
pause
