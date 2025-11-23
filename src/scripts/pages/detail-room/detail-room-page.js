import DetailRoomPresenter from "./detail-room-presenter.js";
import { getActiveRoute } from "../../routes/url-parser.js"; // Atau helper parse URL kamu

class DetailRoomPage {
  render() {
    return `
      <div class="page-content">
        <div class="mb-3">
            <a href="#/rooms" class="btn-back-link text-secondary text-decoration-none">
                <i class="bi bi-arrow-left"></i> Kembali ke Daftar Room
            </a>
        </div>

        <div id="room-header-placeholder"></div>
        
        <div id="room-tab-content">
             </div>
      </div>
    `;
  }

  async afterRender() {
    // Ambil ID dari URL hash: #/rooms/:id
    const url = window.location.hash;
    const id = url.split("/")[2]; // Simple parser, sesuaikan dgn router kamu

    this._presenter = new DetailRoomPresenter({ view: this, roomId: id });
    await this._presenter.init();
  }
}

export default DetailRoomPage;
