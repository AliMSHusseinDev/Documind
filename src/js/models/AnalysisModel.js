import { StorageService } from '../services/StorageService.js';

export class AnalysisModel {
  constructor() {
    this.status = 'READY'; // READY, ANALYZING, COMPLETE, ERROR
    this.results = {}; // { 'Full Analysis': text, 'Key Points': text, 'Conclusion': text }
    this.settings = { type: 'analyzer_general' };
    this.history = StorageService.get('platoury_analyzer_history', []);
    this.listeners = [];
  }

  subscribe(listener) { this.listeners.push(listener); }
  notify() { this.listeners.forEach(l => l(this)); }

  setStatus(status) {
    this.status = status;
    this.notify();
  }

  setResults(resultsObj) {
    this.results = resultsObj;
    this.setStatus('COMPLETE');
  }
  
  setError(errorMessage = "Unknown Error") {
    this.errorMessage = errorMessage;
    this.setStatus('ERROR');
  }

  setSettings(settings) {
    this.settings = { ...this.settings, ...settings };
  }

  saveToHistory(fileName) {
    const splitResults = [
        this.results['Full Analysis'] || '',
        this.results['Summary'] || '',
        this.results['Key Points'] || '',
        this.results['Conclusion'] || ''
    ];
    
    // Check if we are already viewing a loaded history item to avoid duplicates if possible, or just append
    const entry = {
      id: Date.now(),
      fileName: fileName || 'Untitled Document',
      analysisType: this.settings.type,
      date: new Date().toISOString(),
      splitResults: splitResults
    };
    
    this.history = StorageService.append('platoury_analyzer_history', entry);
    // Don't notify on history save directly, it might re-render unnecessarily, but we need UI to update the list.
    this.notify();
  }
  
  loadFromHistory(id) {
    const entry = this.history.find(h => h.id === id);
    if (!entry) return;
    
    this.settings.type = entry.analysisType || entry.type || 'analyzer_general';
    const isLegacy = entry.splitResults && entry.splitResults.length === 3;
    
    this.setResults({
        'Full Analysis': isLegacy ? entry.splitResults[0] : (entry.splitResults ? entry.splitResults[0] : (entry.results ? entry.results['Full Analysis'] || '' : '')),
        'Summary': isLegacy ? 'Summary not available for legacy history.' : (entry.splitResults ? entry.splitResults[1] : ''),
        'Key Points': isLegacy ? entry.splitResults[1] : (entry.splitResults ? entry.splitResults[2] : (entry.results ? entry.results['Key Points & Insights'] || '' : '')),
        'Conclusion': isLegacy ? entry.splitResults[2] : (entry.splitResults ? entry.splitResults[3] : '')
    });
  }

  deleteHistoryItem(id) {
    this.history = this.history.filter(item => item.id !== id);
    StorageService.set('platoury_analyzer_history', this.history);
    this.notify();
  }

  clearHistory() {
    this.history = [];
    StorageService.set('platoury_analyzer_history', []);
    this.notify();
  }
  
  clear() {
      this.setStatus('READY');
      this.results = {};
      this.notify();
  }
}
