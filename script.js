window.onload = function()
{
    var canvasWidth = 900;
    var canvasHeight = 600;
    var blockSize = 30;
    var ctx;
    var delay = 100;
    var snakee;
    var food;
    var direction = 'right';
    var nextDirection = 'right';
    var score = 0;
    var gameOver = false;

    class Snake {
        constructor(body) {
            this.body = body;
        }
        draw() {
            ctx.save();
            ctx.fillStyle = "#00cc66";
            for (var i = 0; i < this.body.length; i++) {
                ctx.globalAlpha = 0.8 - i * 0.05;
                drawBlock(ctx, this.body[i]);
            }
            ctx.globalAlpha = 1.0;
            ctx.restore();
        }
        advance() {
            var nextPosition = this.body[0].slice();
            switch(direction) {
                case 'left': nextPosition[0] -= 1; break;
                case 'right': nextPosition[0] += 1; break;
                case 'up': nextPosition[1] -= 1; break;
                case 'down': nextPosition[1] += 1; break;
            }
            this.body.unshift(nextPosition);
            if (food && nextPosition[0] === food[0] && nextPosition[1] === food[1]) {
                score++;
                placeFood();
            } else {
                this.body.pop();
            }
        }
        checkCollision() {
            var head = this.body[0];
            // Wall collision
            if (head[0] < 0 || head[0] >= canvasWidth/blockSize || head[1] < 0 || head[1] >= canvasHeight/blockSize) {
                return true;
            }
            // Self collision
            for (var i = 1; i < this.body.length; i++) {
                if (head[0] === this.body[i][0] && head[1] === this.body[i][1]) {
                    return true;
                }
            }
            return false;
        }
    }

    init();
    function init()
    {
        var canvas = document.createElement('canvas');
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        canvas.style.border = "2px solid #333";
        canvas.style.background = "#222";
        document.body.appendChild(canvas);
        ctx = canvas.getContext('2d');
        snakee = new Snake([[6,4], [5,4], [4,4]]);
        direction = 'right';
        nextDirection = 'right';
        score = 0;
        gameOver = false;
        placeFood();
        document.onkeydown = handleKeyDown;
        refreshCanvas();
    }
    function refreshCanvas()
    {
        if (gameOver) {
            showGameOver();
            return;
        }
        ctx.clearRect(0,0,canvasWidth, canvasHeight);
        direction = nextDirection;
        snakee.advance();
        if (snakee.checkCollision()) {
            gameOver = true;
            showGameOver();
            return;
        }
        snakee.draw();
        drawFood();
        drawScore();
        setTimeout(refreshCanvas, delay);
    }

    function drawBlock(ctx, position)
    {
        var x = position[0] * blockSize;
        var y = position[1] * blockSize;
        ctx.fillRect(x, y, blockSize, blockSize);
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, blockSize, blockSize);
    }

    function placeFood() {
        var x, y, collision;
        do {
            x = Math.floor(Math.random() * (canvasWidth/blockSize));
            y = Math.floor(Math.random() * (canvasHeight/blockSize));
            collision = snakee.body.some(function(segment) {
                return segment[0] === x && segment[1] === y;
            });
        } while (collision);
        food = [x, y];
    }

    function drawFood() {
        ctx.save();
        ctx.fillStyle = '#ffcc00';
        drawBlock(ctx, food);
        ctx.restore();
    }

    function drawScore() {
        ctx.save();
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.fillText('Score: ' + score, 20, 30);
        ctx.restore();
    }

    function handleKeyDown(e) {
        var key = e.key || e.keyCode;
        switch(key) {
            case 'ArrowLeft': case 37:
                if (direction !== 'right') nextDirection = 'left'; break;
            case 'ArrowUp': case 38:
                if (direction !== 'down') nextDirection = 'up'; break;
            case 'ArrowRight': case 39:
                if (direction !== 'left') nextDirection = 'right'; break;
            case 'ArrowDown': case 40:
                if (direction !== 'up') nextDirection = 'down'; break;
            case 'r': case 'R':
                if (gameOver) restartGame(); break;
        }
    }

    function showGameOver() {
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Game Over', canvasWidth/2, canvasHeight/2 - 30);
        ctx.font = '32px Arial';
        ctx.fillText('Score: ' + score, canvasWidth/2, canvasHeight/2 + 20);
        ctx.font = '24px Arial';
        ctx.fillText('Press R to Restart', canvasWidth/2, canvasHeight/2 + 60);
        ctx.restore();
    }

    function restartGame() {
        document.body.removeChild(document.querySelector('canvas'));
        init();
    }

   

}