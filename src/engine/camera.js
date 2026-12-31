import { identity, orthographic, transform } from "./math";

export let projectionMatrix = identity();

export let update = (width, height) => {
  projectionMatrix = identity();
  projectionMatrix = orthographic(0, width, height, 0, 2000, -2000);
};

export let move = (x, y) => {
  transform(projectionMatrix, { x, y });
};

let viewWidth, viewHeight, frame = update;

// how the current scene fits itself into the view, now and after every resize
export let setFrame = (newFrame) => {
  frame = newFrame;
  frame(viewWidth, viewHeight);
};

export let resize = (width, height) => {
  viewWidth = width;
  viewHeight = height;
  frame(width, height);
};
