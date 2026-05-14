#!/bin/bash
echo "========================================"
echo " Tata Pizza - Iniciando sistema local"
echo "========================================"
echo
echo "Instalando dependencias..."
pnpm install
echo
echo "Iniciando servicios..."
# Terminal 1 - Backend
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"'/backend && pnpm run dev"' 2>/dev/null || \
  (gnome-terminal -- bash -c "cd backend && pnpm run dev; exec bash" &)
sleep 3
# Terminal 2 - Frontend cliente  
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"'/frontend-cliente && pnpm run dev"' 2>/dev/null || \
  (gnome-terminal -- bash -c "cd frontend-cliente && pnpm run dev; exec bash" &)
sleep 2
# Terminal 3 - Admin
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"'/frontend-admin && pnpm run dev"' 2>/dev/null || \
  (gnome-terminal -- bash -c "cd frontend-admin && pnpm run dev; exec bash" &)
echo
echo "Listo!"
echo "  Portal cliente : http://localhost:5173"
echo "  Panel admin    : http://localhost:5174"  
echo "  API backend    : http://localhost:8080/api/menu"
