const BS = 30;
const rows = 17;
const cols = 11;
let game;
let ctx;

window.onLoad = function(){
  game = document.getElementById('game-container');
  game.height = rows * BS;
  game.width  = cols * BS;
  ctx = game.getContext('2d')

  update();
}

function update() {
  ctx.fillStyle = 'black';
  ctx.fillRect = '0, 0, game.width, game.height'
}
