document.querySelectorAll(".primary-button, .nav-action").forEach((button) => {
  button.addEventListener("click", () => {
    const original = button.textContent.trim();
    button.textContent = "Thank you!";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1600);
  });
});