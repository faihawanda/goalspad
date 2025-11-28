/* ============================
  SIDEBAR TOGGLE
============================ */
// untuk ambil elemennya.
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

// saat togglenya diklik, sidebarnya muncul.
sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

/* ============================
  ACTIVE NAV HIGHLIGHT
============================ */
// untuk ambil nama file dari URL saat itu.
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll(".nav-link");

// ambil semua link side bar.
navLinks.forEach(link => {
  const linkPage = link.getAttribute("href");

  // kalau lagi dipage itu, tambahin class active.
  if (linkPage === currentPage) {
    link.classList.add("active");
  }
});
