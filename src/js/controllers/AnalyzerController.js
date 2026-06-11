import { FileService } from '../services/FileService.js';
import { AIService } from '../services/AIService.js';
import { debounce } from '../utils/helpers.js';
import { FourSectionParser } from '../services/ResponseParserStrategy.js';

export class AnalyzerController {
  constructor(docModel, analysisModel, view) {
    this.docModel = docModel;
    this.analysisModel = analysisModel;
    this.view = view;
    this.view.controller = this; // Bind to view before rendering

    // View is instantiated with this controller passed in, then renders.
    this.view.render();

    // Bind Models to View updates
    this.docModel.subscribe((model) => this.view.updateDocumentView(model));
    this.analysisModel.subscribe((model) => this.view.updateAnalysisView(model));
    
    // Initial sync
    this.view.updateDocumentView(this.docModel);
    this.view.updateAnalysisView(this.analysisModel);

    this.debouncedTextUpdate = debounce((text) => this.docModel.setText(text), 300);
    this.parserStyle = new FourSectionParser('FULL ANALYSIS', 'SUMMARY', 'KEY POINTS(?: & INSIGHTS)?', 'CONCLUSION');
  }

  handleTextInput(text) {
    this.debouncedTextUpdate(text);
  }

  async handleFileUpload(file) {
    try {
      // In a real app, you might want to show a spinner on the Document input here.
      const text = await FileService.readFile(file);
      this.docModel.setText(text);
    } catch (e) {
      alert(e.message || "Failed to read file");
    }
  }

  handleSettingsChange(settings) {
    this.analysisModel.setSettings(settings);
  }

  async analyze() {
    if (!this.docModel.text) return;
    
    this.analysisModel.setStatus('ANALYZING');
    
    try {
      const responseText = await AIService.generateAnalysis(this.docModel.text, this.analysisModel.settings.type);
      
      const parsed = this.parserStyle.parse(responseText);
      
      this.analysisModel.setResults({
        'Full Analysis': parsed.part1,
        'Summary': parsed.part2,
        'Key Points': parsed.part3,
        'Conclusion': parsed.part4
      });
      
      // Determine filename from what was loaded, if none assume "Document.txt"
      // Wait, docName is not in docModel. Let's just use "Document Analysis" for now or check if docModel has name
      let fileName = "Document Analysis";
      if (this.view.lastLoadedFileName) {
         fileName = this.view.lastLoadedFileName;
      }
      
      this.analysisModel.saveToHistory(fileName);
    } catch (e) {
      console.error(e);
      this.analysisModel.setError(e.message);
    }
  }

  loadHistory(id) {
    this.analysisModel.loadFromHistory(id);
    this.view.syncSettings(this.analysisModel.settings);
  }

  deleteHistoryItem(id) {
    this.analysisModel.deleteHistoryItem(id);
  }

  clearHistory() {
    this.analysisModel.clearHistory();
  }

  clear() {
    this.docModel.clear();
    this.analysisModel.clear();
  }
}
