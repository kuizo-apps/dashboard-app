import RoomsPresenter from "./rooms-presenter.js";

class RoomsPage {
  render() {
    return `
      <div class="page-content">
        <div class="page-header mb-4">
          <h1>Ruang Ujian (Rooms)</h1>
          <p class="text-secondary">Kelola sesi ujian dan bagikan kode akses kepada siswa.</p>
        </div>

        <div id="rooms-toolbar-placeholder"></div>

        <div id="rooms-list-container" class="rooms-grid-wrapper">
           <div class="loader">Memuat data...</div>
        </div>
      </div>
    `;
  }

  async afterRender() {
    this._presenter = new RoomsPresenter({ view: this });
    await this._presenter.init();
  }
}

export default RoomsPage;
