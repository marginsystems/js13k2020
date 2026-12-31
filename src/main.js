import * as Camera from "./engine/camera";
import { initGame, isTouch } from "./game.js";
import { showMainMenu } from "./ui/main.js";

let canvas = document.getElementById("app");

let WIDTH = 1280,
  HEIGHT = 720,
  aspect = WIDTH / HEIGHT,
  pixels = isTouch ? Math.min(devicePixelRatio || 1, 2) : 1;

canvas.width = WIDTH;
canvas.height = HEIGHT;

initGame(canvas, WIDTH, HEIGHT);

// Maintain aspect ratio
onresize = () => {
  if (isTouch) {
    // an upright phone: the game fills the screen down to the arrows
    let upright = innerWidth && innerHeight > innerWidth;
    WIDTH = upright ? 720 : 1280;
    HEIGHT = upright
      ? Math.round((WIDTH * Math.max(innerHeight - 150, innerWidth)) / innerWidth)
      : 720;
    aspect = WIDTH / HEIGHT;
    Camera.resize(WIDTH, HEIGHT);
  }
  let height = Math.min(
    innerHeight,
    innerWidth < WIDTH ? Math.floor(innerWidth / aspect) : HEIGHT
  );
  let width = Math.min(
    innerWidth,
    innerHeight < HEIGHT ? Math.floor(innerHeight * aspect) : WIDTH
  );
  canvas.height = height * pixels;
  canvas.width = width * pixels;
  if (isTouch) {
    canvas.style.height = height + "px";
    canvas.style.width = width + "px";
  }
};
onresize();

showMainMenu();
