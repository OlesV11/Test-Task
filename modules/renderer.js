import { clearElement, createSpan } from "./utils.js";

export class Renderer {
  constructor(display, callbacks) {
    this.display = display;
    this.callbacks = callbacks; // { onCharClick, onDragStart, onDragOver, onDrop }
  }

  render(text) {
    clearElement(this.display);

    [...text].forEach((ch, i) => {
      const span = createSpan(ch, i);
      span.addEventListener("click", this.callbacks.onCharClick);
      span.addEventListener("dragstart", this.callbacks.onDragStart);
      span.addEventListener("dragover", this.callbacks.onDragOver);
      span.addEventListener("drop", this.callbacks.onDrop);
      this.display.appendChild(span);
    });
  }
}
