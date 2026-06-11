export class FileService {
  static async readFile(file) {
    if (!file) throw new Error("No file selected.");
    
    const extension = file.name.split('.').pop().toLowerCase();
    
    if (['txt', 'md', 'csv'].includes(extension)) {
      return this.readAsText(file);
    } else if (extension === 'pdf') {
      return this.readAsPdf(file);
    } else if (['docx', 'doc'].includes(extension)) {
      return this.readAsDocx(file);
    } else {
      throw new Error(`Unsupported file type: .${extension}`);
    }
  }

  static readAsText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  }

  static async readAsPdf(file) {
    if (typeof window.pdfjsLib === 'undefined') {
      throw new Error("PDF.js library not loaded.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument(arrayBuffer).promise;
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += pageText + '\n\n';
    }
    return fullText;
  }

  static async readAsDocx(file) {
    if (typeof window.mammoth === 'undefined') {
      throw new Error("mammoth.js library not loaded.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const result = await window.mammoth.extractRawText({ arrayBuffer: arrayBuffer });
    return result.value;
  }
}
