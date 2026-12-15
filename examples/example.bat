@echo off
rem Line comment: https://example.com
setlocal EnableDelayedExpansion

set /a MAX_COUNT=255
set "LOG_FILE=%TEMP%\example.log"

if "%~1"=="" (
  echo Usage: %~nx0 {start^|stop^|backup} [name...] 1>&2
  exit /b 1
)

if /i "%~1"=="start" goto :start
if /i "%~1"=="stop" goto :stop
if /i "%~1"=="backup" goto :backup
echo Unknown command: %~1 1>&2
exit /b 2

:start
shift
if "%~1"=="" goto :done
call :print_message "Hello, %~1 (max: %MAX_COUNT%)"
goto :start

:stop
call :print_message
type "%LOG_FILE%" | sort
goto :done

:backup
copy /y "%LOG_FILE%" ^
  "%LOG_FILE%.bak" && echo Copied || echo Failed & ver

:done
echo Exit code: %ERRORLEVEL%
exit /b 0

rem Prints a timestamped message and appends it to the log file.
:print_message
set "MESSAGE=%~1"
if not defined MESSAGE set "MESSAGE=Monokai Kai"
for /f "delims=" %%T in ('time /t') do set "NOW=%%T"
echo [!NOW!] !MESSAGE!
echo [!NOW!] !MESSAGE!>> "%LOG_FILE%"
exit /b 0
