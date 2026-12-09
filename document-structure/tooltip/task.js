const linkElements = document.querySelectorAll(".has-tooltip");
for (let link of linkElements) {
  const tooltipElement = document.createElement("div");
  tooltipElement.classList.add("tooltip");
  tooltipElement.textContent = link.getAttribute("title");
  link.after(tooltipElement);

  const linkElementLeft = link.getBoundingClientRect().left;
  const linkElementBottom = link.getBoundingClientRect().bottom;
  tooltipElement.style.position = "absolute";
  tooltipElement.style.left = `${linkElementLeft}px`;
  tooltipElement.style.top = `${linkElementBottom}px`;

  link.addEventListener("click", (event) => {
    event.preventDefault();
    tooltipElement.classList.toggle("tooltip_active");
  });
}