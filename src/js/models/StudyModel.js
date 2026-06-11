import { StorageService } from '../services/StorageService.js';

export class StudyModel {
  constructor() {
    this.status = 'READY'; // READY, ANALYZING, COMPLETE, ERROR
    this.results = {}; // { 'Easy Summary': text, 'Key Points': text, 'Practice Questions': text }
    this.settings = { subject: 'General', difficulty: 'Beginner' };
    this.history = StorageService.get('platoury_study_history', []);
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

  saveToHistory(fileName, wordCount) {
    const splitResults = [
        this.results['Full Explanation'] || '',
        this.results['Summary'] || '',
        this.results['Key Points'] || '',
        this.results['Practice Questions'] || ''
    ];

    const entry = {
      id: Date.now(),
      fileName: fileName || 'Study Document',
      date: new Date().toISOString(),
      subject: this.settings.subject,
      difficulty: this.settings.difficulty,
      wordCount: wordCount,
      splitResults: splitResults
    };
    this.history = StorageService.append('platoury_study_history', entry);
    this.notify();
  }

  loadFromHistory(id) {
    const entry = this.history.find(h => h.id === id);
    if (!entry) return;

    this.settings.subject = entry.subject || 'General';
    this.settings.difficulty = entry.difficulty || 'Beginner';
    const isLegacy = entry.splitResults && entry.splitResults.length === 3;
    
    this.setResults({
        'Full Explanation': isLegacy ? entry.splitResults[0] : (entry.splitResults ? entry.splitResults[0] : ''),
        'Summary': isLegacy ? 'Summary not available for legacy history.' : (entry.splitResults ? entry.splitResults[1] : ''),
        'Key Points': isLegacy ? entry.splitResults[1] : (entry.splitResults ? entry.splitResults[2] : ''),
        'Practice Questions': isLegacy ? entry.splitResults[2] : (entry.splitResults ? entry.splitResults[3] : '')
    });
  }

  deleteHistoryItem(id) {
    this.history = this.history.filter(item => item.id !== id);
    StorageService.set('platoury_study_history', this.history);
    this.notify();
  }

  clearHistory() {
    this.history = [];
    StorageService.set('platoury_study_history', []);
    this.notify();
  }

  clear() {
     this.setStatus('READY');
     this.results = {};
     this.notify();
  }
}
