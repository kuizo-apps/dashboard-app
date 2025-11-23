import * as Api from "../../data/api.js";
import {
  createRoomHeaderTemplate,
  createReportSummaryTemplate,
  createQuestionAnalysisListTemplate,
  createStudentListTemplate,
  createLoadingTemplate,
  createEmptyStateTemplate,
} from "../../templates/templates.js";
import Swal from "sweetalert2";

class DetailRoomPresenter {
  constructor({ view, roomId }) {
    this._view = view;
    this._roomId = roomId;
    this._activeTab = "summary";
    this._roomData = null;
  }

  async init() {
    await this._fetchRoomHeader();
    this._renderTabContent();
    this._setupEventListeners();
  }

  // 1. Fetch Header Room
  async _fetchRoomHeader() {
    try {
      const response = await Api.getRoomDetail(this._roomId);
      this._roomData = response.data;

      const container = document.getElementById("room-header-placeholder");
      container.innerHTML = createRoomHeaderTemplate(this._roomData);

      this._attachHeaderListeners();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
      window.location.hash = "#/rooms";
    }
  }

  // 2. Render Tab Logic
  async _renderTabContent() {
    const container = document.getElementById("tab-content-area");
    container.innerHTML = createLoadingTemplate(); // Loading state

    try {
      if (this._activeTab === "summary") {
        const res = await Api.getReportOverview(this._roomId);
        container.innerHTML = createReportSummaryTemplate(res.data);
      } else if (this._activeTab === "questions") {
        const res = await Api.getReportQuestions(this._roomId);
        container.innerHTML = createQuestionAnalysisListTemplate(res.data);
      } else if (this._activeTab === "students") {
        const res = await Api.getReportStudents(this._roomId);
        container.innerHTML = createStudentListTemplate(res.data);
        this._attachStudentListeners();
      }
    } catch (error) {
      container.innerHTML = createEmptyStateTemplate(
        error.message || "Gagal memuat data."
      );
    }
  }

  // 3. Listeners
  _setupEventListeners() {
    // Tab Switching
    const tabs = document.querySelectorAll(".tab-link");
    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        // UI Update
        tabs.forEach((t) => t.classList.remove("active"));
        e.currentTarget.classList.add("active");

        // Logic Update
        this._activeTab = e.currentTarget.dataset.tab;
        this._renderTabContent();
      });
    });
  }

  _attachHeaderListeners() {
    // Copy Keypass
    const keypassBox = document.querySelector(".keypass-lg");
    if (keypassBox) {
      keypassBox.addEventListener("click", () => {
        navigator.clipboard.writeText(this._roomData.keypass);
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Kode tersalin!",
          showConfirmButton: false,
          timer: 1000,
        });
      });
    }

    // Change Status
    document
      .getElementById("btn-change-status")
      ?.addEventListener("click", async () => {
        const { value: status } = await Swal.fire({
          title: "Ubah Status Room",
          input: "select",
          inputOptions: {
            persiapan: "Persiapan (Siswa bisa join)",
            berlangsung: "Berlangsung (Ujian dimulai)",
            berakhir: "Berakhir (Selesai)",
          },
          inputPlaceholder: "Pilih status",
          showCancelButton: true,
          inputValue: this._roomData.status,
        });

        if (status) {
          try {
            await Api.updateRoomStatus(this._roomId, status);
            Swal.fire("Sukses", "Status room diperbarui", "success");
            this._fetchRoomHeader(); // Refresh header
          } catch (err) {
            Swal.fire("Gagal", err.message, "error");
          }
        }
      });
  }

  _attachStudentListeners() {
    // Kick Student
    document.querySelectorAll(".btn-kick-student").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const studentId = e.currentTarget.dataset.id;
        const confirm = await Swal.fire({
          title: "Keluarkan Siswa?",
          text: "Siswa ini akan dihapus dari room beserta jawabannya.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#d33",
          confirmButtonText: "Ya, Keluarkan",
        });

        if (confirm.isConfirmed) {
          try {
            await Api.kickStudent(this._roomId, studentId);
            Swal.fire("Terhapus", "Siswa berhasil dikeluarkan.", "success");
            this._renderTabContent(); // Refresh list
          } catch (err) {
            Swal.fire("Gagal", err.message, "error");
          }
        }
      });
    });

    // View Detail Student (Nanti dibuat halamannya)
    document.querySelectorAll(".btn-view-detail").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const studentId = e.currentTarget.dataset.id;
        // TODO: Redirect to student detail page
        Swal.fire("Info", "Fitur detail siswa akan segera hadir.", "info");
      });
    });
  }
}

export default DetailRoomPresenter;
