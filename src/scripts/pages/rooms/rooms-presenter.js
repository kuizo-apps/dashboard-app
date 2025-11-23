import * as Api from "../../data/api.js";
import {
  createRoomToolbarTemplate,
  createRoomCardTemplate,
  createLoadingTemplate,
  createEmptyStateTemplate,
  createAddRoomModalTemplate,
  createTopicChipsTemplate,
} from "../../templates/templates.js";
import Swal from "sweetalert2";

class RoomsPresenter {
  constructor({ view }) {
    this._view = view;
    this._rooms = [];
    this._searchQuery = "";

    this._createState = {
      subject_id: 1,
      class_level: 11,
      topic_ids: [],
    };
  }

  async init() {
    this._renderToolbar();
    await this._fetchAndRender();
    this._setupEventListeners();

    await this._initCreateModal();
  }

  async _initCreateModal() {
    // 1. Fetch Topik Awal (Kelas 11)
    const topics = await this._fetchTopicsForCreate(11);

    // 2. Render Modal ke Body
    const modalPlaceholder = document.createElement("div");
    modalPlaceholder.innerHTML = createAddRoomModalTemplate(topics, 11);
    document.body.appendChild(modalPlaceholder);

    this._setupCreateModalListeners();
  }

  async _fetchTopicsForCreate(classLevel) {
    try {
      const response = await Api.getTopics({
        subject_id: 1,
        class_level: classLevel,
      });
      return response.data || [];
    } catch (error) {
      return [];
    }
  }

  async _updateCreateTopicUI(classLevel) {
    const container = document.getElementById("create-topic-container");
    if (!container) return;

    container.innerHTML =
      '<span class="text-secondary text-sm">Memuat topik...</span>';
    const newTopics = await this._fetchTopicsForCreate(classLevel);
    container.innerHTML = createTopicChipsTemplate(newTopics);

    // Reset topic selection state
    this._createState.topic_ids = [];
  }

  _renderToolbar() {
    const container = document.getElementById("rooms-toolbar-placeholder");
    container.innerHTML = createRoomToolbarTemplate();
  }

  async _fetchAndRender() {
    const listContainer = document.getElementById("rooms-list-container");

    try {
      listContainer.innerHTML = createLoadingTemplate();

      // Ambil data dari API
      const response = await Api.getRooms();
      this._rooms = response.data || [];

      this._renderList();
    } catch (error) {
      listContainer.innerHTML = `<div class="empty-state"><p class="text-danger">Gagal memuat room: ${error.message}</p></div>`;
    }
  }

  _renderList() {
    const container = document.getElementById("rooms-list-container");
    let filtered = this._rooms;

    // Client-side Search
    if (this._searchQuery) {
      const lowerQ = this._searchQuery.toLowerCase();
      filtered = filtered.filter(
        (room) =>
          room.name.toLowerCase().includes(lowerQ) ||
          room.keypass.toLowerCase().includes(lowerQ)
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = createEmptyStateTemplate(
        "Tidak ada room ditemukan."
      );
      return;
    }

    // Grid Layout
    container.innerHTML = filtered
      .map((room) => createRoomCardTemplate(room))
      .join("");

    this._attachItemListeners();
  }

  _setupCreateModalListeners() {
    const modal = document.getElementById("create-room-modal");
    if (!modal) return;

    const closeModal = () => modal.classList.remove("show");

    // Tombol Close & Cancel
    modal
      .querySelector("#btn-close-create")
      .addEventListener("click", closeModal);
    modal
      .querySelector("#btn-cancel-create")
      .addEventListener("click", closeModal);

    // 1. Logic Pilih Kelas (Create Mode)
    const classContainer = document.getElementById("create-class-container");
    classContainer.addEventListener("click", async (e) => {
      if (e.target.classList.contains("chip-filter")) {
        const selectedClass = parseInt(e.target.dataset.value);
        if (selectedClass === this._createState.class_level) return;

        // UI Update
        classContainer
          .querySelectorAll(".chip-filter")
          .forEach((btn) => btn.classList.remove("active"));
        e.target.classList.add("active");

        // State Update & Fetch Topics
        this._createState.class_level = selectedClass;
        await this._updateCreateTopicUI(selectedClass);
      }
    });

    // 2. Logic Pilih Topik (Multi Select)
    const topicContainer = document.getElementById("create-topic-container");
    topicContainer.addEventListener("click", (e) => {
      // Gunakan closest agar area klik nyaman
      const btn = e.target.closest(".chip-filter");
      if (btn) {
        btn.classList.toggle("active");
        const id = parseInt(btn.dataset.id); // API butuh integer/number di array

        if (btn.classList.contains("active")) {
          this._createState.topic_ids.push(id);
        } else {
          this._createState.topic_ids = this._createState.topic_ids.filter(
            (tid) => tid !== id
          );
        }
      }
    });

    // 3. Tombol Submit Buat Room
    modal
      .querySelector("#btn-submit-create")
      .addEventListener("click", async (e) => {
        e.preventDefault();
        await this._handleCreateSubmit(modal);
      });
  }

  async _handleCreateSubmit(modal) {
    // Ambil Value dari Input
    const name = document.getElementById("input-room-name").value;
    const qCount = document.getElementById("input-question-count").value;
    const mechanism = document.getElementById("input-mechanism").value;

    let topicIds = this._createState.topic_ids;
    // Validasi Sederhana
    if (!name) {
      Swal.fire("Validasi", "Nama room harus diisi", "warning");
      return;
    }
    if (
      (mechanism === "rule_based" ||
        mechanism === "random" ||
        mechanism === "static") &&
      topicIds.length === 0
    ) {
      const result = await Swal.fire({
        title: "Semua Topik Dipilih?",
        text: `Anda tidak memilih topik spesifik. Sistem akan menggunakan SEMUA TOPIK dari Kelas ${this._createState.class_level} sebagai basis soal. Lanjutkan?`,
        icon: "info",
        showCancelButton: true,
        confirmButtonColor: "#0d6efd",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Ya, Lanjutkan",
        cancelButtonText: "Pilih Topik Dulu",
      });

      if (!result.isConfirmed) {
        return; // Batal submit, user mau pilih topik dulu
      }
    }

    // Payload JSON sesuai request
    const payload = {
      name: name,
      question_count: parseInt(qCount),
      assessment_mechanism: mechanism,
      subject_id: 1, // Default
      class_level: this._createState.class_level,
      topic_ids: this._createState.topic_ids,
    };

    try {
      // Tutup modal & Loading
      modal.classList.remove("show");
      Swal.fire({ title: "Memproses...", didOpen: () => Swal.showLoading() });

      await Api.createRoom(payload);

      Swal.fire("Berhasil", "Room berhasil dibuat!", "success");

      // Refresh List
      await this._fetchAndRender();

      // Reset Form (Optional)
      document.getElementById("createRoomForm").reset();
      this._createState.topic_ids = [];
      document
        .querySelectorAll("#create-topic-container .chip-filter")
        .forEach((b) => b.classList.remove("active"));
    } catch (error) {
      console.error(error);
      Swal.fire("Gagal", error.message, "error");
      modal.classList.add("show"); // Buka lagi jika gagal
    }
  }

  _setupEventListeners() {
    // Search Listener
    const searchInput = document.getElementById("search-room");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this._searchQuery = e.target.value;
        this._renderList();
      });
    }
    const createBtn = document.getElementById("btn-create-room-trigger");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        const modal = document.getElementById("create-room-modal");
        if (modal) {
          modal.classList.add("show");

          // Reset form state saat dibuka (Opsional, UX lebih baik)
          // document.getElementById("createRoomForm").reset();
        }
      });
    }
  }

  _attachItemListeners() {
    const container = document.getElementById("rooms-list-container");

    const keypassBoxes = container.querySelectorAll(".keypass-box");
    keypassBoxes.forEach((box) => {
      box.addEventListener("click", () => {
        const key = box.dataset.keypass;
        const icon = box.querySelector("i");
        const originalIconClass = "bi bi-copy ms-2 text-muted";

        navigator.clipboard.writeText(key).then(() => {
          icon.className = "bi bi-check-lg ms-2 text-success";
          icon.style.transition = "transform 0.2s";
          icon.style.transform = "scale(1.3)";
          setTimeout(() => {
            icon.className = originalIconClass;
            icon.style.transform = "scale(1)";
          }, 1500);
        });
      });
    });

    // 2. Delete Room Logic
    const deleteBtns = container.querySelectorAll(".btn-delete-room");
    deleteBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        this._handleDelete(id);
      });
    });
  }

  async _handleDelete(id) {
    const result = await Swal.fire({
      title: "Hapus Room?",
      text: "Semua data peserta dan nilai dalam room ini akan hilang.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Ya, Hapus",
    });

    if (result.isConfirmed) {
      try {
        await Api.deleteRoom(id);
        Swal.fire("Terhapus!", "Room berhasil dihapus.", "success");
        await this._fetchAndRender();
      } catch (error) {
        Swal.fire("Gagal", error.message, "error");
      }
    }
  }
}

export default RoomsPresenter;
