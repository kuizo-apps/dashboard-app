import { showFormattedDate } from "../utils";

// Template untuk Halaman Login
export const createLoginPageTemplate = () => `
  <div class="login-page-container">
    <div class="login-form-wrapper">
      <div class="login-header">
        <h2>Selamat Datang</h2>
        <p>
          Silakan masuk untuk memulai sesi asesmen.
        </p>

      </div>
      <form id="loginForm" class="login-form">
        <div class="form-group">
          <label for="email">Alamat Email</label>
          <div class="input-wrapper">
            <input type="email" id="email" name="email" placeholder="contoh@email.com" required/>
          </div>
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <div class="input-wrapper password-wrapper">
            <input 
              type="password" 
              id="password" 
              name="password" 
              placeholder="Masukkan password Anda" 
              required
            />
            <button type="button" id="togglePassword" class="toggle-password-btn">
              <i class="bi bi-eye"></i>
            </button>
          </div>
        </div>
        <div id="submit-container">
          <button type="submit" class="submit-btn">
            <span class="btn-text">Masuk</span>
          </button>
        </div>
      </form>
      
    </div>
  </div>
`;

export const createNotFoundPageTemplate = () => `
  <div class="not-found-container">
    <dotlottie-wc 
      src="/animations/not-found.lottie" 
      style="width: 350px; height: 350px;" 
      autoplay 
      loop>
    </dotlottie-wc>

    <p>Oops! Halaman yang Anda cari tidak ditemukan.</p>
    <a href="#/home" class="btn-back">Kembali ke Beranda</a>
  </div>
`;

// --- Template Dashboard Utama ---
export const createDashboardTemplate = (content) => `
  <div class="dashboard-container">
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="logo-area">
          <img src="/images/favicon.svg" alt="Kuizo Logo" class="sidebar-logo" />
          <span>Kuizo App</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <ul class="nav-list">
          <li>
            <a href="#/home" class="nav-link active" id="nav-overview">
              <i class="bi bi-grid"></i>
              <span>Overview</span>
            </a>
          </li>
          <li class="nav-section-label">Manajemen Ujian</li>
          <li>
            <a href="#/rooms" class="nav-link" id="nav-rooms">
              <i class="bi bi-easel2"></i>
              <span>Ruang Ujian</span>
            </a>
          </li>
          <li>
            <a href="#/questions" class="nav-link" id="nav-questions">
              <i class="bi bi-file-earmark-text"></i>
              <span>Bank Soal</span>
            </a>
          </li>
          
          <li class="nav-spacer"></li>
          
          <li>
            <button id="logoutButtonSidebar" class="nav-link logout-link">
              <i class="bi bi-box-arrow-right"></i>
              <span>Keluar</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>

    <main class="main-content" id="mainContent">
      <header class="top-bar">
        <button id="mobileMenuBtn" class="mobile-menu-btn">
          <i class="bi bi-list"></i>
        </button>
        <div class="user-profile">
          <span class="user-name" id="headerUserName">Guru</span>
          <div class="avatar-placeholder">
            <i class="bi bi-person-fill"></i>
          </div>
        </div>
      </header>

      <div class="content-wrapper">
        ${content}
      </div>
    </main>
  </div>
`;

// --- Template Konten Overview  ---
export const createHomeOverviewTemplate = (teacherName) => `
  <div class="overview-section">
    <div class="welcome-banner">
      <div class="welcome-text">
        <h1>Selamat Datang Kembali, <span class="highlight-name">${teacherName}</span>!</h1>
        <p>Siap untuk mengelola ujian dan memantau perkembangan siswa hari ini?</p>
      </div>
      <div class="welcome-decoration">
        <i class="bi bi-laptop" style="font-size: 4rem; color: var(--primary-color); opacity: 0.2;"></i>
      </div>
    </div>

    <div class="empty-state-dashboard">
      <i class="bi bi-clipboard-data"></i>
      <p>Pilih menu di samping untuk mulai mengelola Bank Soal atau Ruang Ujian.</p>
    </div>
  </div>
`;

export const createQuestionStatsTemplate = (summary) => `
  <div class="stats-grid">
    <div class="stat-card-alt">
      <div class="stat-icon blue"><i class="bi bi-journal-text"></i></div>
      <div class="stat-content">
        <h4>Total Soal Dibuat</h4>
        <p class="stat-value">${summary.total_questions || 0}</p>
      </div>
    </div>
    <div class="stat-card-alt">
      <div class="stat-icon purple"><i class="bi bi-stars"></i></div>
      <div class="stat-content">
        <h4>Total Soal Augmentasi</h4>
        <p class="stat-value">${summary.total_augmented || 0}</p>
      </div>
    </div>
    <div class="stat-card-alt">
      <div class="stat-icon green"><i class="bi bi-graph-up-arrow"></i></div>
      <div class="stat-content">
        <h4>Keberhasilan Menjawab</h4>
        <p class="stat-value">${summary.global_success_ratio || 0}</p>
      </div>
    </div>
  </div>
`;

export const createQuestionToolbarTemplate = () => `
  <div class="question-toolbar-container">
    <div class="toolbar-top">
      <div class="search-wrapper">
        <i class="bi bi-search"></i>
        <input type="text" id="search-input" placeholder="Cari soal..." />
      </div>
      
      <div class="action-group-right">
        <button id="btn-open-filter" class="btn-filter-trigger">
            <i class="bi bi-funnel"></i> Filter
        </button>

        <div class="divider-vertical"></div>

        <a href="#/questions/create" class="btn-primary">
          <i class="bi bi-plus-lg"></i> Buat Soal
        </a>
      </div>
    </div>

    <div class="tabs-container">
      <button class="tab-btn active" data-tab="original">
        <i class="bi bi-pencil-square"></i> Soal Original
      </button>
      <button class="tab-btn" data-tab="augmentasi">
        <i class="bi bi-magic"></i> Hasil Augmentasi
      </button>
    </div>
  </div>
`;

export const createTopicChipsTemplate = (topics = []) => {
  if (!topics || topics.length === 0) {
    return '<p class="text-secondary text-sm" style="padding: 5px;">Tidak ada topik ditemukan untuk filter ini.</p>';
  }

  return topics
    .map(
      (topic) => `
      <button class="chip-filter" data-id="${topic.id}" data-type="topic">
        ${topic.name}
      </button>
  `
    )
    .join("");
};

export const createFilterModalTemplate = (topics = [], defaultClass = 11) => `
<div class="filter-modal-overlay" id="filter-modal">
  <div class="filter-modal-content">
    <div class="filter-header">
      <h3>Filter & Sortir</h3>
      <button id="btn-close-filter" class="btn-close-modal"><i class="bi bi-x-lg"></i></button>
    </div>
    
    <div class="filter-body">
      
      <div class="filter-section">
        <label>Mata Pelajaran</label>
        <div class="filter-chips-container">
          <button class="chip-filter active" data-value="1" data-type="subject" style="cursor: not-allowed; opacity: 0.9;">
              Biologi
          </button>
        </div>
      </div>

      <div class="filter-section">
        <label>Tingkat Kelas</label>
        <div class="filter-chips-container" id="class-filter-container">
          <button class="chip-filter ${
            defaultClass == 10 ? "active" : ""
          }" data-value="10" data-type="class">Kelas 10</button>
          <button class="chip-filter ${
            defaultClass == 11 ? "active" : ""
          }" data-value="11" data-type="class">Kelas 11</button>
          <button class="chip-filter ${
            defaultClass == 12 ? "active" : ""
          }" data-value="12" data-type="class">Kelas 12</button>
        </div>
      </div>

      <div class="filter-section">
        <label>Topik Bahasan</label>
        <div class="filter-chips-container" id="topic-filter-container">
           ${createTopicChipsTemplate(topics)}
        </div>
      </div>
    </div>

    <div class="filter-footer">
      <button id="btn-reset-filter" class="btn-reset">Reset</button>
      <button id="btn-apply-filter" class="btn-apply">Terapkan Filter</button>
    </div>
  </div>
</div>
`;

export const createQuestionItemTemplate = (item) => {
  // Struktur data baru: item.meta, item.content, item.stats
  const { id, meta, content, stats } = item;
  const isAugmented = meta.version === "augmentasi";
  const isValid = content.status === "valid";

  // Status Style
  let statusClass = "text-warning";
  let statusIcon = "bi-exclamation-circle";
  let statusLabel = content.status.toUpperCase();

  if (isValid) {
    statusClass = "text-success";
    statusIcon = "bi-check-circle-fill";
  } else if (content.status === "belum valid") {
    statusClass = "text-danger"; // Merah
    statusLabel = "BELUM TERVALIDASI";
  }

  // Kognitif Color Mapping
  const cogColor = {
    C1: "secondary",
    C2: "primary",
    C3: "info",
    C4: "warning",
    C5: "orange",
    C6: "danger",
  };

  const imageHtml = content.image_url
    ? `
      <div class="q-image-container mb-3">
        
        <div class="q-image-wrapper">
          <img 
            src="${content.image_url}" 
            alt="Gambar Soal" 
            class="q-image-content"
            loading="lazy"
            onerror="this.onerror=null; this.src='https://placehold.co/600x400?text=Gambar+Rusak';"
          >
        </div>
      </div>
      `
    : "";

  // Render Options dengan Statistik
  const renderOptions = () => {
    const labels = ["A", "B", "C", "D", "E"];
    const total = stats.total_attempts || 1;
    return labels
      .map((opt) => {
        const optKey = opt; // A, B...
        const optText = content.options[optKey];
        const isCorrect = content.correct_answer === optKey;
        const studentCount = stats.distribution[optKey] || 0;

        return `
            <div class="option-item ${isCorrect ? "correct" : ""}">
                <div class="opt-header">
                    <span class="opt-label">${opt}.</span>
                    <span class="opt-text">${optText}</span>
                    ${
                      isCorrect
                        ? '<i class="bi bi-check-circle-fill text-success check-icon"></i>'
                        : ""
                    }
                </div>
                
                <div class="opt-footer">
                    <i class="bi bi-people-fill"></i>
                    <span>${studentCount}</span>
                </div>
            </div>
        `;
      })
      .join("");
  };

  return `
  <div class="question-card blue-border"> 
    
    <div class="q-card-header">
      <div class="q-meta-left">
        <span class="badge badge-${cogColor[content.cognitive] || "primary"}">
          ${content.cognitive}
        </span>
        <span class="badge badge-outline">Level ${content.difficulty}</span>
        
        <div class="meta-tags">
            <span class="meta-tag"><i class="bi bi-journal"></i> ${
              meta.subject
            }</span>
            <span class="meta-tag"><i class="bi bi-mortarboard"></i> Kelas ${
              meta.class_level
            }</span>
            <span class="meta-tag topic"><i class="bi bi-hash"></i> ${
              meta.topic || "-"
            }</span>
        </div>
      </div>
      
      <div class="q-meta-right">
        <span class="date-info">
          ${showFormattedDate(meta.created_at)}
        </span>
      </div>
    </div>

    <div class="q-card-body">
      <div class="q-text-section">
        ${imageHtml}
        <p class="q-text">${content.text}</p>
        
        <div class="q-options-grid">
            ${renderOptions()}
        </div>
      </div>

      <div class="q-stats-sidebar">
        <div class="mini-stat">
          <span class="label">Dijawab</span>
          <span class="value">${stats.total_attempts}</span>
        </div>
        <div class="mini-stat">
          <span class="label">Benar</span>
          <span class="value ">${stats.total_correct}</span>
        </div>
        <div class="mini-stat">
          <span class="label">Rasio</span>
          <span class="value">${stats.success_ratio}</span>
        </div>
      </div>
    </div>

    <div class="q-card-footer">
      <div class="footer-content">
        <div class="verification-status ${statusClass}">
          <i class="bi ${statusIcon}"></i>
          <span>${statusLabel}</span>
        </div>
        
        <div class="action-buttons">
          <a href="#/questions/augment/${id}" class="btn-action btn-augment" title="Augmentasi AI">
            <i class="bi bi-stars"></i> <span class="d-none d-md-inline">Augmentasi</span>
          </a>
          <a href="#/questions/edit/${id}" class="btn-action btn-edit" title="Edit Soal">
            <i class="bi bi-pencil-square"></i>
          </a>
          <button class="btn-action btn-delete" data-id="${id}" title="Hapus Soal">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
`;
};

export const createEmptyStateTemplate = (message = "Belum ada soal.") => `
  <div class="empty-state">
    <dotlottie-wc 
      src="/animations/not-found.lottie" 
      style="width: 180px; height: 180px;"
      autoplay 
      loop>
    </dotlottie-wc>
    <p>${message}</p>
  </div>
`;

export const createLoadingTemplate = () => `
  <div class="empty-state">
    <dotlottie-wc 
      src="/animations/not-found.lottie" 
      style="width: 180px; height: 180px;" 
      autoplay 
      loop>
    </dotlottie-wc>
    <p class="text-secondary">Sedang memuat data...</p>
  </div>
`;

export const createAugmentLevelModalTemplate = () => `
<div class="modal-overlay" id="augment-level-modal">
  <div class="modal-content-sm">
    <div class="modal-header">
      <h3><i class="bi bi-stars text-primary"></i> Augmentasi AI</h3>
      <button class="btn-close-modal" id="close-augment-modal"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="modal-body text-center">
      <p class="mb-3 text-secondary">Pilih tingkat kognitif target untuk variasi soal baru:</p>
      <div class="level-grid">
        <button class="btn-level" data-level="C1">C1 <br><small>Mengingat</small></button>
        <button class="btn-level" data-level="C2">C2 <br><small>Memahami</small></button>
        <button class="btn-level" data-level="C3">C3 <br><small>Menerapkan</small></button>
        <button class="btn-level" data-level="C4">C4 <br><small>Menganalisis</small></button>
        <button class="btn-level" data-level="C5">C5 <br><small>Mengevaluasi</small></button>
        <button class="btn-level" data-level="C6">C6 <br><small>Mencipta</small></button>
      </div>
    </div>
  </div>
</div>
`;

export const createFullScreenLoader = () => `
<div class="fullscreen-loader" id="ai-loading-overlay">
  <div class="loader-content">
    <dotlottie-wc 
      src="/animations/ai-generated.lottie"  
      style="width: 300px; height: 300px;" 
      autoplay 
      loop>
    </dotlottie-wc>
    <h2 class="text-white mt-3">Sedang Mengaugmentasi...</h2>
    <p class="text-white-50">AI sedang menganalisis dan membuat variasi soal baru.</p>
  </div>
</div>
`;

export const createAugmentResultTemplate = (data) => {
  const result = data.result;

  const imageHtml = result.image_url
    ? `
      <div class="q-image-container mb-3">
        <div class="q-image-wrapper">
          <img 
            src="${result.image_url}" 
            alt="Gambar Soal" 
            class="q-image-content"
            loading="lazy"
            onerror="this.onerror=null; this.src='https://placehold.co/600x400?text=Gambar+Rusak';"
          >
        </div>
        ${
          result.image_caption
            ? `<div class="q-image-caption">${result.image_caption}</div>`
            : ""
        }
      </div>
      `
    : "";

  return `
<div class="modal-overlay" id="augment-result-modal">
  <div class="modal-content-lg">
    <div class="modal-header bg-light">
      <div>
        <h3 class="text-primary"><i class="bi bi-check-circle-fill"></i> Augmentasi Berhasil!</h3>
        <p class="text-sm text-secondary m-0">Soal baru telah dibuat dengan level <strong>${
          result.cognitive_level
        }</strong></p>
      </div>
    </div>
    
    <div class="modal-body scrollable-body">
      <div class="result-card">
        <span class="badge badge-primary mb-2">${result.cognitive_level}</span>
        ${imageHtml}
        <p class="q-text font-bold">${result.question_text}</p>
        
        <div class="options-preview">
           <div class="opt-row ${
             result.correct_answer === "A" ? "correct" : ""
           }"><strong>A.</strong> ${result.option_a}</div>
           <div class="opt-row ${
             result.correct_answer === "B" ? "correct" : ""
           }"><strong>B.</strong> ${result.option_b}</div>
           <div class="opt-row ${
             result.correct_answer === "C" ? "correct" : ""
           }"><strong>C.</strong> ${result.option_c}</div>
           <div class="opt-row ${
             result.correct_answer === "D" ? "correct" : ""
           }"><strong>D.</strong> ${result.option_d}</div>
           <div class="opt-row ${
             result.correct_answer === "E" ? "correct" : ""
           }"><strong>E.</strong> ${result.option_e}</div>
        </div>
      </div>

      <div class="ai-notes mt-4">
        <h5><i class="bi bi-lightbulb"></i> Analisis & Penjelasan AI</h5>
        <div class="notes-content">
          ${
            result.notes
              ? result.notes.replace(/\n/g, "<br>")
              : "Tidak ada catatan."
          }
        </div>
      </div>
    </div>

    <div class="modal-footer flex-between">
      <button id="btn-discard-augment" class="btn-danger-outline" data-id="${
        result.id
      }">
        <i class="bi bi-trash"></i> Hapus & Batalkan
      </button>
      <button id="btn-save-augment" class="btn-primary">
        <i class="bi bi-save"></i> Simpan & Selesai
      </button>
    </div>
  </div>
</div>
`;
};

export const createQuestionFormTemplate = () => `
<form id="questionForm" class="question-form">
  
  <div class="form-section">
    <h3 class="section-title"><i class="bi bi-sliders"></i> Metadata Soal</h3>
    
    <div class="row-grid">
      <div class="form-group">
        <label>Mata Pelajaran</label>
        <select name="subject_id" id="subject_id" class="form-control" required>
          <option value="1" selected>Biologi</option>
          </select>
      </div>

      <div class="form-group">
        <label>Tingkat Kelas</label>
        <select name="class_level" id="class_level" class="form-control" required>
          <option value="10">Kelas 10</option>
          <option value="11" selected>Kelas 11</option>
          <option value="12">Kelas 12</option>
        </select>
      </div>
    </div>

    <div class="row-grid">
      <div class="form-group">
        <label>Tingkat Kesulitan</label>
        <select name="difficulty_level" id="difficulty_level" class="form-control">
          <option value="1">Level 1 (Mudah)</option>
          <option value="2" selected>Level 2 (Sedang)</option>
          <option value="3">Level 3 (Sukar)</option>
        </select>
      </div>

      <div class="form-group">
        <label>Level Kognitif</label>
        <select name="cognitive_level" id="cognitive_level" class="form-control" required>
          <option value="C1" selected>C1 - Mengingat</option>
          <option value="C2">C2 - Memahami</option>
          <option value="C3">C3 - Menerapkan</option>
          <option value="C4">C4 - Menganalisis</option>
          <option value="C5">C5 - Mengevaluasi</option>
          <option value="C6">C6 - Mencipta</option>
        </select>
      </div>
    </div>

    <div class="form-group topic-group">
      <div class="flex-between">
        <label>Topik Bahasan</label>
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" id="toggleNewTopic">
          <label class="form-check-label text-sm" for="toggleNewTopic">Buat Topik Baru</label>
        </div>
      </div>

      <div id="selectTopicWrapper">
        <select name="topic_id" id="topic_id" class="form-control" required>
          <option value="">-- Pilih Topik --</option>
        </select>
      </div>

      <div id="newTopicWrapper" style="display: none;">
        <input type="text" name="topic_name" id="topic_name" class="form-control" placeholder="Masukkan nama topik baru...">
      </div>
    </div>

    <div class="form-group lo-group mt-3" id="lo-section-container">
      <div class="flex-between">
        <label>Capaian Pembelajaran (CP)</label>
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" id="toggleNewLO">
          <label class="form-check-label text-sm" for="toggleNewLO">Buat CP Baru</label>
        </div>
      </div>

      <div id="selectLOWrapper">
        <select name="learning_objective_id" id="learning_objective_id" class="form-control" disabled>
          <option value="">-- Pilih Topik Terlebih Dahulu --</option>
        </select>
        <small class="text-secondary text-xs">*Pilih topik untuk memuat daftar CP</small>
      </div>

      <div id="newLOWrapper" style="display: none;">
        <textarea name="learning_objective_text" id="learning_objective_text" class="form-control" rows="2" placeholder="Tuliskan narasi Capaian Pembelajaran baru..."></textarea>
      </div>
    </div>

  </div>

  <div class="form-section">
    <h3 class="section-title"><i class="bi bi-file-earmark-text"></i> Konten Soal</h3>
    <div class="form-group">
      <label>Gambar Soal (Opsional)</label>
      
      <div class="image-tabs">
        <button type="button" class="img-tab-btn active" data-mode="url">Gunakan URL</button>
        <button type="button" class="img-tab-btn" data-mode="file">Upload File</button>
      </div>

      <div class="image-input-container">
        <div id="urlInputWrapper">
          <input type="url" name="image_url" id="image_url" class="form-control" placeholder="https://example.com/gambar.jpg">
        </div>

        <div id="fileInputWrapper" style="display: none;">
          <input type="file" name="image_file" id="image_file" class="form-control" accept="image/*">
        </div>
      </div>
      
      <input type="text" name="image_caption" id="image_caption" class="form-control mt-2" placeholder="Keterangan gambar (Caption)...">

      <div id="imagePreviewWrapper" class="image-preview-box" style="display: none;">
        <img id="imagePreview" src="#" alt="Preview">
        <button type="button" id="removeImageBtn" class="btn-remove-img"><i class="bi bi-x"></i></button>
      </div>
    </div>

    <div class="form-group">
      <label>Teks Pertanyaan</label>
      <div id="editor-container" style="height: 200px;"></div>
      <input type="hidden" name="question_text" id="question_text">
    </div>
  </div>

  <div class="form-section">
    <h3 class="section-title"><i class="bi bi-list-check"></i> Pilihan Jawaban</h3>
    
    <div class="options-grid">
      <div class="option-input-group">
        <span class="opt-badge">A</span>
        <input type="text" name="option_a" id="option_a" class="form-control" placeholder="Pilihan A" required>
      </div>
      <div class="option-input-group">
        <span class="opt-badge">B</span>
        <input type="text" name="option_b" id="option_b" class="form-control" placeholder="Pilihan B" required>
      </div>
      <div class="option-input-group">
        <span class="opt-badge">C</span>
        <input type="text" name="option_c" id="option_c" class="form-control" placeholder="Pilihan C" required>
      </div>
      <div class="option-input-group">
        <span class="opt-badge">D</span>
        <input type="text" name="option_d" id="option_d" class="form-control" placeholder="Pilihan D" required>
      </div>
      <div class="option-input-group">
        <span class="opt-badge">E</span>
        <input type="text" name="option_e" id="option_e" class="form-control" placeholder="Pilihan E" required>
      </div>
    </div>

    <div class="form-group mt-4">
      <label class="text-success fw-bold">Kunci Jawaban</label>
      <select name="correct_answer" id="correct_answer" class="form-control correct-select" required>
        <option value="">-- Pilih Kunci --</option>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
        <option value="D">D</option>
        <option value="E">E</option>
      </select>
    </div>
  </div>

  <div class="form-actions">
    <a href="#/questions" class="btn-cancel">Batal</a>
    <button type="submit" id="submitBtn" class="btn-submit">
      <i class="bi bi-save"></i> <span class="btn-text">Simpan Soal</span>
    </button>
  </div>
</form>
`;

export const createRoomToolbarTemplate = () => `
  <div class="room-toolbar-container">
    <div class="search-wrapper">
      <i class="bi bi-search search-icon"></i>
      <input type="text" id="search-room" placeholder="Cari nama room..." />
    </div>
    
    <button id="btn-create-room-trigger" class="btn-primary">
        <i class="bi bi-plus-lg"></i> Buat Room
    </button
  </div>
`;

export const createRoomCardTemplate = (room) => {
  // 1. Mapping Status yang Lebih Jelas
  let statusBadgeClass = "badge-secondary";
  let statusIcon = "bi-circle";
  let statusLabel = room.status; // Default

  if (room.status === "persiapan") {
    statusBadgeClass = "badge-warning";
    statusIcon = "bi-hourglass-split";
    statusLabel = "Persiapan";
  } else if (room.status === "berlangsung") {
    statusBadgeClass = "badge-success";
    statusIcon = "bi-broadcast";
    statusLabel = "Berlangsung";
  } else if (room.status === "berakhir") {
    statusBadgeClass = "badge-secondary";
    statusIcon = "bi-check-all";
    statusLabel = "Selesai";
  }

  // 2. Mapping Mekanisme
  const mechanismLabel = {
    static: "Static Mechanism",
    random: "Random Mechanism",
    rule_based: "Rule Based Mechanism",
  };

  // 3. Mapping Subject (Default Biologi jika ID 1 atau null)
  // Cek apakah ada object subjects.name (dari join) atau manual check ID
  const subjectName =
    room.subjects?.name || (room.subject_id === 1 ? "Biologi" : "Umum");

  return `
  <div class="room-card">
    <div class="room-header">
      <div class="flex-between mb-2">
        <span class="room-date text-secondary">
            <i class="bi bi-calendar3"></i> ${showFormattedDate(
              room.created_at
            )}
        </span>
        <span class="badge ${statusBadgeClass} room-status">
            <i class="bi ${statusIcon}"></i> ${statusLabel}
        </span>
      </div>
      
      <h4 class="room-title" title="${room.name}">${room.name}</h4>
      
      <div class="room-meta-subtitle">
         <span class="text-primary fw-medium">${subjectName}</span>
         <span class="divider-dot">•</span>
         <span>${mechanismLabel[room.assessment_mechanism] || "Custom"}</span>
      </div>
    </div>

    <div class="room-body">
      <div class="keypass-box" title="Klik untuk menyalin" data-keypass="${
        room.keypass
      }">
        <span class="keypass-label">KODE AKSES</span>
        <div class="keypass-value">
            ${
              room.keypass
            } <i class="bi bi-copy ms-2 text-muted" style="font-size: 1rem;"></i>
        </div>
      </div>

      <div class="room-info-row">
        <div class="info-pill">
            <i class="bi bi-collection-play"></i>
            <span>${room.question_count} Soal</span>
        </div>
        <div class="info-pill">
            <i class="bi bi-mortarboard"></i>
            <span>Kelas ${room.class_level || "-"}</span>
        </div>
      </div>
    </div>

    <div class="room-footer">
      <a href="#/rooms/${room.id}" class="btn-room-action btn-outline">
        <i class="bi bi-eye"></i> Detail
      </a>
      <button class="btn-room-action btn-delete-room" data-id="${room.id}">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  </div>
  `;
};

export const createAddRoomModalTemplate = (topics = [], defaultClass = 11) => `
<div class="filter-modal-overlay" id="create-room-modal">
  <div class="filter-modal-content">
    <div class="filter-header">
      <h3><i class="bi bi-plus-square"></i> Buat Room Baru</h3>
      <button id="btn-close-create" class="btn-close-modal"><i class="bi bi-x-lg"></i></button>
    </div>
    
    <div class="filter-body">
      <form id="createRoomForm">
        
        <div class="filter-section">
            <label>Nama Room</label>
            <input type="text" id="input-room-name" class="form-control-modal" placeholder="Contoh: Ujian Harian Biologi 1" required>
        </div>

        <div class="form-row-modal">
            <div class="filter-section flex-1">
                <label>Jumlah Soal</label>
                <input type="number" id="input-question-count" class="form-control-modal" value="10" min="5" max="50" required>
            </div>
            <div class="filter-section flex-1">
                <label>Mekanisme</label>
                <select id="input-mechanism" class="form-control-modal">
                    <option value="rule_based" selected>Rule Based (Topik)</option>
                    <option value="random">Random (Acak)</option>
                    <option value="static">Static (Tetap)</option>
                </select>
            </div>
        </div>

        <input type="hidden" id="input-subject-id" value="1">

        <div class="filter-section">
            <label>Tingkat Kelas</label>
            <div class="filter-chips-container" id="create-class-container">
                <button type="button" class="chip-filter ${defaultClass == 10 ? 'active' : ''}" data-value="10">Kelas 10</button>
                <button type="button" class="chip-filter ${defaultClass == 11 ? 'active' : ''}" data-value="11">Kelas 11</button>
                <button type="button" class="chip-filter ${defaultClass == 12 ? 'active' : ''}" data-value="12">Kelas 12</button>
            </div>
        </div>

        <div class="filter-section">
            <label>Pilih Topik Soal (Wajib untuk Rule Based)</label>
            <div class="filter-chips-container" id="create-topic-container">
                ${createTopicChipsTemplate(topics)}
            </div>
        </div>

      </form>
    </div>

    <div class="filter-footer">
      <button type="button" id="btn-cancel-create" class="btn-reset">Batal</button>
      <button type="button" id="btn-submit-create" class="btn-apply">
        <i class="bi bi-check-lg"></i> Buat Room
      </button>
    </div>
  </div>
</div>
`;

export const createRoomHeaderTemplate = (room) => {
  let statusBadge = "";
  if (room.status === "persiapan")
    statusBadge =
      '<span class="badge badge-warning"><i class="bi bi-hourglass-split"></i> Persiapan</span>';
  else if (room.status === "berlangsung")
    statusBadge =
      '<span class="badge badge-success"><i class="bi bi-broadcast"></i> Sedang Berlangsung</span>';
  else
    statusBadge =
      '<span class="badge badge-secondary"><i class="bi bi-check-all"></i> Selesai</span>';

  return `
  <div class="room-detail-header card-box mb-4">
    <div class="header-top flex-between mb-3">
      <div>
        <h2 class="room-title-lg">${room.name}</h2>
        <div class="room-meta-row">
            <span class="text-secondary"><i class="bi bi-calendar3"></i> ${showFormattedDate(
              room.created_at
            )}</span>
            <span class="divider-dot">•</span>
            <span class="text-primary fw-bold">${
              room.subjects?.name || "Biologi"
            }</span>
        </div>
      </div>
      <div class="room-actions">
        ${statusBadge}
        <div class="dropdown-status">
            <button class="btn-icon-text btn-outline-primary" id="btn-change-status">
                <i class="bi bi-gear"></i> Ubah Status
            </button>
        </div>
      </div>
    </div>

    <div class="header-stats-grid">
        <div class="stat-box">
            <label>Kode Akses</label>
            <div class="keypass-lg" title="Klik Salin" data-keypass="${
              room.keypass
            }">${room.keypass} <i class="bi bi-copy"></i></div>
        </div>
        <div class="stat-box">
            <label>Peserta</label>
            <div class="stat-val">${
              room.total_participants || 0
            } <small>Siswa</small></div>
        </div>
        <div class="stat-box">
            <label>Soal</label>
            <div class="stat-val">${
              room.total_questions_generated || room.question_count
            } <small>Butir</small></div>
        </div>
        <div class="stat-box">
            <label>Mekanisme</label>
            <div class="stat-val text-cap">${room.assessment_mechanism}</div>
        </div>
    </div>
  </div>

  <div class="room-tabs-container mb-4">
    <button class="tab-link active" data-tab="summary"><i class="bi bi-pie-chart"></i> Ringkasan</button>
    <button class="tab-link" data-tab="questions"><i class="bi bi-list-check"></i> Analisis Soal</button>
    <button class="tab-link" data-tab="students"><i class="bi bi-people"></i> Daftar Siswa</button>
  </div>
  
  <div id="tab-content-area">
    <div class="loader">Memuat data...</div>
  </div>
  `;
};

const getCogClass = (level) => {
  const map = {
    C1: "cog-c1",
    C2: "cog-c2",
    C3: "cog-c3",
    C4: "cog-c4",
    C5: "cog-c5",
    C6: "cog-c6",
  };
  return map[level] || "cog-c1";
};


export const createReportSummaryTemplate = (data) => {
  const { summary, top_3_students, cognitive_breakdown } = data;

  // Render Top 3 List
  const top3List =
    top_3_students.length > 0
      ? top_3_students
          .map(
            (s, idx) => `
        <div class="student-mini-card">
            <div class="st-left">
                <div class="rank-badge rank-${idx + 1} me-3">${idx + 1}</div>
                <div>
                    <div class="fw-bold">${s.nama}</div>
                    <div class="text-xs text-secondary">${
                      s.nomer_induk || "-"
                    }</div>
                </div>
            </div>
            <div class="st-score-badge text-success">${s.true_score}</div>
        </div>
      `
          )
          .join("")
      : '<div class="empty-state py-4"><p class="text-sm">Belum ada data siswa.</p></div>';

  // Render Cognitive Breakdown (Grid Badges)
  const cogGrid = cognitive_breakdown
    .map(
      (cog) => `
    <div class="cog-stat-box">
        <div class="cog-circle ${getCogClass(cog.level)}">${cog.level}</div>
        <div class="cog-val">${cog.success_ratio}%</div>
        <div class="cog-label">Benar</div>
    </div>
  `
    )
    .join("");

  return `
  <div class="report-summary-grid">
    <div class="summary-cards-row mb-4">
        <div class="stat-card-sm blue">
            <div class="icon"><i class="bi bi-trophy"></i></div>
            <div><div class="val">${
              summary.avg_true_score
            }</div><div class="lbl">Rata-rata Skor</div></div>
        </div>
        <div class="stat-card-sm green">
            <div class="icon"><i class="bi bi-check-circle"></i></div>
            <div><div class="val">${
              summary.avg_success_ratio
            }%</div><div class="lbl">Rata-rata Benar</div></div>
        </div>
        <div class="stat-card-sm orange">
            <div class="icon"><i class="bi bi-stopwatch"></i></div>
            <div><div class="val">${(summary.avg_time_seconds / 60).toFixed(
              1
            )}m</div><div class="lbl">Rata-rata Waktu</div></div>
        </div>
    </div>

    <div class="grid-2-col mb-4">
        <div class="card-box">
            <h4 class="card-title"><i class="bi bi-award text-warning"></i> Peringkat Teratas</h4>
            <div class="rank-list-container">${top3List}</div>
        </div>
        <div class="card-box">
            <h4 class="card-title"><i class="bi bi-diagram-3 text-info"></i> Analisis Kognitif</h4>
            <div class="cog-analysis-grid">${cogGrid}</div>
        </div>
    </div>
  </div>
  `;
};

export const createQuestionAnalysisListTemplate = (questions) => {
  if (questions.length === 0)
    return '<div class="empty-state"><p>Belum ada data soal.</p></div>';

  return `
  <div class="questions-analysis-list">
    ${questions
      .map((q, idx) => {
        // Menghitung Total Jawaban utk Persentase
        const totalAttempts = q.stats_attempts || 1;

        // Render Opsi A-E dengan Distribution Bar
        const optionsRender = Object.keys(q.options)
          .map((key) => {
            const isCorrect = key === q.correct_answer;
            const count = q.distribution[key] || 0;
            const percentage = Math.round((count / totalAttempts) * 100);

            return `
            <div class="dist-row ${isCorrect ? "is-correct" : ""}">
                <div class="dist-bar-bg" style="width: ${percentage}%"></div>
                <div class="dist-content">
                    <div class="d-flex align-items-center flex-1">
                        <span class="opt-key">${key}</span>
                        <span class="opt-text">${q.options[key]}</span>
                    </div>
                    <div class="dist-stat">
                        ${count} Siswa <small class="text-muted">(${percentage}%)</small>
                        ${
                          isCorrect
                            ? '<i class="bi bi-check-circle-fill text-success ms-2"></i>'
                            : ""
                        }
                    </div>
                </div>
            </div>
            `;
          })
          .join("");

        return `
        <div class="qa-card">
            <div class="qa-header">
                <div class="qa-meta-group">
                    <div class="qa-number">${idx + 1}</div>
                    <span class="badge badge-cog ${getCogClass(
                      q.master_cog
                    )}">${q.master_cog}</span>
                    <span class="badge badge-outline">Level ${
                      q.master_diff
                    }</span>
                    <span class="badge badge-secondary bg-light text-dark border">${
                      q.topic || "Umum"
                    }</span>
                </div>
                <div class="qa-stat text-end">
                    <div class="text-xs text-secondary">Tingkat Keberhasilan</div>
                    <div class="fw-bold text-success fs-5">${
                      q.success_ratio
                    }%</div>
                </div>
            </div>
            <div class="qa-body">
                <div class="qa-question-text">${q.text_preview}</div>
                <div class="dist-grid">
                    ${optionsRender}
                </div>
            </div>
        </div>
        `;
      })
      .join("")}
  </div>
  `;
};

export const createStudentListTemplate = (students) => {
  if (students.length === 0)
    return '<div class="empty-state"><p>Belum ada siswa yang bergabung.</p></div>';

  return `
  <div class="students-grid-wrapper">
    ${students
      .map(
        (student) => `
      <div class="student-card">
        <div class="st-header">
            <div class="avatar-circle">${student.nama.charAt(0)}</div>
            <div class="st-info">
                <h5 class="st-name text-truncate" title="${student.nama}">${
          student.nama
        }</h5>
                <div class="st-nis">${student.nomer_induk || "-"}</div>
            </div>
            <div class="st-status">
                <span class="badge ${
                  student.status === "Selesai"
                    ? "badge-success"
                    : "badge-warning"
                }">
                    ${student.status}
                </span>
            </div>
        </div>
        
        <div class="st-body">
            <div class="st-stat-row">
                <div class="st-stat-item">
                    <span class="val">${student.true_score}</span>
                    <span class="lbl">Skor</span>
                </div>
                <div class="st-stat-item">
                    <span class="val">${student.stats.success_ratio}%</span>
                    <span class="lbl">Akurasi</span>
                </div>
                <div class="st-stat-item">
                    <span class="val">${(
                      student.stats.avg_time_seconds / 60
                    ).toFixed(0)}m</span>
                    <span class="lbl">Waktu</span>
                </div>
            </div>
        </div>

        <div class="st-footer">
            <button class="btn-action-sm btn-view-detail" data-id="${
              student.student_id
            }">
                <i class="bi bi-eye"></i> Detail
            </button>
            <button class="btn-action-sm btn-kick-student text-danger" data-id="${
              student.student_id
            }" title="Keluarkan Siswa">
                <i class="bi bi-box-arrow-right"></i> Kick
            </button>
        </div>
      </div>
    `
      )
      .join("")}
  </div>
  `;
};