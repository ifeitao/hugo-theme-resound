// Chrome 恐龙游戏简化版
(function() {
  'use strict';
  var canvas = document.getElementById('game');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  var labels = {
    score: canvas.getAttribute('data-label-score') || 'Score',
    start: canvas.getAttribute('data-label-start') || 'Press Space to start',
    over: canvas.getAttribute('data-label-over') || 'Game over',
    restart: canvas.getAttribute('data-label-restart') || 'Press Space to restart'
  };

  // Game state
  var gameRunning = false;
  var gameOver = false;
  var score = 0;
  var highScore = 0;
  try { highScore = parseInt(localStorage.getItem('dino-highscore'), 10) || 0; } catch (e) { /* noop */ }
  var highScoreEl = document.getElementById('highScore');
  if (highScoreEl) highScoreEl.textContent = highScore;

  // Colours follow the active palette and light/dark mode.
  var colors = { ink: '#535353', bg: '#ffffff' };
  function readColors() {
    var style = getComputedStyle(document.documentElement);
    var ink = style.getPropertyValue('--color-muted').trim();
    var bg = style.getPropertyValue('--color-bg').trim();
    colors.ink = ink || '#535353';
    colors.bg = bg || '#ffffff';
  }
  readColors();
  if (window.MutationObserver) {
    new MutationObserver(readColors).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-palette']
    });
  }
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', readColors);
  }

  var dino = {
    x: 50,
    y: 100,
    width: 20,
    height: 40,
    dy: 0,
    jumpPower: -12,
    gravity: 0.6,
    jumping: false
  };

  var obstacles = [];
  var obstacleTimer = 0;
  var obstacleInterval = 100;
  var ground = canvas.height - 20;
  dino.y = ground - dino.height;

  function drawDino() {
    ctx.fillStyle = colors.ink;
    ctx.fillRect(dino.x, dino.y, dino.width, dino.height);
    ctx.fillStyle = colors.bg;
    ctx.fillRect(dino.x + 12, dino.y + 5, 3, 3);
  }

  function drawObstacle(obstacle) {
    ctx.fillStyle = colors.ink;
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
  }

  function drawGround() {
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, ground + 10);
    ctx.lineTo(canvas.width, ground + 10);
    ctx.stroke();
  }

  function drawScore() {
    ctx.fillStyle = colors.ink;
    ctx.font = '16px monospace';
    ctx.fillText(labels.score + ': ' + Math.floor(score), canvas.width - 110, 30);
  }

  function jump() {
    if (!dino.jumping && dino.y >= ground - dino.height) {
      dino.dy = dino.jumpPower;
      dino.jumping = true;
    }
  }

  function updateDino() {
    dino.dy += dino.gravity;
    dino.y += dino.dy;
    if (dino.y >= ground - dino.height) {
      dino.y = ground - dino.height;
      dino.dy = 0;
      dino.jumping = false;
    }
  }

  function updateObstacles() {
    obstacleTimer++;
    if (obstacleTimer > obstacleInterval) {
      obstacles.push({
        x: canvas.width,
        y: ground - 20,
        width: 15,
        height: 20,
        speed: 5
      });
      obstacleTimer = 0;
      obstacleInterval = Math.max(60, 100 - Math.floor(score / 100));
    }
    for (var i = obstacles.length - 1; i >= 0; i--) {
      obstacles[i].x -= obstacles[i].speed;
      if (obstacles[i].x + obstacles[i].width < 0) {
        obstacles.splice(i, 1);
        score += 10;
      }
    }
  }

  function checkCollision() {
    for (var i = 0; i < obstacles.length; i++) {
      var obstacle = obstacles[i];
      if (dino.x < obstacle.x + obstacle.width &&
          dino.x + dino.width > obstacle.x &&
          dino.y < obstacle.y + obstacle.height &&
          dino.y + dino.height > obstacle.y) {
        return true;
      }
    }
    return false;
  }

  function endGame() {
    gameRunning = false;
    gameOver = true;
    if (score > highScore) {
      highScore = Math.floor(score);
      try { localStorage.setItem('dino-highscore', highScore); } catch (e) { /* noop */ }
      if (highScoreEl) highScoreEl.textContent = highScore;
    }
    ctx.fillStyle = colors.bg;
    ctx.globalAlpha = 0.75;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.fillStyle = colors.ink;
    ctx.font = 'bold 30px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels.over, canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = '18px Arial, sans-serif';
    ctx.fillText(labels.restart, canvas.width / 2, canvas.height / 2 + 20);
    ctx.textAlign = 'left';
  }

  function resetGame() {
    gameRunning = true;
    gameOver = false;
    score = 0;
    obstacles = [];
    obstacleTimer = 0;
    obstacleInterval = 100;
    dino.y = ground - dino.height;
    dino.dy = 0;
    dino.jumping = false;
  }

  function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (gameRunning) {
      updateDino();
      updateObstacles();
      if (checkCollision()) {
        endGame();
      } else {
        score += 0.1;
      }
    }
    drawGround();
    drawDino();
    obstacles.forEach(drawObstacle);
    drawScore();
    if (!gameRunning && !gameOver) {
      ctx.fillStyle = colors.ink;
      ctx.font = '20px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(labels.start, canvas.width / 2, canvas.height / 2);
      ctx.textAlign = 'left';
    }
    requestAnimationFrame(gameLoop);
  }

  document.addEventListener('keydown', function(e) {
    if (e.code === 'Space') {
      e.preventDefault();
      if (!gameRunning && !gameOver) {
        resetGame();
      } else if (gameOver) {
        resetGame();
      } else {
        jump();
      }
    }
  });

  canvas.addEventListener('click', function() {
    if (!gameRunning && !gameOver) {
      resetGame();
    } else if (gameOver) {
      resetGame();
    } else {
      jump();
    }
  });

  canvas.addEventListener('touchstart', function(e) {
    e.preventDefault();
    if (!gameRunning && !gameOver) {
      resetGame();
    } else if (gameOver) {
      resetGame();
    } else {
      jump();
    }
  });

  gameLoop();
})();
