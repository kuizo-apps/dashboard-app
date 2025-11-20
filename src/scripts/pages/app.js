import { getActiveRoute } from "../routes/url-parser.js";
import routes from "../routes/routes.js";
import NotFoundPage from "./not-found-page.js";
import { getLogout, getUserName } from "../utils/auth.js"; // Tambahkan getUserName
import { createDashboardTemplate } from "../templates/templates.js"; // Ganti import ini
import Swal from "sweetalert2"; // Import Swal untuk logout confirmation

class App {
  constructor({ appContainer }) {
    this._appContainer = appContainer;
  }

  // Logic untuk Sidebar, Navbar, dan Logout global
  _initialDashboardShell() {
    // 1. Logic Sidebar Mobile (Hamburger)
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementById("mainContent");

    if (mobileBtn && sidebar) {
      mobileBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        sidebar.classList.toggle("active"); // Pastikan CSS menggunakan class .active
      });
    }

    if (mainContent && sidebar) {
      mainContent.addEventListener("click", () => {
        sidebar.classList.remove("active");
      });
    }

    // 2. Logic Logout
    const logoutBtn = document.getElementById("logoutButtonSidebar");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this._handleLogout();
      });
    }

    // 3. Set Nama User di Header
    const headerName = document.getElementById("headerUserName");
    const userName = getUserName();
    if (userName && headerName) {
      headerName.innerText = userName;
    }

    // 4. Set Menu Aktif
    this._updateActiveMenu();
  }

  _handleLogout() {
    Swal.fire({
      title: "Konfirmasi Keluar",
      text: "Apakah Anda yakin ingin mengakhiri sesi?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        getLogout();
      }
    });
  }

  _updateActiveMenu() {
    const currentHash = window.location.hash || "#/home";
    const sidebarNav = document.querySelector(".sidebar-nav");
    if (!sidebarNav) return;

    // Hapus active lama
    sidebarNav.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.remove("active");
    });

    // Tambah active baru
    const activeLink = sidebarNav.querySelector(`a[href="${currentHash}"]`);
    if (activeLink) {
      activeLink.classList.add("active");
    }
  }

  async renderPage() {
    const url = getActiveRoute() || "/";
    const page = routes[url] ? routes[url]() : new NotFoundPage();

    if (page) {
      const isSpecialPage = url === "/login" || page instanceof NotFoundPage;

      if (isSpecialPage) {
        // Jika halaman Login atau 404, render full page tanpa dashboard layout
        this._appContainer.innerHTML = await page.render();
      } else {
        // 1. Render Konten Halaman dulu (misal: Home Overview)
        const pageContent = await page.render();

        // 2. Bungkus Konten dengan Dashboard Layout
        this._appContainer.innerHTML = createDashboardTemplate(pageContent);

        // 3. Jalankan Logic Dashboard (Sidebar, Logout, User Name)
        this._initialDashboardShell();
      }

      // 4. Jalankan logic spesifik halaman tersebut (jika ada)
      if (page.afterRender) {
        await page.afterRender();
      }
    }
  }
}

export default App;
