export class AudioService {
  constructor() {
    this.synth = window.speechSynthesis;
    this.currentUtterance = null;
    this.currentText = '';
    
    // Pre-load voices (browsers load them asynchronously)
    if (this.synth && this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = this._loadVoices.bind(this);
    }
    this._loadVoices();
  }

  _loadVoices() {
    this.voices = this.synth.getVoices();
  }

  _getFemaleVoice() {
    if (!this.voices || this.voices.length === 0) {
      this._loadVoices();
    }
    
    // Try to find a female voice based on common names and keywords
    const femaleKeywords = ['female', 'woman', 'girl', 'zira', 'samantha', 'victoria', 'karen', 'moira', 'tessa'];
    let selectedVoice = this.voices.find(v => 
      femaleKeywords.some(keyword => v.name.toLowerCase().includes(keyword))
    );
    
    // Fallback: Just pick the first English voice if no explicit female voice is found
    if (!selectedVoice && this.voices.length > 0) {
      selectedVoice = this.voices.find(v => v.lang.startsWith('en')) || this.voices[0];
    }
    
    return selectedVoice;
  }

  cancel() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
      this.currentText = '';
    }
  }

  toggle(text, onPlayCallback, onPauseCallback, onEndCallback) {
    if (!this.synth) return;

    // Strip markdown formatting characters
    const cleanText = text.replace(/[#*_~`>\[\]]/g, '').replace(/===SPLIT===/g, '');

    // If a new text is provided (e.g. analyzed a new document), start fresh
    if (this.currentText !== cleanText) {
      this.cancel();
      this.currentText = cleanText;
      
      this.currentUtterance = new SpeechSynthesisUtterance(cleanText);
      this.currentUtterance.voice = this._getFemaleVoice();
      this.currentUtterance.rate = 1.0;
      this.currentUtterance.pitch = 1.1;

      this.currentUtterance.onend = () => {
        this.currentUtterance = null;
        if (onEndCallback) onEndCallback();
      };

      this.currentUtterance.onerror = () => {
        this.currentUtterance = null;
        if (onEndCallback) onEndCallback();
      };

      if (onPlayCallback) onPlayCallback();
      this.synth.speak(this.currentUtterance);
      return;
    }

    // Toggle logic for the same document
    if (this.synth.speaking) {
      if (this.synth.paused) {
        // It was paused, so resume
        this.synth.resume();
        if (onPlayCallback) onPlayCallback();
      } else {
        // It is speaking, so pause
        this.synth.pause();
        if (onPauseCallback) onPauseCallback();
      }
    } else {
      // Finished previously, start again
      this.currentUtterance = new SpeechSynthesisUtterance(cleanText);
      this.currentUtterance.voice = this._getFemaleVoice();
      this.currentUtterance.rate = 1.0;
      this.currentUtterance.pitch = 1.1;

      this.currentUtterance.onend = () => {
        this.currentUtterance = null;
        if (onEndCallback) onEndCallback();
      };

      if (onPlayCallback) onPlayCallback();
      this.synth.speak(this.currentUtterance);
    }
  }
}
