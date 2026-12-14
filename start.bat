@echo off
chcp 65001 >nul
REM 피아노 연습실 실행: 더블클릭하면 서버가 켜지고 브라우저가 열립니다.
cd /d "%~dp0"
if not exist node_modules (
  echo 처음 실행이라 패키지를 설치합니다...
  call npm install
)
start "" http://localhost:5173
call npm run dev
