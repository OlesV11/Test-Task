export class DragDrop {
  constructor(selection, display) {
    this.selection = selection;
    this.display = display;
  }

  onDragStart = (e) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", e.currentTarget.dataset.index);
  };

  onDragOver = (e) => e.preventDefault();

  onDrop = (e) => {
    e.preventDefault();
    const target = e.currentTarget;
    const srcIndex = e.dataTransfer.getData("text/plain");
    const src = document.querySelector(`.char[data-index='${srcIndex}']`);
    if (!src || src === target) return;

    // Міняємо місцями текст та стани
    const srcText = src.textContent;
    const tgtText = target.textContent;
    src.textContent = tgtText;
    target.textContent = srcText;

    const srcSelected = src.classList.contains("selected");
    const tgtSelected = target.classList.contains("selected");
    src.classList.toggle("selected", tgtSelected);
    target.classList.toggle("selected", srcSelected);
  };

  enableContainerDrop() {
    this.display.addEventListener("dragover", (e) => e.preventDefault());
    this.display.addEventListener("drop", (e) => {
      e.preventDefault();
      const srcIndex = e.dataTransfer.getData("text/plain");
      const src = document.querySelector(`.char[data-index='${srcIndex}']`);
      if (src) this.display.appendChild(src);
    });
  }
}
