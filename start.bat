@echo off
echo Installing dependencies (if any are missing)...
call npm install

echo.
echo Starting the Plant ID Game server...
echo You can access the game at http://localhost:3000 in your web browser.
echo.
call npm start 