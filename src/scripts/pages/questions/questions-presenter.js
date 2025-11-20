import * as Api from "../../data/api.js";
import {
  createLoadingTemplate,
  createQuestionStatsTemplate,
  createQuestionToolbarTemplate,
  createQuestionItemTemplate,
  createEmptyStateTemplate,
  createFilterModalTemplate,
  createTopicChipsTemplate,
  createAugmentLevelModalTemplate,
  createFullScreenLoader,
  createAugmentResultTemplate,
} from "../../templates/templates.js";
import Swal from "sweetalert2";

class QuestionsPresenter {
  constructor({ view }) {
    this._view = view;
    this._activeTab = "original";
    this._rawData = [];
    this._searchQuery = "";

    // State awal filter
    this._filterState = {
      subject_id: 1, // Default Biologi
      class_level: 11, // Default Kelas 11
      topic_ids: [],
    };
  }

  // Inisialisasi halaman
  async init() {
    this._renderToolbar();
    await this._fetchTopicsAndInitModal();
    await this._fetchAndRender();
    this._setupEventListeners();
  }

  // Render toolbar pencarian dan tombol
  _renderToolbar() {
    const container = document.getElementById("questions-toolbar-placeholder");
    container.innerHTML = createQuestionToolbarTemplate();
  }

  // Helper: Fetch topik berdasarkan level kelas
  async _fetchTopicsForModal(classLevel) {
    try {
      const response = await Api.getTopics({
        subject_id: this._filterState.subject_id,
        class_level: classLevel,
      });
      return response.data || [];
    } catch (error) {
      console.error("Gagal fetch topik:", error);
      return [];
    }
  }

  // Inisialisasi Modal Filter (hanya dipanggil sekali saat awal)
  async _fetchTopicsAndInitModal() {
    const topics = await this._fetchTopicsForModal(
      this._filterState.class_level
    );

    const existingModal = document.getElementById("filter-modal");
    if (!existingModal) {
      const modalPlaceholder = document.createElement("div");
      modalPlaceholder.innerHTML = createFilterModalTemplate(
        topics,
        this._filterState.class_level
      );
      document.body.appendChild(modalPlaceholder);

      this._setupFilterModalListeners();
    }
  }

  // Update tampilan chip topik secara dinamis tanpa reload modal
  async _updateTopicChipsUI(classLevel) {
    const topicContainer = document.getElementById("topic-filter-container");
    if (!topicContainer) return;

    topicContainer.innerHTML =
      '<span class="text-secondary text-sm">Memuat topik...</span>';

    const newTopics = await this._fetchTopicsForModal(classLevel);
    topicContainer.innerHTML = createTopicChipsTemplate(newTopics);
  }

  // Fetch data soal utama dari server
  async _fetchAndRender() {
    const listContainer = document.getElementById("questions-list-container");
    const statsContainer = document.getElementById(
      "questions-stats-placeholder"
    );

    try {
      listContainer.innerHTML = createLoadingTemplate();

      // Siapkan parameter query
      const params = { limit: 100 };

      if (this._filterState.class_level) {
        params.class_level = this._filterState.class_level;
      }

      if (this._filterState.topic_ids.length > 0) {
        params.topic_id = this._filterState.topic_ids[0];
      }

      const response = await Api.getQuestions(params);
      const { summary, data } = response.data;

      statsContainer.innerHTML = createQuestionStatsTemplate(summary);
      this._rawData = data;

      this._filterAndRenderList();
    } catch (error) {
      listContainer.innerHTML = `<div class="empty-state"><p class="text-danger">Gagal memuat data: ${error.message}</p></div>`;
    }
  }

  // Filter data di sisi client (Tab & Search) dan render list
  _filterAndRenderList() {
    const container = document.getElementById("questions-list-container");

    let filtered = this._rawData.filter((item) => {
      const version = item.meta?.version || "original";
      return version === this._activeTab;
    });

    if (this._searchQuery) {
      const lowerQ = this._searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          (item.content?.text || "").toLowerCase().includes(lowerQ) ||
          (item.meta?.topic || "").toLowerCase().includes(lowerQ)
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = createEmptyStateTemplate(
        "Tidak ada data yang cocok."
      );
      return;
    }

    container.innerHTML = filtered
      .map((item) => createQuestionItemTemplate(item))
      .join("");
  }

  // Event Listeners Utama (Toolbar, Tab, Search, List Actions)
  _setupEventListeners() {
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this._searchQuery = e.target.value;
        this._filterAndRenderList();
      });
    }

    document.querySelectorAll(".tab-btn").forEach((tab) => {
      tab.addEventListener("click", (e) => {
        document
          .querySelectorAll(".tab-btn")
          .forEach((t) => t.classList.remove("active"));
        e.currentTarget.classList.add("active");

        this._activeTab = e.currentTarget.dataset.tab;
        this._filterAndRenderList();
      });
    });

    const filterBtn = document.getElementById("btn-open-filter");
    if (filterBtn) {
      filterBtn.addEventListener("click", () => {
        const modal = document.getElementById("filter-modal");
        if (modal) modal.classList.add("show");
      });
    }

    // --- LISTENER UNTUK TOMBOL DI DALAM LIST (Delegation) ---
    const listContainer = document.getElementById("questions-list-container");

    listContainer.addEventListener("click", (e) => {
      // 1. Handle Augmentasi (Tombol Bintang)
      const augmentBtn = e.target.closest(".btn-augment");
      if (augmentBtn) {
        e.preventDefault(); // Mencegah navigasi default href="#"
        const questionId = augmentBtn.getAttribute("href").split("/").pop(); // Ambil ID dari URL href
        this._handleAugmentClick(questionId);
      }

      // 2. Handle Delete (Tombol Sampah)
      const deleteBtn = e.target.closest(".btn-delete");
      if (deleteBtn) {
        const questionId = deleteBtn.dataset.id;
        this._handleDelete(questionId);
      }

      // 3. Handle Edit (Tombol Pensil - Navigasi Hash)
      // Tidak perlu JS khusus karena href="#/questions/edit/:id"
      // sudah otomatis ditangani oleh Router App.
    });
  }

  // Event Listeners khusus Modal Filter
  _setupFilterModalListeners() {
    const modal = document.getElementById("filter-modal");
    if (!modal) return;

    // Tutup Modal
    const closeModal = () => modal.classList.remove("show");
    modal
      .querySelector("#btn-close-filter")
      .addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    // Logika Klik Chip Kelas (Dinamis)
    const classContainer = document.getElementById("class-filter-container");
    if (classContainer) {
      classContainer.addEventListener("click", async (e) => {
        if (e.target.classList.contains("chip-filter")) {
          const selectedClass = parseInt(e.target.dataset.value);

          if (selectedClass === this._filterState.class_level) return;

          // Update UI Kelas
          classContainer
            .querySelectorAll(".chip-filter")
            .forEach((btn) => btn.classList.remove("active"));
          e.target.classList.add("active");

          // Update State
          this._filterState.class_level = selectedClass;
          this._filterState.topic_ids = []; // Reset topik saat kelas berubah

          // Fetch topik baru sesuai kelas
          await this._updateTopicChipsUI(selectedClass);
        }
      });
    }

    // Logika Klik Chip Topik (Single Select)
    const topicContainer = document.getElementById("topic-filter-container");
    if (topicContainer) {
      topicContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip-filter");

        if (btn && btn.dataset.type === "topic") {
          topicContainer.querySelectorAll(".chip-filter").forEach((chip) => {
            if (chip !== btn) {
              chip.classList.remove("active");
            }
          });

          btn.classList.toggle("active");

          const id = String(btn.dataset.id);

          if (btn.classList.contains("active")) {
            this._filterState.topic_ids = [id]; // Isi array dengan 1 ID saja
          } else {
            this._filterState.topic_ids = []; // Kosongkan jika di-uncheck
          }
        }
      });
    }

    // Tombol Reset Filter
    modal
      .querySelector("#btn-reset-filter")
      .addEventListener("click", async () => {
        this._filterState = {
          subject_id: 1,
          class_level: 11,
          topic_ids: [],
        };

        // Reset UI Kelas ke 11
        classContainer.querySelectorAll(".chip-filter").forEach((btn) => {
          btn.classList.remove("active");
          if (btn.dataset.value == "11") btn.classList.add("active");
        });

        await this._updateTopicChipsUI(11);
      });

    // Tombol Terapkan Filter
    modal
      .querySelector("#btn-apply-filter")
      .addEventListener("click", async () => {
        closeModal();
        await this._fetchAndRender();
      });
  }

  // Eksekusi Hapus
  async _handleDelete(id) {
    const result = await Swal.fire({
      title: "Hapus Soal?",
      text: "Data yang dihapus tidak bisa dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Ya, Hapus",
    });

    if (result.isConfirmed) {
      try {
        await Api.deleteQuestion(id);
        Swal.fire("Terhapus!", "Soal berhasil dihapus.", "success");
        await this._fetchAndRender();
      } catch (error) {
        Swal.fire("Error", error.message, "error");
      }
    }
  }

  // === LOGIC AUGMENTASI (INTEGRATED) ===

  _handleAugmentClick(questionId) {
    const modalHtml = createAugmentLevelModalTemplate();
    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const modal = document.getElementById("augment-level-modal");
    const closeBtn = document.getElementById("close-augment-modal");

    const removeModal = () => modal.remove();
    closeBtn.addEventListener("click", removeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) removeModal();
    });

    modal.querySelectorAll(".btn-level").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetLevel = btn.dataset.level;
        removeModal();
        await this._executeAugment(questionId, targetLevel);
      });
    });
  }

  async _executeAugment(questionId, targetLevel) {
    const loaderHtml = createFullScreenLoader();
    document.body.insertAdjacentHTML("beforeend", loaderHtml);
    const loader = document.getElementById("ai-loading-overlay");

    try {
      const response = await Api.augmentQuestion(questionId, targetLevel);
      loader.remove();
      this._showAugmentResult(response.data);
    } catch (error) {
      loader.remove();
      Swal.fire({
        icon: "error",
        title: "Gagal Mengaugmentasi",
        text: error.message,
      });
    }
  }

  _showAugmentResult(data) {
    const modalHtml = createAugmentResultTemplate(data);
    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const modal = document.getElementById("augment-result-modal");
    const btnSave = document.getElementById("btn-save-augment");
    const btnDiscard = document.getElementById("btn-discard-augment");

    // Logic Simpan
    btnSave.addEventListener("click", async () => {
      modal.remove();
      Swal.fire({
        icon: "success",
        title: "Tersimpan",
        text: "Soal augmentasi berhasil ditambahkan.",
        timer: 1500,
        showConfirmButton: false,
      });

      // Pindah tab ke Augmentasi dan refresh
      this._activeTab = "augmentasi";
      document
        .querySelectorAll(".tab-btn")
        .forEach((t) => t.classList.remove("active"));
      document
        .querySelector('[data-tab="augmentasi"]')
        ?.classList.add("active");

      await this._fetchAndRender();
    });

    // Logic Batalkan (Hapus Augmentasi yg baru dibuat)
    btnDiscard.addEventListener("click", async () => {
      const newQuestionId = btnDiscard.dataset.id;
      try {
        await Api.deleteQuestion(newQuestionId);
        modal.remove();
        Swal.fire("Dibatalkan", "Soal hasil augmentasi dihapus.", "info");
      } catch (error) {
        console.error(error);
        modal.remove();
      }
    });
  }
}

export default QuestionsPresenter;
