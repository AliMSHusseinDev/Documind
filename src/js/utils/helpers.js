export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const getWordCount = (text) => {
  if (!text) return 0;
  return text.trim().split(/\s+/).length;
};

export const getCharCount = (text) => {
  if (!text) return 0;
  return text.length;
};

export const formatDate = (isoString) => {
  const d = new Date(isoString);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' });
};
