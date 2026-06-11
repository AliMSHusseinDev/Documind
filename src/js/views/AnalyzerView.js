import { BaseView } from './BaseView.js';
import { AudioService } from '../services/AudioService.js';

export class AnalyzerView extends BaseView {
  constructor() {
    super('#app-root');
    this.controller = null;
    this.audioService = new AudioService();
  }

  getTemplate() {
    return `
      <div class="tool-header reveal">
        <h1>Document Analyzer</h1>
        <p>Upload your document and get instant professional analysis.</p>
      </div>

      <div class="tool-layout reveal">
        <div class="sidebar">
          <div class="glass-card" style="margin-bottom: 1.5rem; padding: 1.5rem;">
            <div class="panel-header" style="margin-bottom: 1rem;">
              <h4 style="font-size: 1rem; color: white;">1. Input Document</h4>
            </div>
            <div class="drop-zone" id="drop-zone" style="padding: 2.5rem 1rem; border-style: dashed; background: rgba(0,0,0,0.2);">
              <i data-lucide="cloud-upload" style="margin-bottom: 0.25rem;"></i>
              <div style="font-size: 0.9rem;">
                <strong style="color: white;">Drag & Drop file here</strong> <br><span style="color: var(--text-muted);">or click to browse</span><br>
                <small style="margin-top: 0.5rem; display: block; font-size: 0.75rem;">(.pdf, .txt, .md, .docx)</small>
              </div>
              <input type="file" id="file-input" style="display:none;" accept=".txt,.md,.pdf,.docx">
            </div>
            
            <div class="stats-bar" style="display: flex; justify-content: flex-end; margin-top: 0.5rem;">
              <span id="word-count" style="font-size: 0.8rem; color: var(--text-muted);">0 words</span>
            </div>
          </div>

          <div class="glass-card" style="margin-bottom: 1.5rem; padding: 1.5rem;">
            <div class="panel-header" style="margin-bottom: 1rem;">
               <h4 style="font-size: 1rem; color: white;">2. Analysis Options</h4>
            </div>
            <div class="form-group" style="margin-bottom: 1.5rem;">
              <label class="form-label" style="font-size: 0.9rem; color: var(--text-muted);">Analysis Type</label>
              <select class="form-control" id="analysis-type" style="background: rgba(0,0,0,0.2); border-color: rgba(255,255,255,0.1);">
                <option value="analyzer_general" style="background: #0A0A10; color: white;">General Analysis</option>
                <option value="analyzer_legal" style="background: #0A0A10; color: white;">Legal Analysis</option>
                <option value="analyzer_technical" style="background: #0A0A10; color: white;">Technical Review</option>
                <option value="analyzer_financial" style="background: #0A0A10; color: white;">Financial Review</option>
              </select>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              <button class="btn btn-primary" id="btn-analyze" style="padding: 1rem; font-size: 1rem; border-radius: 8px;">Analyze Document</button>
              <button class="btn btn-outline" id="btn-clear" title="Clear/Reset" style="padding: 1rem; font-size: 1rem; border-radius: 8px;">Clear & Reset</button>
            </div>
          </div>

          <div class="glass-card" style="padding: 1.5rem;" id="history-panel">
            <div class="panel-header" style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
              <h4 style="font-size: 0.95rem; color: white; margin: 0;">Analysis History</h4>
              <button class="btn btn-outline" id="clear-history-btn" style="padding: 0.35rem 0.6rem; font-size: 0.72rem; border-radius: 6px; display: none; align-items: center; gap: 4px; color: #EF4444; border-color: rgba(239, 68, 68, 0.2); background: transparent; transition: all 0.2s;" onmouseover="this.style.background='rgba(239, 68, 68, 0.1)'; this.style.borderColor='rgba(239, 68, 68, 0.45)';" onmouseout="this.style.background='transparent'; this.style.borderColor='rgba(239, 68, 68, 0.2)';">
                <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i> Clear All
              </button>
            </div>
            <div class="history-list" id="history-list">
               <div style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem; text-align: center;">No history yet.</div>
            </div>
          </div>
        </div>

        <div class="main-content">
          <div style="display: flex; gap: 0.5rem; border: 1px solid var(--card-border); padding: 0.5rem; border-radius: 12px; background: rgba(0,0,0,0.2) !important; margin-bottom: 1.5rem;">
            <button class="tab-btn active" data-tab="tab-full" style="flex: 1; margin: 0; padding: 0.75rem; border-radius: 8px; background: rgba(255,255,255,0.05); color: white; display: flex; align-items: center; justify-content: center; gap: 8px;">
               <span style="font-size: 1.1rem;">📄</span> Full Analysis
            </button>
            <button class="tab-btn" data-tab="tab-summary" style="flex: 1; margin: 0; padding: 0.75rem; border-radius: 8px; background: transparent; color: var(--text-muted); display: flex; align-items: center; justify-content: center; gap: 8px;">
               <span style="font-size: 1.1rem;">📝</span> Summary
            </button>
            <button class="tab-btn" data-tab="tab-keypoints" style="flex: 1; margin: 0; padding: 0.75rem; border-radius: 8px; background: transparent; color: var(--text-muted); display: flex; align-items: center; justify-content: center; gap: 8px;">
               <span style="font-size: 1.1rem;">🔑</span> Key Points & Insights
            </button>
            <button class="tab-btn" data-tab="tab-conclusion" style="flex: 1; margin: 0; padding: 0.75rem; border-radius: 8px; background: transparent; color: var(--text-muted); display: flex; align-items: center; justify-content: center; gap: 8px;">
               <span style="font-size: 1.1rem;">✅</span> Conclusion
            </button>
          </div>

          <div class="glass-card" style="min-height: 500px; padding: 0; display: flex; flex-direction: column;">
            
            <div id="empty-state" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: var(--text-muted); padding: 4rem 2rem;">
               <i data-lucide="file-search" style="width: 48px; height: 48px; opacity: 0.5; margin-bottom: 1rem;"></i>
               <h3 style="color: white; margin-bottom: 0.5rem;">Awaiting Document</h3>
               <p style="font-size: 0.9rem; max-width: 400px;">Upload a document on the left and select an analysis type to begin a deep-dive review.</p>
            </div>

            <div id="results-container" style="display: none; padding: 2rem; flex: 1; flex-direction: column;">
              <div class="panel-header" style="margin-bottom: 1.5rem; display: flex; justify-content: space-between;">
                <h3>Analysis Results</h3>
                <span class="badge badge-ready" id="status-badge">READY</span>
              </div>
            
              <div class="results-area" style="background: transparent; padding: 0; min-height: auto; flex: 1; margin-bottom: 1rem;">
                <div id="loading-state" style="display:none; padding: 2rem;">
                  <div class="skeleton" style="width: 80%;"></div>
                  <div class="skeleton" style="width: 100%;"></div>
                  <div class="skeleton" style="width: 90%;"></div>
                  <div class="skeleton" style="width: 40%; margin-top: 1rem;"></div>
                  <div class="skeleton" style="width: 85%;"></div>
                  <div class="skeleton" style="width: 95%;"></div>
                </div>
                <div id="tab-full" class="tab-content active markdown-body"></div>
                <div id="tab-summary" class="tab-content markdown-body" style="display:none;"></div>
                <div id="tab-keypoints" class="tab-content markdown-body" style="display:none;"></div>
                <div id="tab-conclusion" class="tab-content markdown-body" style="display:none;"></div>
              </div>

              <div class="actions-bar" id="analyzer-actions-bar" style="margin-top: auto; border-top: 1px solid var(--card-border); padding-top: 1.5rem; display: flex; justify-content: flex-end; gap: 1rem;">
                <button class="btn btn-outline" id="btn-copy-section" style="display: flex; align-items: center; gap: 0.5rem; transition: all 0.3s ease;">
                  <i data-lucide="clipboard" style="width: 16px; height: 16px;"></i> <span class="btn-text">Copy Section</span>
                </button>
                <button class="btn btn-primary" id="btn-download-pack" style="display: flex; align-items: center; gap: 0.5rem; background: linear-gradient(135deg, var(--violet), var(--cyan)); border: none; box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3); transition: all 0.3s ease; color: white;">
                  <i data-lucide="download" style="width: 16px; height: 16px;"></i> <span>Download .txt</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const btnAnalyze = document.getElementById('btn-analyze');
    const btnClear = document.getElementById('btn-clear');
    const typeSelect = document.getElementById('analysis-type');
    const tabBtns = document.querySelectorAll('.tab-btn');

    // File Upload
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
      if (e.dataTransfer.files.length) {
          const file = e.dataTransfer.files[0];
          this.lastLoadedFileName = file.name;
          this.controller.handleFileUpload(file);
          dropZone.innerHTML = `<i data-lucide="file-check" style="color: #10B981; margin-bottom: 0.25rem;"></i><div style="font-size: 0.9rem;"><strong style="color:white;">${file.name}</strong> loaded</div><input type="file" id="file-input" style="display:none;" accept=".txt,.md,.pdf,.docx">`;
          if (window.lucide) window.lucide.createIcons();
      }
    });
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length) {
        const file = e.target.files[0];
        this.lastLoadedFileName = file.name;
        this.controller.handleFileUpload(file);
        dropZone.innerHTML = `<i data-lucide="file-check" style="color: #10B981; margin-bottom: 0.25rem;"></i><div style="font-size: 0.9rem;"><strong style="color:white;">${file.name}</strong> loaded</div><input type="file" id="file-input" style="display:none;" accept=".txt,.md,.pdf,.docx">`;
        if (window.lucide) window.lucide.createIcons();
      }
    });

    // Settings
    typeSelect.addEventListener('change', (e) => this.controller.handleSettingsChange({ type: e.target.value }));

    // Actions
    btnAnalyze.addEventListener('click', () => this.controller.analyze());
    btnClear.addEventListener('click', () => {
       this.controller.clear();
       dropZone.innerHTML = `<i data-lucide="cloud-upload" style="margin-bottom: 0.25rem;"></i><div style="font-size: 0.9rem;"><strong style="color: white;">Drag & Drop file here</strong> <br><span style="color: var(--text-muted);">or click to browse</span><br><small style="margin-top: 0.5rem; display: block; font-size: 0.75rem;">(.pdf, .txt, .md, .docx)</small></div><input type="file" id="file-input" style="display:none;" accept=".txt,.md,.pdf,.docx">`;
       dropZone.style.display = 'flex';
       if (window.lucide) window.lucide.createIcons();
    });

    // Tabs
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => {
          b.classList.remove('active');
          b.style.background = 'transparent';
          b.style.color = 'var(--text-muted)';
        });
        document.querySelectorAll('.tab-content').forEach(c => {
            c.classList.remove('active');
            c.style.display = 'none';
        });
        
        btn.classList.add('active');
        btn.style.background = 'rgba(255,255,255,0.05)';
        btn.style.color = 'white';
        
        const activeTab = document.getElementById(btn.dataset.tab);
        activeTab.classList.add('active');
        activeTab.style.display = '';
      });
    });

    const clearHistoryBtn = document.getElementById('clear-history-btn');
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.controller.clearHistory();
      });
    }

    const btnCopySection = document.getElementById('btn-copy-section');
    if (btnCopySection) {
        btnCopySection.addEventListener('click', () => {
            const activeTabContent = document.querySelector('#results-container .tab-content.active');
            if (activeTabContent && activeTabContent.innerText.trim()) {
                navigator.clipboard.writeText(activeTabContent.innerText).then(() => {
                    const originalHTML = btnCopySection.innerHTML;
                    btnCopySection.innerHTML = `<i data-lucide="check" style="width: 16px; height: 16px; color: #10B981;"></i> <span class="btn-text" style="color: #10B981;">Copied!</span>`;
                    btnCopySection.style.borderColor = '#10B981';
                    if (window.lucide) window.lucide.createIcons();
                    setTimeout(() => {
                        btnCopySection.innerHTML = originalHTML;
                        btnCopySection.style.borderColor = '';
                        if (window.lucide) window.lucide.createIcons();
                    }, 2000);
                });
            }
        });
    }

    const btnDownloadPack = document.getElementById('btn-download-pack');
    if (btnDownloadPack) {
        btnDownloadPack.addEventListener('click', () => {
            const tabs = [
                { title: 'Full Analysis', id: 'tab-full' },
                { title: 'Summary', id: 'tab-summary' },
                { title: 'Key Points & Insights', id: 'tab-keypoints' },
                { title: 'Conclusion', id: 'tab-conclusion' }
            ];
            
            let fullTextContent = "=== PLATOURY AI: ANALYSIS REPORT ===\n\n";
            let hasContent = false;
            tabs.forEach(tab => {
               const el = document.getElementById(tab.id);
               if (el && el.innerText.trim()) {
                   hasContent = true;
                   fullTextContent += `--- ${tab.title.toUpperCase()} ---\n\n`;
                   fullTextContent += el.innerText.trim() + "\n\n";
               }
            });

            if (!hasContent) return;

            const blob = new Blob([fullTextContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Platoury_Analysis_Report.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }
  }
  
  syncSettings(settings) {
      const typeSelect = document.getElementById('analysis-type');
      if (typeSelect && settings.type) {
         typeSelect.value = settings.type;
      }
  }

  updateDocumentView(docModel) {
    document.getElementById('word-count').textContent = docModel.wordCount + ' words';
    document.getElementById('btn-analyze').disabled = docModel.text.length === 0;
  }

  updateAnalysisView(analysisModel) {
    const badge = document.getElementById('status-badge');
    const loader = document.getElementById('loading-state');
    const tabSummary = document.getElementById('tab-summary');
    const tabFull = document.getElementById('tab-full');
    const tabKeypoints = document.getElementById('tab-keypoints');
    const tabConclusion = document.getElementById('tab-conclusion');
    const btnAnalyze = document.getElementById('btn-analyze');
    const resultsContainer = document.getElementById('results-container');
    const emptyState = document.getElementById('empty-state');
    const historyList = document.getElementById('history-list');
    
    // Update History Panel
    if (analysisModel.history && analysisModel.history.length > 0) {
        historyList.innerHTML = analysisModel.history.map(item => `
            <div class="history-item" data-id="${item.id}" style="padding: 1rem; border-radius: 8px; background: rgba(255,255,255,0.05); cursor: pointer; transition: background 0.2s; border: 1px solid rgba(255,255,255,0.05); display: flex; flex-direction: column; gap: 0.25rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; width: 100%;">
                    <div style="color: white; font-size: 0.9rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1;">${item.fileName || 'Document'}</div>
                    <button class="delete-history-item-btn" data-id="${item.id}" style="background: transparent; border: none; padding: 2px; color: #EF4444; opacity: 0.6; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: opacity 0.2s, transform 0.2s;" onmouseover="this.style.opacity='1'; this.style.transform='scale(1.15)';" onmouseout="this.style.opacity='0.6'; this.style.transform='scale(1)';">
                       <i data-lucide="trash-2" style="width: 14px; height: 14px; pointer-events: none;"></i>
                    </button>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); width: 100%;">
                    <span style="text-transform: capitalize;">${(item.analysisType || item.type || 'analyzer_general').replace('analyzer_', '').replace('_', ' ')}</span>
                    <span>${new Date(item.date).toLocaleDateString()}</span>
                </div>
            </div>
        `).join('');
        
        // Add click events to history items
        historyList.querySelectorAll('.history-item').forEach(itemEl => {
            itemEl.addEventListener('click', () => {
                const id = parseInt(itemEl.dataset.id, 10);
                this.controller.loadHistory(id);
                // Switch back to empty view if analysis text is somehow missing or just show tabs
            });
        });

        // Add delete events to individual history trash elements
        historyList.querySelectorAll('.delete-history-item-btn').forEach(delBtn => {
            delBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation(); // Stop triggering the card click load
                const id = parseInt(delBtn.dataset.id, 10);
                this.controller.deleteHistoryItem(id);
            });
        });

        if (window.lucide) window.lucide.createIcons();
    } else {
        historyList.innerHTML = '<div style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem; text-align: center;">No history yet.</div>';
    }

    const clearHistoryBtn = document.getElementById('clear-history-btn');
    if (clearHistoryBtn) {
        clearHistoryBtn.style.display = (analysisModel.history && analysisModel.history.length > 0) ? 'flex' : 'none';
    }
    
    // Status Badge
    badge.className = 'badge';
    badge.textContent = analysisModel.status;
    switch(analysisModel.status) {
      case 'READY': badge.classList.add('badge-ready'); break;
      case 'ANALYZING': badge.classList.add('badge-analyzing'); break;
      case 'COMPLETE': badge.classList.add('badge-complete'); break;
      case 'ERROR': badge.classList.add('badge-error'); break;
    }

    if (analysisModel.status === 'READY') {
      resultsContainer.style.display = 'none';
      if (emptyState) emptyState.style.display = 'flex';
    } else {
      resultsContainer.style.display = 'flex';
      resultsContainer.style.flexDirection = 'column';
      if (emptyState) emptyState.style.display = 'none';
    }

    if (analysisModel.status === 'ANALYZING') {
      loader.style.display = 'block';
      Array.from(document.querySelectorAll('.tab-content')).forEach(el => el.style.display = 'none');
      btnAnalyze.disabled = true;
    } else {
      loader.style.display = 'none';
      btnAnalyze.disabled = this.controller.docModel.text.length === 0;
      
      const activeTabId = document.querySelector('.tab-btn.active').dataset.tab;
      Array.from(document.querySelectorAll('.tab-content')).forEach(el => {
        el.style.display = el.id === activeTabId ? '' : 'none';
      });
      
      if (analysisModel.status === 'COMPLETE') {
          const rawSummary = analysisModel.results['Summary'] || '';
          const renderedSummary = window.marked ? window.marked.parse(rawSummary) : rawSummary;
          const renderedFull = window.marked ? window.marked.parse(analysisModel.results['Full Analysis'] || '') : analysisModel.results['Full Analysis'];
          const renderedKeypoints = window.marked ? window.marked.parse(analysisModel.results['Key Points'] || '') : analysisModel.results['Key Points'];
          const renderedConclusion = window.marked ? window.marked.parse(analysisModel.results['Conclusion'] || '') : analysisModel.results['Conclusion'];
          
          tabSummary.innerHTML = `
            <div style="margin-bottom: 1.5rem; display: flex; justify-content: flex-end;">
              <button id="btn-play-summary-analyzer" class="btn btn-outline" style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; padding: 0.5rem 1rem;">
                <i data-lucide="volume-2" style="width: 16px; height: 16px;"></i> <span id="play-summary-text-analyzer">Listen to Summary (Podcast Mode)</span>
              </button>
            </div>
            <div>${renderedSummary}</div>
          `;
          
          const playBtn = tabSummary.querySelector('#btn-play-summary-analyzer');
          const playBtnText = tabSummary.querySelector('#play-summary-text-analyzer');
          const playBtnIcon = tabSummary.querySelector('i');
          
          if (playBtn) {
            playBtn.addEventListener('click', () => {
              this.audioService.toggle(
                rawSummary,
                () => { // onPlay / onResume
                  playBtnText.innerText = 'Pause Listening';
                  playBtnIcon.setAttribute('data-lucide', 'pause');
                  window.lucide.createIcons();
                },
                () => { // onPause
                  playBtnText.innerText = 'Resume Listening';
                  playBtnIcon.setAttribute('data-lucide', 'play');
                  window.lucide.createIcons();
                },
                () => { // onEnd or onStop
                  playBtnText.innerText = 'Listen to Summary (Podcast Mode)';
                  playBtnIcon.setAttribute('data-lucide', 'volume-2');
                  window.lucide.createIcons();
                }
              );
            });
            window.lucide.createIcons();
          }

          tabFull.innerHTML = renderedFull;
          tabKeypoints.innerHTML = renderedKeypoints;
          tabConclusion.innerHTML = renderedConclusion;
      } else if (analysisModel.status === 'ERROR') {
          const tabElements = { 'tab-summary': tabSummary, 'tab-full': tabFull, 'tab-keypoints': tabKeypoints, 'tab-conclusion': tabConclusion };
          const tabs = ['tab-full', 'tab-summary', 'tab-keypoints', 'tab-conclusion'];
          tabs.forEach(t => tabElements[t].innerHTML = `<p style="color: #f87171;">Failed to generate analysis. Reason: ${analysisModel.errorMessage}</p>`);
      }
    }
  }
}
