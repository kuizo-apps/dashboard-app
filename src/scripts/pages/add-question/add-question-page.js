import AddQuestionPresenter from "./add-question-presenter.js";

class AddQuestionPage {
  async render() {
    return `
      <div class="page-content">
        <div class="page-header mb-4">
          <h1 id="pageTitle">Buat Soal Baru</h1>
          <p class="text-secondary">Lengkapi form di bawah untuk menambahkan soal ke bank soal.</p>
        </div>

        <div id="add-question-container" class="content-card">
          <div class="loader">Memuat Form...</div>
        </div>
      </div>
    `;
  }

  async afterRender() {
    const url = window.location.hash;
    // Deteksi ID jika URL formatnya #/questions/edit/:id
    const idMatch = url.match(/\/questions\/edit\/(\d+)/);
    const questionId = idMatch ? idMatch[1] : null;

    if (questionId) {
      document.getElementById("pageTitle").innerText = "Edit Soal";
    }

    const container = document.getElementById("add-question-container");

    // Inisialisasi Presenter
    this._presenter = new AddQuestionPresenter({
      container,
      questionId,
    });
  }
}

export default AddQuestionPage;
