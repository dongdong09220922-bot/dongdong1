const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API: 최고 점수 조회
app.get('/api/highscore', (req, res) => {
    res.json({
        message: '최고 점수는 클라이언트의 localStorage에 저장됩니다.',
        note: 'Block Blast Web'
    });
});

// API: 게임 정보
app.get('/api/game-info', (req, res) => {
    res.json({
        name: 'Block Blast Web',
        version: '1.0.0',
        description: '10x10 블록 퍼즐 게임',
        features: [
            '100개 셀 그리드 시스템',
            'Drag & Drop 기능',
            '라인 제거 및 점수 시스템',
            'localStorage 저장',
            '애니메이션 효과',
            '다크 모드 디자인'
        ]
    });
});

// Health Check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: '✅ Server is running!' });
});

// 404 Error Handler
app.use((req, res) => {
    res.status(404).json({ error: '404 - Page Not Found' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════╗
║     🕹️  Block Blast Web Server Started 🕹️      ║
╚════════════════════════════════════════════════╝

🚀 Server URL: http://localhost:${PORT}
📝 API Routes:
   - GET  /              → Game Page
   - GET  /api/game-info → Game Information
   - GET  /api/highscore → High Score Info
   - GET  /api/health    → Server Health Check

⏹️  서버를 종료하려면 Ctrl + C를 누르세요.
    `);
});
