# 🕹️ Block Blast Web

HTML/CSS/JS를 활용한 **10x10 블록 퍼즐 게임**입니다. Node.js Express 서버로 구동됩니다.

## 🎮 게임 내용

- **100개 셀**: 10x10 그리드로 구성된 게임 보드
- **드래그 & 드롭**: 마우스로 블록을 이동하고 배치
- **라인 제거**: 행이나 열을 완전히 채우면 자동으로 제거
- **점수 시스템**: 라인 제거 시 점수 획득
  - 1개 라인: 100점
  - 2개 라인: 150점 (추가마다 50점)
- **최고 점수**: localStorage에 자동 저장
- **게임 오버**: 배치 불가능할 때 자동 종료

## ✨ 주요 기능

### UI/UX
- ✅ 다크 모드 배경 (모던한 그래디언트)
- ✅ 비비드한 블록 색상 (파란색, 빨간색, 노란색, 초록색, 보라색)
- ✅ 반응형 디자인

### 게임 플레이
- ✅ 바닐라 JS Drag & Drop 이벤트
- ✅ 실시간 점수 표시
- ✅ 일시정지/재개 기능
- ✅ 새 게임 시작 버튼

### 애니메이션
- ✅ 블록 배치 시 스프링 효과
- ✅ 라인 제거 시 반짝이는 효과
- ✅ 점수 업데이트 애니메이션
- ✅ 부드러운 전환 효과

### 기술
- ✅ localStorage 최고 점수 저장
- ✅ Express 백엔드 서버
- ✅ RESTful API

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express
- **Storage**: localStorage (클라이언트)

## 📋 필수 요구사항

- Node.js 12.0 이상
- npm 또는 yarn

## 🚀 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 서버 실행
```bash
npm start
```

또는
```bash
node server.js
```

### 3. 브라우저에서 접속
```
http://localhost:3000
```

## 📡 API 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/` | 게임 페이지 |
| GET | `/api/game-info` | 게임 정보 조회 |
| GET | `/api/highscore` | 최고 점수 정보 |
| GET | `/api/health` | 서버 상태 확인 |

## 📁 프로젝트 구조

```
block-blast-web/
├── index.html          # 메인 HTML
├── style.css           # 스타일시트
├── script.js           # 게임 로직
├── server.js           # Express 서버
├── package.json        # 프로젝트 설정
├── README.md           # 이 파일
├── requirement.md      # 요구사항
├── feature.md          # 기능 체크리스트
└── .gitignore         # Git 무시 파일
```

## 🎮 게임 방법

1. **블록 선택**: 게임 보드의 블록을 클릭하고 드래그
2. **배치**: 빈 셀에 드롭하여 블록 배치
3. **라인 완성**: 행이나 열을 완전히 채우면 자동 제거
4. **점수 획득**: 라인 제거 시 점수 획득
5. **게임 오버**: 더 이상 배치할 수 없을 때 게임 종료

## 🎨 색상 테마

- **배경**: 진한 파란색과 보라색 그래디언트
- **블록**: 
  - 🔵 Cyan (파란색)
  - 🔴 Red (빨간색)
  - 🟡 Yellow (노란색)
  - 🟢 Green (초록색)
  - 🟣 Purple (보라색)
- **강조**: Neon 색상들로 비비드한 느낌

## 📝 개발 정보

- **Created**: 2026년 4월
- **Version**: 1.0.0
- **Status**: ✅ 완성

## 📄 라이선스

MIT License

---

**즐거운 게임되세요! 🎉**