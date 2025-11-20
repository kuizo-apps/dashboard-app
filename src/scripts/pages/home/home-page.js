import { createHomeOverviewTemplate } from "../../templates/templates.js";
import * as Api from "../../data/api.js";
import * as Auth from "../../utils/auth.js";
import HomePresenter from "./home-presenter.js";

class HomePage {
  render() {
    // Ambil nama user untuk ditampilkan di teks "Selamat Datang"
    const userName = Auth.getUserName() || "Bapak/Ibu Guru";

    // HANYA return konten overview, jangan createDashboardTemplate lagi
    return createHomeOverviewTemplate(userName);
  }

  afterRender() {
    // Inisialisasi presenter (jika nanti ada logic fetch data statistik di overview)
    this._presenter = new HomePresenter({
      view: this,
      authModel: Auth,
    });

    // Tidak perlu event listener sidebar/logout disini lagi
    // karena sudah ditangani oleh App.js
  }
}

export default HomePage;
