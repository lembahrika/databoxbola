document.addEventListener("DOMContentLoaded", () => {
  const headerContainer = document.getElementById("site-header");
  const footerContainer = document.getElementById("site-footer");

  if (headerContainer) {
    fetch("/assets/header.html")
      .then(res => res.text())
      .then(html => {
        headerContainer.innerHTML = html;
      });
  }

  if (footerContainer) {
    fetch("/assets/footer.html")
      .then(res => res.text())
      .then(html => {
        footerContainer.innerHTML = html;
        document.getElementById("year").textContent = new Date().getFullYear();
      });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const headerContainer = document.getElementById("site-header");
  const footerContainer = document.getElementById("site-footer");

  if (headerContainer) {
    fetch("/assets/header.html")
      .then(res => res.text())
      .then(html => {
        headerContainer.innerHTML = html;

        // Setelah header dimuat, aktifkan tombol hamburger
        const menuToggle = document.getElementById("menuToggle");
        const topNav = document.getElementById("topNav");
        if (menuToggle && topNav) {
          menuToggle.addEventListener("click", () => {
            topNav.classList.toggle("active");
          });
        }
      });
  }

  if (footerContainer) {
    fetch("/assets/footer.html")
      .then(res => res.text())
      .then(html => {
        footerContainer.innerHTML = html;
        const year = document.getElementById("year");
        if (year) year.textContent = new Date().getFullYear();
      });
  }
});
