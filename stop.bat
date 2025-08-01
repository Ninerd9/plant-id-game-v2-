@echo off
echo Stopping the Plant ID Game server...

for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000"') do (
    set "PID=%%a"
    goto :kill_process
)

echo No server process found running on port 3000.
goto :end

:kill_process
if defined PID (
    echo Server process found with PID: %PID%. Attempting to stop it...
    taskkill /F /PID %PID%
    echo Server stopped successfully.
) else (
    echo Could not find the server process ID.
)

:end
pause 