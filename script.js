// Add project URLs here when you have the individual project pages.
document.querySelectorAll(".project").forEach((project) => {
  project.addEventListener("click", (event) => {
    if (project.getAttribute("href") === "#") {
      event.preventDefault();
    }
  });
});
