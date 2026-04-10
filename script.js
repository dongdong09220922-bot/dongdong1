// Game Board Configuration
const BOARD_SIZE = 8;
const TOTAL_CELLS = BOARD_SIZE * BOARD_SIZE;
const COLORS = ['red', 'yellow', 'green', 'purple', 'cyan', 'orange', 'pink', 'lime'];

// Game State
let gameState = {
    board: new Array(TOTAL_CELLS).fill(null),
    currentScore: 0,
    highScore: localStorage.getItem('blockBlastHighScore') || 0,
    isPaused: false,
    gameOver: false,
    nextBlocks: []
};

// Drag & Drop State
let dragState = {
    draggedElement: null,
    draggedIndex: null,
    offsetX: 0,
    offsetY: 0,
    originalColor: null
};

// Initialize Game
function initGame() {
    createGameBoard();
    setupDragDropListeners();
    generateNextBlocks();
    loadHighScore();
    resetGame();
}

// Create Game Board UI
function createGameBoard() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    gameBoard.style.userSelect = 'none';
    
    for (let i = 0; i < TOTAL_CELLS; i++) {
        const cell = document.createElement('div');
        cell.className = 'game-cell';
        cell.id = `cell-${i}`;
        cell.dataset.index = i;
        cell.draggable = true;
        gameBoard.appendChild(cell);
    }
}

// Render Board State
function renderBoard() {
    for (let i = 0; i < TOTAL_CELLS; i++) {
        const cell = document.getElementById(`cell-${i}`);
        const blockColor = gameState.board[i];
        
        cell.className = 'game-cell';
        cell.classList.remove('placed');
        
        if (blockColor) {
            cell.classList.add('filled', blockColor);
        }
    }
}

// Update Score Display
function updateScoreDisplay() {
    const scoreElement = document.getElementById('currentScore');
    scoreElement.textContent = gameState.currentScore;
    
    // 점수 업데이트 애니메이션
    scoreElement.classList.remove('updated');
    void scoreElement.offsetWidth; // Trigger reflow
    scoreElement.classList.add('updated');
    
    setTimeout(() => {
        scoreElement.classList.remove('updated');
    }, 600);
    
    document.getElementById('highScore').textContent = gameState.highScore;
}

// Load High Score
function loadHighScore() {
    const saved = localStorage.getItem('blockBlastHighScore');
    if (saved) {
        gameState.highScore = parseInt(saved);
    }
    updateScoreDisplay();
}

// Save High Score
function saveHighScore() {
    if (gameState.currentScore > gameState.highScore) {
        gameState.highScore = gameState.currentScore;
        localStorage.setItem('blockBlastHighScore', gameState.highScore);
        updateScoreDisplay();
    }
}

// Reset Game
function resetGame() {
    gameState.board = new Array(TOTAL_CELLS).fill(null);
    gameState.currentScore = 0;
    gameState.isPaused = false;
    gameState.gameOver = false;
    gameState.nextBlocks = [];
    
    // 다음 블록 생성
    generateNextBlocks();
    renderNextBlocks();
    
    // 8x8 보드에 초기 블록 배치 (더 많은 블록)
    gameState.board[10] = 'cyan';
    gameState.board[11] = 'red';
    gameState.board[12] = 'yellow';
    gameState.board[19] = 'green';
    gameState.board[20] = 'purple';
    gameState.board[21] = 'orange';
    gameState.board[28] = 'pink';
    gameState.board[29] = 'lime';
    gameState.board[30] = 'cyan';
    gameState.board[37] = 'red';
    gameState.board[38] = 'yellow';
    gameState.board[39] = 'green';
    
    updateScoreDisplay();
    renderBoard();
    console.log('🎮 새 게임이 시작되었습니다! (8x8 보드)');
}

// Check Game Over Condition
function checkGameOver() {
    // 보드가 가득 찼는지 확인
    const filledCells = gameState.board.filter(cell => cell !== null).length;
    
    if (filledCells >= TOTAL_CELLS - 5) {
        // 배치할 수 있는 최소 공간이 없으면 게임 오버
        gameState.gameOver = true;
        console.log('💀 게임 오버! 더 이상 배치할 수 없습니다.');
        alert(`📊 게임 오버!\n최종 점수: ${gameState.currentScore}\n최고 점수: ${gameState.highScore}`);
        return true;
    }
    return false;
}

// Button Event Listeners
document.getElementById('resetBtn').addEventListener('click', resetGame);

document.getElementById('pauseBtn').addEventListener('click', function() {
    gameState.isPaused = !gameState.isPaused;
    this.textContent = gameState.isPaused ? '계속' : '일시정지';
    console.log(gameState.isPaused ? '⏸️ 게임이 일시정지되었습니다.' : '▶️ 게임이 재개되었습니다.');
});

// Drag & Drop Events
function setupDragDropListeners() {
    const gameBoard = document.getElementById('gameBoard');
    const nextPreview = document.getElementById('nextPreview');
    let draggedIndex = null;
    let draggedColor = null;
    let dragSource = null; // 'board' 또는 'nextBlocks'
    
    // ===== 게임 보드 드래그 =====
    // Drag Start
    gameBoard.addEventListener('dragstart', function(e) {
        const cell = e.target.closest('.game-cell');
        if (!cell || !cell.classList.contains('filled')) {
            e.preventDefault();
            return;
        }
        
        draggedIndex = parseInt(cell.dataset.index);
        draggedColor = gameState.board[draggedIndex];
        dragSource = 'board';
        
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', cell.innerHTML);
        
        cell.style.opacity = '0.5';
        console.log(`🎯 보드 드래그 시작: 색상=${draggedColor}, 위치=${draggedIndex}`);
    });
    
    // Drag Over (필수 - drop 허용)
    gameBoard.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    });
    
    // Drag Enter
    gameBoard.addEventListener('dragenter', function(e) {
        const cell = e.target.closest('.game-cell');
        if (cell && !cell.classList.contains('filled') && draggedIndex !== null) {
            cell.style.backgroundColor = 'rgba(0, 212, 255, 0.5)';
        }
    });
    
    // Drag Leave
    gameBoard.addEventListener('dragleave', function(e) {
        const cell = e.target.closest('.game-cell');
        if (cell) {
            cell.style.backgroundColor = '';
        }
    });
    
    // Drop
    gameBoard.addEventListener('drop', function(e) {
        e.preventDefault();
        
        const targetCell = e.target.closest('.game-cell');
        if (!targetCell) return;
        
        const targetIndex = parseInt(targetCell.dataset.index);
        
        if (dragSource === 'board') {
            // 보드의 블록을 보드의 다른 위치로 이동
            if (!gameState.board[targetIndex] && draggedIndex !== null) {
                gameState.board[targetIndex] = draggedColor;
                gameState.board[draggedIndex] = null;
                
                console.log(`✅ 블록 이동: ${draggedIndex} → ${targetIndex}`);
                
                renderBoard();
                
                // 라인 확인
                setTimeout(() => {
                    removeCompleteLines();
                    renderBoard();
                    renderNextBlocks();
                    checkGameOver();
                }, 100);
            }
        } else if (dragSource === 'nextBlocks') {
            // 다음 블록을 보드에 배치
            if (!gameState.board[targetIndex]) {
                gameState.board[targetIndex] = draggedColor;
                
                // 사용한 다음 블록 제거 및 새로운 블록 추가
                gameState.nextBlocks.shift();
                generateNextBlocks();
                
                console.log(`✅ 다음 블록 배치: 색상=${draggedColor}, 위치=${targetIndex}`);
                
                renderBoard();
                renderNextBlocks();
                
                // 라인 확인
                setTimeout(() => {
                    removeCompleteLines();
                    renderBoard();
                    renderNextBlocks();
                    checkGameOver();
                }, 100);
            }
        }
        
        // 모든 셀 스타일 초기화
        document.querySelectorAll('.game-cell').forEach(cell => {
            cell.style.opacity = '';
            cell.style.backgroundColor = '';
        });
        
        draggedIndex = null;
        draggedColor = null;
        dragSource = null;
    });
    
    // Drag End
    gameBoard.addEventListener('dragend', function(e) {
        document.querySelectorAll('.game-cell').forEach(cell => {
            cell.style.opacity = '';
            cell.style.backgroundColor = '';
        });
        draggedIndex = null;
        draggedColor = null;
        dragSource = null;
    });
    
    // ===== 다음 블록 드래그 =====
    nextPreview.addEventListener('dragstart', function(e) {
        const blockDiv = e.target.closest('.next-block');
        if (!blockDiv) {
            e.preventDefault();
            return;
        }
        
        const blockIndex = Array.from(nextPreview.children).indexOf(blockDiv);
        draggedColor = gameState.nextBlocks[blockIndex];
        dragSource = 'nextBlocks';
        
        e.dataTransfer.effectAllowed = 'move';
        blockDiv.style.opacity = '0.5';
        
        console.log(`🎯 다음 블록 드래그: 색상=${draggedColor}`);
    });
    
    nextPreview.addEventListener('dragend', function(e) {
        const blockDiv = e.target.closest('.next-block');
        if (blockDiv) {
            blockDiv.style.opacity = '';
        }
    });
}

// Place Block
function placeBlock(index, color) {
    gameState.board[index] = color;
    
    // 애니메이션 효과
    const cell = document.getElementById(`cell-${index}`);
    if (cell) {
        setTimeout(() => {
            cell.classList.add('placed');
        }, 50);
    }
}

// Remove Block
function removeBlock(index) {
    gameState.board[index] = null;
}

// Generate Random Block
function generateRandomBlock() {
    return COLORS[Math.floor(Math.random() * COLORS.length)];
}

// Generate Next Blocks (3개 미리 생성)
function generateNextBlocks() {
    while (gameState.nextBlocks.length < 3) {
        gameState.nextBlocks.push(generateRandomBlock());
    }
}

// Display Next Blocks
function renderNextBlocks() {
    const nextPreview = document.getElementById('nextPreview');
    nextPreview.innerHTML = '';
    
    gameState.nextBlocks.forEach((color, index) => {
        const blockDiv = document.createElement('div');
        blockDiv.className = `next-block filled ${color}`;
        blockDiv.style.aspectRatio = '1';
        blockDiv.style.borderRadius = '5px';
        blockDiv.style.margin = '5px';
        blockDiv.style.cursor = 'grab';
        blockDiv.draggable = true;
        blockDiv.textContent = `${index + 1}`;
        blockDiv.style.display = 'flex';
        blockDiv.style.alignItems = 'center';
        blockDiv.style.justifyContent = 'center';
        blockDiv.style.fontSize = '12px';
        blockDiv.style.fontWeight = 'bold';
        blockDiv.style.userSelect = 'none';
        
        nextPreview.appendChild(blockDiv);
    });
}

// Check for Complete Lines (Rows)
function checkCompleteRows() {
    const completedRows = [];
    
    for (let row = 0; row < BOARD_SIZE; row++) {
        let isComplete = true;
        for (let col = 0; col < BOARD_SIZE; col++) {
            const index = row * BOARD_SIZE + col;
            if (!gameState.board[index]) {
                isComplete = false;
                break;
            }
        }
        if (isComplete) {
            completedRows.push(row);
        }
    }
    
    return completedRows;
}

// Check for Complete Lines (Columns)
function checkCompleteColumns() {
    const completedColumns = [];
    
    for (let col = 0; col < BOARD_SIZE; col++) {
        let isComplete = true;
        for (let row = 0; row < BOARD_SIZE; row++) {
            const index = row * BOARD_SIZE + col;
            if (!gameState.board[index]) {
                isComplete = false;
                break;
            }
        }
        if (isComplete) {
            completedColumns.push(col);
        }
    }
    
    return completedColumns;
}

// Remove Complete Lines
function removeCompleteLines() {
    const rows = checkCompleteRows();
    const cols = checkCompleteColumns();
    
    if (rows.length === 0 && cols.length === 0) {
        return 0;
    }
    
    // 제거할 셀 인덱스 저장
    const cellsToRemove = new Set();
    
    // 완성된 행 제거
    rows.forEach(row => {
        for (let col = 0; col < BOARD_SIZE; col++) {
            cellsToRemove.add(row * BOARD_SIZE + col);
        }
    });
    
    // 완성된 열 제거
    cols.forEach(col => {
        for (let row = 0; row < BOARD_SIZE; row++) {
            cellsToRemove.add(row * BOARD_SIZE + col);
        }
    });
    
    // 제거 애니메이션
    animateRemoval(Array.from(cellsToRemove));
    
    // 실제 제거
    cellsToRemove.forEach(index => {
        gameState.board[index] = null;
    });
    
    // 점수 계산: 한 라인당 100점, 추가 라인마다 50점씩 증가
    const totalLines = rows.length + cols.length;
    const points = totalLines > 0 ? (100 + (totalLines - 1) * 50) : 0;
    
    gameState.currentScore += points;
    updateScoreDisplay();
    saveHighScore();
    
    console.log(`🎉 ${totalLines}개 라인 제거! +${points}점`);
    
    return totalLines;
}

// Animate Block Removal
function animateRemoval(indices) {
    indices.forEach(index => {
        const cell = document.getElementById(`cell-${index}`);
        if (cell) {
            cell.style.animation = 'sparkle 0.6s ease-out';
            cell.classList.add('removing');
        }
    });
}

// Initialize on Page Load
window.addEventListener('DOMContentLoaded', initGame);
