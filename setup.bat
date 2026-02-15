@echo off
echo ================================
echo Redivine-Isimbi Setup Script
echo ================================
echo.

echo Step 1: Installing Backend Dependencies...
cd backend
call npm install
echo.

echo Step 2: Installing Frontend Dependencies...
cd ..
call npm install
echo.

echo ================================
echo Setup Complete!
echo ================================
echo.
echo Next Steps:
echo 1. Setup MySQL database (see SETUP.md)
echo 2. Configure backend/.env file
echo 3. Run: npm run dev (frontend)
echo 4. Run: cd backend && npm run dev (backend)
echo.
echo Default Admin Login:
echo Username: admin
echo Password: admin123
echo.
pause
