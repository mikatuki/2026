document.addEventListener('DOMContentLoaded', function () {
  const gameContainer = document.querySelector('.gameContainer');
  const ball = document.querySelector('.ball');
  const paddle = document.querySelector('.paddle');
  // ブロックの行数
  const blockLine = 4;
  // 1行あたりのブロック数
  const numBlocks = 8;
  // 1行ごとのブロックカラー
  const blockColor = ['yellow', 'pink', 'red', 'blue'];
  // ブロック（配列）
  let arrBlock = [];

  for (let i = 0; i < blockLine * numBlocks; i++) {
    const block = document.createElement('div');
    block.classList.add('block');
    gameContainer.appendChild(block);
    const row = Math.floor(i / numBlocks);
    const col = i % numBlocks;
    const colorIndex = row % blockColor.length;
    block.style.top = row * 30 + 'px';
    block.style.left = col * 75 + 'px';
    block.style.backgroundColor = blockColor[colorIndex];
    arrBlock.push(block);
  }

  let ballX = 500;
  let ballY = 200;
  let ballSpeedX = 2;
  let ballSpeedY = 2;

  start();

  function start() {
    ballX += ballSpeedX;
    ballY += ballSpeedY;
    ball.style.left = ballX + 'px';
    ball.style.top = ballY + 'px';
    let allBlocksCleared = true;

    // 衝突検出(左右)
    if (ballX < 0 || ballX + 20 > 600) {
      ballSpeedX = -ballSpeedX;
    }
    // 衝突検出(上)
    if (ballY < 0) {
      ballSpeedY = -ballSpeedY;
    }
    // 衝突検出(下)
    if (ballY + 20 > 400) {
      gameOver();
      return;
    }
    // 衝突検出(パドル)
    if (
      // ボールX軸 + ボール幅(20px)でボールの右端がパドルの左端よりも右に位置しているかどうか
      ballX + 20 > paddle.offsetLeft &&
      // ボールX軸 - ボール幅(20px)でボールの左端がパドルの右端よりも左に位置しているかどうか
      ballX - 20 < paddle.offsetLeft + paddle.offsetWidth &&
      // ボールY軸 + ボール幅(20px)でボールの下端がパドルの上端よりも下に位置しているかどうか
      ballY + 20 > paddle.offsetTop &&
      // ボールY軸 - ボール幅(20px)でボールの上端がパドルの下端よりも上に位置しているかどうか
      ballY - 20 < paddle.offsetTop + paddle.offsetHeight
    ) {
      ballSpeedY = -ballSpeedY;
    }

    // 衝突検出(ブロック)
    arrBlock.forEach((block) => {
      if (block.style.display !== 'none') {
        allBlocksCleared = false;
        if (
          ballX + 20 > block.offsetLeft &&
          ballX - 20 < block.offsetLeft + block.offsetWidth &&
          ballY + 20 > block.offsetTop &&
          ballY - 20 < block.offsetTop + block.offsetHeight
        ) {
          ballSpeedY = -ballSpeedY;
          block.style.display = 'none';
        }
      }
      if (allBlocksCleared) {
        gameClear();
        return;
      }
    });

    // ボール繰り返し
    requestAnimationFrame(start);
  }

  //   パドルの操作
  document.addEventListener('mousemove', function (event) {
    const mouseX = event.clientX - gameContainer.getBoundingClientRect().left;
    const paddleX = mouseX - paddle.offsetWidth / 2;
    if (paddleX < 0) {
      paddle.style.left = '0px';
    } else if (paddleX + paddle.offsetWidth > gameContainer.offsetWidth) {
      paddle.style.left = gameContainer.offsetWidth - paddle.offsetWidth + 'px';
    } else {
      paddle.style.left = paddleX + 'px';
    }
  });

  //   ゲームオーバーの処理
  function gameOver() {
    const isRestart = confirm('ゲームオーバー もう一度プレイしますか？');
    if (isRestart) {
      resetGame();
    }
  }
  //   ゲームクリアーの処理
  function gameClear() {
    alert('ゲームクリア！新たにゲームを開始しますか？');
    resetGame();
  }

  function resetGame() {
    ballX = 500;
    ballY = 200;
    ballSpeedX = 2;
    ballSpeedY = 2;
    paddle.style.left = '250px';
    arrBlock.forEach(function (block) {
      block.style.display = 'block';
    });
    start();
  }
});
