import { Renderer } from "./modules/renderer.js";
import { Selection } from "./modules/selection.js";
import { DragDrop } from "./modules/dragdrop.js";

const display = document.getElementById("textDisplay");
const selection = new Selection();
selection.initRectangleSelection(display);

const dragdrop = new DragDrop(selection, display);

const renderer = new Renderer(display, {
  onCharClick: (e) => {
    if (!e.ctrlKey) selection.clearAll();
    selection.toggle(e.currentTarget);
  },
  onDragStart: dragdrop.onDragStart,
  onDragOver: dragdrop.onDragOver,
  onDrop: dragdrop.onDrop,
});

dragdrop.enableContainerDrop();

document.getElementById("submitBtn").addEventListener("click", () => {
  const text = document.getElementById("userInput").value;
  if (text) renderer.render(text);
});
