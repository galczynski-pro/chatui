/**
 * Syntax Highlighting Utility
 * Lightweight syntax highlighter (Prism.js wrapper + custom)
 */

export class SyntaxHighlight {
  /**
   * Highlight code with Prism.js (if available)
   * @param {string} code - Code to highlight
   * @param {string} language - Programming language
   * @returns {string} - Highlighted HTML
   */
  static highlight(code, language = 'javascript') {
    // Check if Prism.js is available
    if (typeof Prism !== 'undefined' && Prism.languages[language]) {
      const grammar = Prism.languages[language];
      return Prism.highlight(code, grammar, language);
    }

    // Fallback to basic highlighting
    return this.basicHighlight(code, language);
  }

  /**
   * Basic syntax highlighting (fallback)
   * @param {string} code - Code to highlight
   * @param {string} language - Programming language
   * @returns {string} - Highlighted HTML
   */
  static basicHighlight(code, language) {
    const patterns = {
      // Keywords
      keyword: /\b(const|let|var|function|class|if|else|for|while|return|import|export|async|await|try|catch|new|this|super|extends|static|public|private|protected|def|lambda|yield|pass|raise|with|as|from|in|is|not|and|or|null|undefined|true|false|None|True|False)\b/g,

      // Strings
      string: /(["'`])(?:(?=(\\?))\2.)*?\1/g,

      // Comments
      comment: /(\/\/.*$|\/\*[\s\S]*?\*\/|#.*$)/gm,

      // Numbers
      number: /\b\d+\.?\d*\b/g,

      // Functions
      function: /\b([a-zA-Z_]\w*)\s*\(/g,
    };

    let highlighted = this.escapeHTML(code);

    // Apply highlighting
    highlighted = highlighted.replace(patterns.comment, '<span class="token comment">$1</span>');
    highlighted = highlighted.replace(patterns.string, '<span class="token string">$1</span>');
    highlighted = highlighted.replace(patterns.number, '<span class="token number">$&</span>');
    highlighted = highlighted.replace(patterns.keyword, '<span class="token keyword">$&</span>');
    highlighted = highlighted.replace(patterns.function, '<span class="token function">$1</span>(');

    return highlighted;
  }

  /**
   * Add line numbers to code
   * @param {string} code - Code text
   * @param {number} startLine - Starting line number
   * @returns {string} - HTML with line numbers
   */
  static addLineNumbers(code, startLine = 1) {
    const lines = code.split('\n');

    return lines.map((line, index) => {
      const lineNum = startLine + index;
      return `<div class="code-line"><span class="line-number">${lineNum}</span><span class="line-content">${line}</span></div>`;
    }).join('');
  }

  /**
   * Create code block with header
   * @param {string} code - Code content
   * @param {string} language - Programming language
   * @param {object} options - {filename, showCopy, showDownload}
   * @returns {string} - Complete code block HTML
   */
  static createCodeBlock(code, language = 'javascript', options = {}) {
    const highlighted = this.highlight(code, language);
    const filename = options.filename || `code.${this.getExtension(language)}`;

    const actions = [];
    if (options.showCopy !== false) {
      actions.push('<button class="btn btn-sm btn-icon copy-code" title="Copy"><i class="fas fa-copy"></i></button>');
    }
    if (options.showDownload) {
      actions.push('<button class="btn btn-sm btn-icon download-code" title="Download"><i class="fas fa-download"></i></button>');
    }

    return `
      <div class="code-container" data-language="${language}" data-filename="${filename}">
        <div class="code-header">
          <span class="code-language">${language}</span>
          <div class="code-actions">${actions.join('')}</div>
        </div>
        <div class="code-content">
          <pre><code class="language-${language}">${highlighted}</code></pre>
        </div>
      </div>
    `;
  }

  /**
   * Get file extension for language
   * @param {string} language - Programming language
   * @returns {string} - File extension
   */
  static getExtension(language) {
    const extensions = {
      javascript: 'js',
      typescript: 'ts',
      python: 'py',
      java: 'java',
      cpp: 'cpp',
      csharp: 'cs',
      go: 'go',
      rust: 'rs',
      php: 'php',
      ruby: 'rb',
      swift: 'swift',
      kotlin: 'kt',
      sql: 'sql',
      html: 'html',
      css: 'css',
      json: 'json',
      xml: 'xml',
      yaml: 'yml',
      markdown: 'md',
      shell: 'sh'
    };

    return extensions[language.toLowerCase()] || 'txt';
  }

  /**
   * Escape HTML
   * @param {string} text - Text to escape
   * @returns {string} - Escaped text
   */
  static escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Load Prism.js dynamically
   * @returns {Promise<void>}
   */
  static async loadPrism() {
    if (typeof Prism !== 'undefined') {
      return; // Already loaded
    }

    return new Promise((resolve, reject) => {
      // Load CSS
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = '/prism/prism.css';
      document.head.appendChild(css);

      // Load JS
      const script = document.createElement('script');
      script.src = '/prism/prism.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
}

export default SyntaxHighlight;
