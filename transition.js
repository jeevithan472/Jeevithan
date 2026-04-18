document.addEventListener("DOMContentLoaded", () => {

document.body.classList.add("loaded");

document.querySelectorAll("a").forEach(link => {
  const href = link.getAttribute("href");

  if (href && !href.startsWith("http") && !href.startsWith("#")) {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = href;
      }, 350);
    });
  }
});

});