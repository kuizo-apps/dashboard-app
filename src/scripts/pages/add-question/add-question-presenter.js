import Swal from "sweetalert2";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { createQuestionFormTemplate } from "../../templates/templates.js";
import * as Api from "../../data/api.js";

class AddQuestionPresenter {
  #container;
  #questionId;
  #quill;
  #isEditMode;

  constructor({ container, questionId }) {
    this.#container = container;
    this.#questionId = questionId;
    this.#isEditMode = !!questionId;

    this._init();
  }

  async _init() {
    this.#container.innerHTML = createQuestionFormTemplate();
    this._initQuill();
    this._setupEventListeners();
    await this._loadTopics();

    if (this.#isEditMode) {
      await this._populateQuestionData();
    }
  }

  _initQuill() {
    this.#quill = new Quill("#editor-container", {
      theme: "snow",
      placeholder: "Tuliskan soal di sini...",
      modules: {
        toolbar: [
          ["bold", "italic", "underline", "sub", "super"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["image", "clean"], // Menambahkan image button default quill jika perlu
        ],
      },
    });
  }

  // --- 1. Load Topics Standard ---
  async _loadTopics() {
    try {
      const subjectId = document.getElementById("subject_id").value;
      const classLevel = document.getElementById("class_level").value;
      const selectEl = document.getElementById("topic_id");

      // Reset Topik
      selectEl.innerHTML = '<option value="">-- Pilih Topik --</option>';

      // Reset CP juga karena topik berubah/reload
      document.getElementById("learning_objective_id").innerHTML =
        '<option value="">-- Pilih Topik Terlebih Dahulu --</option>';
      document.getElementById("learning_objective_id").disabled = true;

      const response = await Api.getTopics({
        subject_id: subjectId,
        class_level: classLevel,
      });

      const topics = response.data || [];
      topics.forEach((topic) => {
        const option = document.createElement("option");
        option.value = topic.id;
        option.textContent = topic.name;
        selectEl.appendChild(option);
      });
    } catch (error) {
      console.error("Gagal memuat topik:", error);
    }
  }

  // --- 2. Load CP (NEW FUNCTION) ---
  async _loadLearningObjectives(topicId) {
    const loSelect = document.getElementById("learning_objective_id");
    const toggleNewLO = document.getElementById("toggleNewLO");

    try {
      loSelect.innerHTML = '<option value="">Memuat data...</option>';
      loSelect.disabled = true;

      if (!topicId) {
        loSelect.innerHTML =
          '<option value="">-- Pilih Topik Terlebih Dahulu --</option>';
        return;
      }

      // Fetch API
      const response = await Api.getLearningObjectives(topicId);
      const cps = response.data || [];

      if (cps.length === 0) {
        loSelect.innerHTML = '<option value="">Data kosong</option>';
        // Jika kosong, force create new
        if (!toggleNewLO.checked) {
          toggleNewLO.checked = true;
          toggleNewLO.dispatchEvent(new Event("change"));
          // Optional: Beri tahu user
          // Swal.fire("Info", "Topik ini belum memiliki CP. Silakan buat baru.", "info");
        }
      } else {
        loSelect.innerHTML =
          '<option value="">-- Pilih Capaian Pembelajaran --</option>';
        cps.forEach((cp) => {
          const option = document.createElement("option");
          option.value = cp.id;
          option.textContent = cp.content; // Sesuaikan dengan kolom DB (content/text)
          loSelect.appendChild(option);
        });
        loSelect.disabled = false;

        // Matikan mode new jika ada data
        if (
          toggleNewLO.checked &&
          !document.getElementById("toggleNewTopic").checked
        ) {
          toggleNewLO.checked = false;
          toggleNewLO.dispatchEvent(new Event("change"));
        }
      }
    } catch (error) {
      console.error("Gagal load CP:", error);
      loSelect.innerHTML = '<option value="">Gagal memuat</option>';
    }
  }

  // --- 3. Populate Data Edit Mode (UPDATED) ---
  async _populateQuestionData() {
    try {
      const response = await Api.getQuestionById(this.#questionId);
      const data = response.data;

      document.getElementById("subject_id").value =
        data.topics?.subjects?.id || 1;
      document.getElementById("class_level").value =
        data.topics?.class_level || 11;
      document.getElementById("difficulty_level").value = data.difficulty_level;
      document.getElementById("cognitive_level").value = data.cognitive_level;

      // A. Load Topics dulu
      await this._loadTopics();
      document.getElementById("topic_id").value = data.topic_id;

      // B. Load CP berdasarkan Topik yang baru di-set
      if (data.topic_id) {
        await this._loadLearningObjectives(data.topic_id);
        // C. Set Value CP
        if (data.learning_objective_id) {
          document.getElementById("learning_objective_id").value =
            data.learning_objective_id;
        }
      }

      this.#quill.clipboard.dangerouslyPasteHTML(data.question_text);

      // Populate Options & Key
      document.getElementById("option_a").value = data.option_a;
      document.getElementById("option_b").value = data.option_b;
      document.getElementById("option_c").value = data.option_c;
      document.getElementById("option_d").value = data.option_d;
      document.getElementById("option_e").value = data.option_e;
      document.getElementById("correct_answer").value = data.correct_answer;

      // Populate Image
      if (data.image_url) {
        document.getElementById("image_url").value = data.image_url;
        document.getElementById("image_caption").value =
          data.image_caption || "";
        this._updateImagePreview(data.image_url);
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Gagal memuat data soal.", "error");
      window.location.hash = "#/questions";
    }
  }

  _setupEventListeners() {
    // ... (Image Logic tetap sama) ...
    const urlWrapper = document.getElementById("urlInputWrapper");
    const fileWrapper = document.getElementById("fileInputWrapper");
    const btns = document.querySelectorAll(".img-tab-btn");

    btns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        btns.forEach((b) => b.classList.remove("active"));
        e.target.classList.add("active");

        const mode = e.target.dataset.mode;
        if (mode === "url") {
          urlWrapper.style.display = "block";
          fileWrapper.style.display = "none";
          document.getElementById("image_file").value = "";
        } else {
          urlWrapper.style.display = "none";
          fileWrapper.style.display = "block";
          document.getElementById("image_url").value = "";
        }
      });
    });

    document.getElementById("image_url").addEventListener("input", (e) => {
      this._updateImagePreview(e.target.value);
    });

    document.getElementById("image_file").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (res) => this._updateImagePreview(res.target.result);
        reader.readAsDataURL(file);
      }
    });

    document.getElementById("removeImageBtn").addEventListener("click", () => {
      this._resetImage();
    });

    // --- LOGIC TOPIC & CP ---
    const toggleTopic = document.getElementById("toggleNewTopic");
    const selectTopicWrapper = document.getElementById("selectTopicWrapper");
    const newTopicWrapper = document.getElementById("newTopicWrapper");
    const topicSelect = document.getElementById("topic_id");
    const topicInput = document.getElementById("topic_name");

    const toggleLo = document.getElementById("toggleNewLO");
    const selectLoWrapper = document.getElementById("selectLOWrapper");
    const newLoWrapper = document.getElementById("newLOWrapper");
    const loSelect = document.getElementById("learning_objective_id");
    const loInput = document.getElementById("learning_objective_text");

    // 1. Toggle Topic Baru
    toggleTopic.addEventListener("change", (e) => {
      if (e.target.checked) {
        // Mode: Topik Baru
        selectTopicWrapper.style.display = "none";
        newTopicWrapper.style.display = "block";
        topicSelect.value = "";
        topicSelect.required = false;
        topicInput.required = true;

        // Force CP Baru (Topik baru pasti butuh CP baru)
        toggleLo.checked = true;
        toggleLo.dispatchEvent(new Event("change"));
        toggleLo.disabled = true; // User gaboleh uncheck
      } else {
        // Mode: Pilih Topik Existing
        selectTopicWrapper.style.display = "block";
        newTopicWrapper.style.display = "none";
        topicInput.value = "";
        topicInput.required = false;
        topicSelect.required = true;

        toggleLo.disabled = false; // Buka kunci toggle CP
      }
    });

    // 2. Toggle CP Baru
    toggleLo.addEventListener("change", (e) => {
      if (e.target.checked) {
        selectLoWrapper.style.display = "none";
        newLoWrapper.style.display = "block";
        loSelect.value = "";
        loSelect.required = false;
        // Jika Anda ingin teks CP wajib diisi saat mode new:
        // loInput.required = true;
      } else {
        selectLoWrapper.style.display = "block";
        newLoWrapper.style.display = "none";
        loInput.value = "";
        // loInput.required = false;
      }
    });

    // 3. Listener Perubahan Topik -> Load CP
    topicSelect.addEventListener("change", (e) => {
      const val = e.target.value;
      this._loadLearningObjectives(val);
    });

    // Listener Ganti Kelas -> Reload Topik
    document.getElementById("class_level").addEventListener("change", () => {
      if (!toggleTopic.checked) {
        this._loadTopics();
      }
    });

    document
      .getElementById("questionForm")
      .addEventListener("submit", (e) => this._handleSubmit(e));
  }

  _updateImagePreview(src) {
    const wrapper = document.getElementById("imagePreviewWrapper");
    const img = document.getElementById("imagePreview");
    if (src && src.trim() !== "") {
      img.src = src;
      wrapper.style.display = "block";
    } else {
      wrapper.style.display = "none";
    }
  }

  _resetImage() {
    document.getElementById("image_url").value = "";
    document.getElementById("image_file").value = "";
    document.getElementById("imagePreviewWrapper").style.display = "none";
  }

  async _handleSubmit(e) {
    e.preventDefault();
    const submitBtn = document.getElementById("submitBtn");
    const originalBtnText = submitBtn.innerHTML;

    try {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm"></span> Menyimpan...`;

      const content = this.#quill.root.innerHTML;

      if (this.#quill.getText().trim().length === 0) {
        throw new Error("Teks pertanyaan tidak boleh kosong.");
      }

      const form = e.target;
      const formData = new FormData(form);

      formData.set("question_text", content);

      // A. Handle Logic Topic (Clean up FormData)
      const isNewTopic = document.getElementById("toggleNewTopic").checked;
      if (isNewTopic) {
        formData.delete("topic_id");
        if (!formData.get("topic_name"))
          throw new Error("Nama topik baru harus diisi.");
      } else {
        formData.delete("topic_name");
        if (!formData.get("topic_id")) throw new Error("Silakan pilih topik.");
      }

      // B. Handle Logic CP (Clean up FormData)
      const isNewLo = document.getElementById("toggleNewLO").checked;
      if (isNewLo) {
        formData.delete("learning_objective_id");
        // Jika teks CP diisi, kirim. Jika kosong, backend mungkin handle default/error.
        // Sebaiknya validasi:
        if (!formData.get("learning_objective_text")) {
          // Opsional: throw new Error("Narasi CP baru harus diisi.");
          // Atau biarkan kosong jika boleh CP null.
        }
      } else {
        formData.delete("learning_objective_text");
        // Jika select CP kosong (misal topik gapunya CP), hapus ID biar null di DB
        if (!formData.get("learning_objective_id")) {
          formData.delete("learning_objective_id");
        }
      }

      // Logic Image
      const imgFile = document.getElementById("image_file").files[0];
      const imgUrl = document.getElementById("image_url").value;

      if (!imgFile) formData.delete("image_file");
      if (!imgUrl) formData.delete("image_url");

      // API CALL
      if (this.#isEditMode) {
        await Api.updateQuestion(this.#questionId, formData);
        Swal.fire("Berhasil", "Soal berhasil diperbarui.", "success");
      } else {
        await Api.createQuestion(formData);
        Swal.fire("Berhasil", "Soal baru berhasil ditambahkan.", "success");
      }

      window.location.hash = "#/questions";
    } catch (error) {
      console.error(error);
      Swal.fire("Gagal", error.message || "Terjadi kesalahan.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  }
}

export default AddQuestionPresenter;
