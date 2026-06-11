import { FileService } from '../services/FileService.js';
import { AIService } from '../services/AIService.js';
import { debounce } from '../utils/helpers.js';
import { FourSectionParser } from '../services/ResponseParserStrategy.js';

export class StudentController {
  constructor(docModel, studyModel, view) {
    this.docModel = docModel;
    this.studyModel = studyModel;
    this.view = view;
    this.view.controller = this; // Bind to view before rendering

    this.view.render();

    this.docModel.subscribe((model) => this.view.updateDocumentView(model));
    this.studyModel.subscribe((model) => this.view.updateStudyView(model));
    
    this.view.updateDocumentView(this.docModel);
    this.view.updateStudyView(this.studyModel);

    this.debouncedTextUpdate = debounce((text) => this.docModel.setText(text), 300);
    this.parserStyle = new FourSectionParser('FULL EXPLANATION', 'SUMMARY', 'KEY POINTS(?: & INSIGHTS)?', 'PRACTICE QUESTIONS');
  }

  handleTextInput(text) {
    this.debouncedTextUpdate(text);
  }

  async handleFileUpload(file) {
    try {
      const text = await FileService.readFile(file);
      this.docModel.setText(text);
    } catch (e) {
      alert(e.message || "Failed to read file");
    }
  }

  handleSettingsChange(settings) {
    this.studyModel.setSettings(settings);
  }

  async generateStudyPack() {
    if (!this.docModel.text) return;
    
    this.studyModel.setStatus('ANALYZING');
    
    const context = `Subject: ${this.studyModel.settings.subject}. Target Audience: ${this.studyModel.settings.difficulty}.`;
    
    try {
      const resultString = await AIService.generateStudyPack(this.docModel.text);
      
      const parsed = this.parserStyle.parse(resultString);

      this.studyModel.setResults({
        'Full Explanation': parsed.part1,
        'Summary': parsed.part2,
        'Key Points': parsed.part3,
        'Practice Questions': parsed.part4
      });
      
      let fileName = "Study Document";
      if (this.view.lastLoadedFileName) {
         fileName = this.view.lastLoadedFileName;
      }
      
      this.studyModel.saveToHistory(fileName, this.docModel.wordCount);
    } catch (e) {
      console.error(e);
      this.studyModel.setError(e.message);
    }
  }

  loadHistory(id) {
    this.studyModel.loadFromHistory(id);
  }

  deleteHistoryItem(id) {
    this.studyModel.deleteHistoryItem(id);
  }

  clearHistory() {
    this.studyModel.clearHistory();
  }

  clear() {
    this.docModel.clear();
    this.studyModel.clear();
  }
}
