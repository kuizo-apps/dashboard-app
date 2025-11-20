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
          ["clean"],
        ],
      },
    });
  }

  async _loadTopics() {
    try {
      const subjectId = document.getElementById("subject_id").value;
      const classLevel = document.getElementById("class_level").value;
      const selectEl = document.getElementById("topic_id");

      selectEl.innerHTML = '<option value="">-- Pilih Topik --</option>';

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

      await this._loadTopics();
      document.getElementById("topic_id").value = data.topic_id;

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
      Swal.fire("Error", "Gagal memuat data soal.", "error");
      window.location.hash = "#/questions";
    }
  }

  _setupEventListeners() {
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
          // Reset file input
          document.getElementById("image_file").value = "";
        } else {
          urlWrapper.style.display = "none";
          fileWrapper.style.display = "block";
          // Reset url input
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

    const toggleTopic = document.getElementById("toggleNewTopic");
    const selectWrapper = document.getElementById("selectTopicWrapper");
    const newWrapper = document.getElementById("newTopicWrapper");
    const topicSelect = document.getElementById("topic_id");
    const topicInput = document.getElementById("topic_name");

    toggleTopic.addEventListener("change", (e) => {
      if (e.target.checked) {
        selectWrapper.style.display = "none";
        newWrapper.style.display = "block";
        topicSelect.value = ""; // Reset select
        topicSelect.required = false;
        topicInput.required = true;
      } else {
        selectWrapper.style.display = "block";
        newWrapper.style.display = "none";
        topicInput.value = ""; // Reset input
        topicInput.required = false;
        topicSelect.required = true;
      }
    });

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

      const isNewTopic = document.getElementById("toggleNewTopic").checked;
      if (isNewTopic) {
        formData.delete("topic_id"); // Hapus ID jika buat baru
        if (!formData.get("topic_name"))
          throw new Error("Nama topik baru harus diisi.");
      } else {
        formData.delete("topic_name"); // Hapus Name jika pilih yang ada
        if (!formData.get("topic_id")) throw new Error("Silakan pilih topik.");
      }

      const imgFile = document.getElementById("image_file").files[0];
      const imgUrl = document.getElementById("image_url").value;

      if (!imgFile) formData.delete("image_file");
      if (!imgUrl) formData.delete("image_url");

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
