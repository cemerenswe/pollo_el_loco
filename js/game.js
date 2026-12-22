let canvas;
let world;

function init() {
  world = new World(canvas);
  canvas = document.getElementById(`canvas`);

  console.log(`my character is`, world.character);
}
