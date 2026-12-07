const linkElements = document.querySelectorAll(".has-tooltip");
const tooltipElement = document.createElement("div");
tooltipElement.classList.add("tooltip");

for (let link of linkElements) {
  tooltipElement.textContent = link.getAttribute("title");
  link.after(tooltipElement);
  link.addEventListener("click", activateTooltip);
};

function activateTooltip(event) {
  event.preventDefault();
  tooltipElement.classList.toggle("tooltip_active");
}