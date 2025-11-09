/**
 * File Handler Utilities
 * Upload, download, parse files
 */

export class FileHandler {
  /**
   * Read file as text
   * @param {File} file - File object
   * @returns {Promise<string>} - File contents
   */
  static async readAsText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  }

  /**
   * Read multiple files
   * @param {FileList} files - Multiple files
   * @returns {Promise<Array>} - Array of {name, content, size}
   */
  static async readMultiple(files) {
    const results = [];

    for (const file of files) {
      try {
        const content = await this.readAsText(file);
        results.push({
          name: file.name,
          content,
          size: file.size,
          type: file.type,
          extension: this.getExtension(file.name)
        });
      } catch (error) {
        console.error(`Error reading ${file.name}:`, error);
      }
    }

    return results;
  }

  /**
   * Download text as file
   * @param {string} filename - File name
   * @param {string} content - File content
   * @param {string} mimeType - MIME type
   */
  static download(filename, content, mimeType = 'text/plain') {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = filename;
    a.style.display = 'none';

    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Copy text to clipboard
   * @param {string} text - Text to copy
   * @returns {Promise<boolean>} - Success
   */
  static async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Fallback for older browsers
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        return true;
      } catch (fallbackError) {
        console.error('Clipboard copy failed:', fallbackError);
        return false;
      }
    }
  }

  /**
   * Get file extension
   * @param {string} filename - File name
   * @returns {string} - Extension (lowercase, no dot)
   */
  static getExtension(filename) {
    const parts = filename.split('.');
    return parts.length > 1 ? parts.pop().toLowerCase() : '';
  }

  /**
   * Check if file is code file
   * @param {string} filename - File name
   * @returns {boolean} - True if code file
   */
  static isCodeFile(filename) {
    const codeExtensions = [
      'js', 'jsx', 'ts', 'tsx', 'py', 'java', 'cpp', 'c', 'h', 'cs',
      'go', 'rs', 'php', 'rb', 'swift', 'kt', 'scala', 'sh', 'sql',
      'html', 'css', 'scss', 'sass', 'json', 'xml', 'yaml', 'yml',
      'md', 'txt', 'env', 'config'
    ];

    const ext = this.getExtension(filename);
    return codeExtensions.includes(ext);
  }

  /**
   * Format file size
   * @param {number} bytes - Size in bytes
   * @returns {string} - Formatted size
   */
  static formatSize(bytes) {
    if (bytes === 0) return '0 B';

    const units = ['B', 'KB', 'MB', 'GB'];
    const k = 1024;
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + units[i];
  }

  /**
   * Create file input element
   * @param {object} options - Options {accept, multiple, onChange}
   * @returns {HTMLInputElement} - File input element
   */
  static createFileInput(options = {}) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = options.accept || '*';
    input.multiple = options.multiple || false;
    input.style.display = 'none';

    if (options.onChange) {
      input.addEventListener('change', options.onChange);
    }

    return input;
  }

  /**
   * Trigger file selection dialog
   * @param {object} options - Options
   * @returns {Promise<FileList>} - Selected files
   */
  static async selectFiles(options = {}) {
    return new Promise((resolve) => {
      const input = this.createFileInput({
        ...options,
        onChange: (e) => {
          resolve(e.target.files);
          input.remove();
        }
      });

      document.body.appendChild(input);
      input.click();
    });
  }

  /**
   * Export data as JSON file
   * @param {string} filename - File name
   * @param {object} data - Data to export
   */
  static exportJSON(filename, data) {
    const json = JSON.stringify(data, null, 2);
    this.download(filename, json, 'application/json');
  }

  /**
   * Export data as CSV
   * @param {string} filename - File name
   * @param {Array} data - Array of objects
   */
  static exportCSV(filename, data) {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header];
          const escaped = String(value).replace(/"/g, '""');
          return `"${escaped}"`;
        }).join(',')
      )
    ];

    this.download(filename, csvRows.join('\n'), 'text/csv');
  }
}

export default FileHandler;
