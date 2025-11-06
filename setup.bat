@echo off
echo ===================================
echo Neo Glass React - Standalone Setup
echo ===================================
echo.

REM Navigate to neo-glass-react directory
cd /d "C:\Users\chand\Downloads\Chanand-frontend\variants\neo-glass-react"

echo Installing dependencies...
call npm install
echo.

echo ===================================
echo Setup complete!
echo ===================================
echo.
echo To run the application:
echo   npm run dev
echo.
echo To build for production:
echo   npm run build
echo.
pause
