class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        
        this.gridSize = 20;
        this.gridWidth = this.canvas.width / this.gridSize;
        this.gridHeight = this.canvas.height / this.gridSize;
        
        this.snake = [
            {x: 10, y: 10},
            {x: 9, y: 10},
            {x: 8, y: 10}
        ];
        
        this.direction = 'right';
        this.nextDirection = 'right';
        this.food = this.generateFood();
        this.score = 0;
        this.level = 1;
        this.gameSpeed = 150;
        this.gameInterval = null;
        this.isPaused = false;
        this.isGameOver = false;
        this.foodEaten = false;
        
        this.initEventListeners();
        this.render();
    }
    
    initEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        

    }
    
    handleKeyPress(e) {
        if (e.key === ' ') {
            this.togglePause();
            return;
        }
        
        switch(e.key) {
            case 'ArrowUp':
                this.changeDirection('up');
                break;
            case 'ArrowDown':
                this.changeDirection('down');
                break;
            case 'ArrowLeft':
                this.changeDirection('left');
                break;
            case 'ArrowRight':
                this.changeDirection('right');
                break;
        }
    }
    
    changeDirection(newDirection) {
        const oppositeDirections = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };
        
        if (newDirection !== oppositeDirections[this.direction]) {
            this.nextDirection = newDirection;
        }
    }
    
    startGame() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
        }
        
        this.resetGame();
        this.gameInterval = setInterval(() => this.gameLoop(), this.gameSpeed);
        document.getElementById('startBtn').textContent = '重新开始';
        document.getElementById('pauseBtn').disabled = false;
    }
    
    togglePause() {
        if (!this.gameInterval && !this.isPaused) return;
        
        this.isPaused = !this.isPaused;
        document.getElementById('pauseBtn').textContent = this.isPaused ? '继续' : '暂停';
        
        if (this.isPaused) {
            clearInterval(this.gameInterval);
            this.gameInterval = null;
        } else {
            this.gameInterval = setInterval(() => this.gameLoop(), this.gameSpeed);
        }
    }
    
    resetGame() {
        this.snake = [
            {x: 10, y: 10},
            {x: 9, y: 10},
            {x: 8, y: 10}
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.food = this.generateFood();
        this.score = 0;
        this.level = 1;
        this.gameSpeed = 150;
        this.isPaused = false;
        this.isGameOver = false;
        this.foodEaten = false;
        this.updateUI();
    }
    
    gameLoop() {
        if (this.isPaused) return;
        
        this.direction = this.nextDirection;
        this.moveSnake();
        
        if (this.checkCollision()) {
            this.gameOver();
            return;
        }
        
        this.checkFood();
        this.render();
    }
    
    moveSnake() {
        const head = {...this.snake[0]};
        
        switch(this.direction) {
            case 'up':
                head.y -= 1;
                break;
            case 'down':
                head.y += 1;
                break;
            case 'left':
                head.x -= 1;
                break;
            case 'right':
                head.x += 1;
                break;
        }
        
        this.snake.unshift(head);
        
        if (!this.foodEaten) {
            this.snake.pop();
        }
        this.foodEaten = false;
    }
    
    checkCollision() {
        const head = this.snake[0];
        
        if (head.x < 0 || head.x >= this.gridWidth || 
            head.y < 0 || head.y >= this.gridHeight) {
            return true;
        }
        
        for (let i = 1; i < this.snake.length; i++) {
            if (head.x === this.snake[i].x && head.y === this.snake[i].y) {
                return true;
            }
        }
        
        return false;
    }
    
    checkFood() {
        const head = this.snake[0];
        
        if (head.x === this.food.x && head.y === this.food.y) {
            this.food = this.generateFood();
            this.foodEaten = true;
            this.score += 10;
            
            if (this.score % 50 === 0) {
                this.level++;
                this.gameSpeed = Math.max(50, this.gameSpeed - 10);
                if (this.gameInterval) {
                    clearInterval(this.gameInterval);
                    this.gameInterval = setInterval(() => this.gameLoop(), this.gameSpeed);
                }
            }
            
            this.updateUI();
        }
    }
    
    generateFood() {
        let food;
        do {
            food = {
                x: Math.floor(Math.random() * this.gridWidth),
                y: Math.floor(Math.random() * this.gridHeight)
            };
        } while (this.snake.some(segment => segment.x === food.x && segment.y === food.y));
        
        return food;
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.levelElement.textContent = this.level;
    }
    
    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#4CAF50';
        this.snake.forEach((segment, index) => {
            this.ctx.fillRect(
                segment.x * this.gridSize,
                segment.y * this.gridSize,
                this.gridSize - 1,
                this.gridSize - 1
            );
            
            if (index === 0) {
                this.ctx.fillStyle = '#2E7D32';
            }
        });
        
        this.ctx.fillStyle = '#FF5252';
        this.ctx.fillRect(
            this.food.x * this.gridSize,
            this.food.y * this.gridSize,
            this.gridSize - 1,
            this.gridSize - 1
        );
        
        if (this.isGameOver) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.ctx.fillStyle = 'white';
            this.ctx.font = '30px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('游戏结束!', this.canvas.width / 2, this.canvas.height / 2 - 30);
            
            this.ctx.font = '20px Arial';
            this.ctx.fillText(`最终得分: ${this.score}`, this.canvas.width / 2, this.canvas.height / 2 + 20);
        }
    }
    
    gameOver() {
        clearInterval(this.gameInterval);
        this.gameInterval = null;
        this.isGameOver = true;
        this.render();
        document.getElementById('pauseBtn').disabled = true;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});