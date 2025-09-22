export class Selection {
  constructor() {
    this.selected = new Set();
    this.selectionRect = null;
    this.startX = 0;
    this.startY = 0;
  }

  clearAll() {
    this.selected.forEach((id) => {
      const sp = document.querySelector(`.char[data-index='${id}']`);
      if (sp) {
        sp.classList.remove("selected");
        sp.draggable = false;
      }
    });
    this.selected.clear();
  }

  toggle(span) {
    const id = span.dataset.index;
    if (this.selected.has(id)) {
      this.selected.delete(id);
      span.classList.remove("selected");
      span.draggable = false;
    } else {
      this.selected.add(id);
      span.classList.add("selected");
      span.draggable = true;
    }
  }

  initRectangleSelection(container) {
    document.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      if (e.target === container) {
        this.startX = e.pageX;
        this.startY = e.pageY;
        this.selectionRect = document.createElement("div");
        this.selectionRect.className = "selection-rect";
        document.body.appendChild(this.selectionRect);

        if (!e.ctrlKey) this.clearAll();
      }
    });

    document.addEventListener("mousemove", (e) => {
      if (!this.selectionRect) return;
      const x = Math.min(e.pageX, this.startX);
      const y = Math.min(e.pageY, this.startY);
      const w = Math.abs(e.pageX - this.startX);
      const h = Math.abs(e.pageY - this.startY);
      Object.assign(this.selectionRect.style, {
        left: x + "px",
        top: y + "px",
        width: w + "px",
        height: h + "px",
      });
    });

    document.addEventListener("mouseup", () => {
      if (this.selectionRect) {
        const rect = this.selectionRect.getBoundingClientRect();
        document.querySelectorAll(".char").forEach((span) => {
          const spanRect = span.getBoundingClientRect();
          const overlap = !(
            rect.right < spanRect.left ||
            rect.left > spanRect.right ||
            rect.bottom < spanRect.top ||
            rect.top > spanRect.bottom
          );
          if (overlap) this.toggle(span);
        });
        this.selectionRect.remove();
        this.selectionRect = null;
      }
    });
  }
}
