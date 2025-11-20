import QuestionsPresenter from "./questions-presenter.js";
import {
  createQuestionStatsTemplate,
  createLoadingTemplate,
} from "../../templates/templates.js";

class QuestionsPage {
  render() {
    // Default stats 0 agar layout tidak lompat
    const defaultStats = createQuestionStatsTemplate({
      total_questions: 0,
      total_augmented: 0,
      global_success_ratio: 0,
    });

    return `
      <div class="page-content">
        <div class="page-header mb-4">
          <h1>Bank Soal</h1>
          <p class="text-secondary">Kelola daftar soal original dan hasil augmentasi AI.</p>
        </div>

        <div id="questions-stats-placeholder" class="stats-container">
            ${defaultStats}
        </div>

        <div id="questions-toolbar-placeholder"></div>

        <div id="questions-list-container" class="questions-list-wrapper">
          ${createLoadingTemplate()}
        </div>
      </div>
    `;
  }

  async afterRender() {
    this._presenter = new QuestionsPresenter({ view: this });
    await this._presenter.init();
  }
}

export default QuestionsPage;
