export const clearElement = (element) => {
  element.innerHTML = "";
};

export const createSpan = (char, index) => {
  const span = document.createElement("span");
  span.className = "char";
  span.dataset.index = index;

  if (char === " ") {
    span.innerHTML = "&nbsp;";
    span.dataset.char = " ";
  } else {
    span.textContent = char;
    span.dataset.char = char;
  }

  return span;
};
