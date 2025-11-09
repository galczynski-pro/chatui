/**
 * Diff Viewer Utility
 * Compare code versions and display differences
 */

export class DiffViewer {
  /**
   * Create diff between two texts
   * @param {string} oldText - Original text
   * @param {string} newText - Modified text
   * @returns {Array} - Array of diff lines
   */
  static createDiff(oldText, newText) {
    const oldLines = oldText.split('\n');
    const newLines = newText.split('\n');

    const diff = [];
    let i = 0, j = 0;

    while (i < oldLines.length || j < newLines.length) {
      if (i >= oldLines.length) {
        diff.push({ type: 'added', content: newLines[j], lineNew: j + 1 });
        j++;
      } else if (j >= newLines.length) {
        diff.push({ type: 'removed', content: oldLines[i], lineOld: i + 1 });
        i++;
      } else if (oldLines[i] === newLines[j]) {
        diff.push({
          type: 'unchanged',
          content: oldLines[i],
          lineOld: i + 1,
          lineNew: j + 1
        });
        i++;
        j++;
      } else {
        // Simple diff: check if next lines match
        if (oldLines[i + 1] === newLines[j]) {
          diff.push({ type: 'added', content: newLines[j], lineNew: j + 1 });
          j++;
        } else if (oldLines[i] === newLines[j + 1]) {
          diff.push({ type: 'removed', content: oldLines[i], lineOld: i + 1 });
          i++;
        } else {
          diff.push({ type: 'removed', content: oldLines[i], lineOld: i + 1 });
          diff.push({ type: 'added', content: newLines[j], lineNew: j + 1 });
          i++;
          j++;
        }
      }
    }

    return diff;
  }

  /**
   * Render diff as HTML
   * @param {Array} diff - Diff array from createDiff
   * @returns {string} - HTML string
   */
  static renderHTML(diff) {
    const lines = diff.map(line => {
      const lineNum = line.lineOld || line.lineNew || '';
      const cssClass = `diff-line ${line.type}`;

      let prefix = ' ';
      if (line.type === 'added') prefix = '+';
      if (line.type === 'removed') prefix = '-';

      return `
        <div class="${cssClass}">
          <span class="diff-line-num">${lineNum}</span>
          <span class="diff-prefix">${prefix}</span>
          <span class="diff-content">${this.escapeHTML(line.content)}</span>
        </div>
      `;
    });

    return `<div class="diff-container">${lines.join('')}</div>`;
  }

  /**
   * Render side-by-side diff
   * @param {string} oldText - Original text
   * @param {string} newText - Modified text
   * @returns {string} - HTML string
   */
  static renderSideBySide(oldText, newText) {
    const oldLines = oldText.split('\n');
    const newLines = newText.split('\n');
    const maxLines = Math.max(oldLines.length, newLines.length);

    const rows = [];

    for (let i = 0; i < maxLines; i++) {
      const oldLine = oldLines[i] || '';
      const newLine = newLines[i] || '';

      const isDifferent = oldLine !== newLine;
      const className = isDifferent ? 'diff-changed' : 'diff-unchanged';

      rows.push(`
        <div class="diff-row ${className}">
          <div class="diff-old">
            <span class="line-num">${i + 1}</span>
            <code>${this.escapeHTML(oldLine)}</code>
          </div>
          <div class="diff-new">
            <span class="line-num">${i + 1}</span>
            <code>${this.escapeHTML(newLine)}</code>
          </div>
        </div>
      `);
    }

    return `
      <div class="diff-side-by-side">
        <div class="diff-header">
          <div class="diff-old-header">Before</div>
          <div class="diff-new-header">After</div>
        </div>
        ${rows.join('')}
      </div>
    `;
  }

  /**
   * Calculate diff statistics
   * @param {Array} diff - Diff array
   * @returns {object} - {added, removed, unchanged}
   */
  static getStats(diff) {
    const stats = {
      added: 0,
      removed: 0,
      unchanged: 0
    };

    diff.forEach(line => {
      stats[line.type]++;
    });

    return stats;
  }

  /**
   * Escape HTML special characters
   * @param {string} text - Text to escape
   * @returns {string} - Escaped text
   */
  static escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Create unified diff format (like git diff)
   * @param {string} oldText - Original text
   * @param {string} newText - Modified text
   * @param {string} filename - File name
   * @returns {string} - Unified diff
   */
  static createUnifiedDiff(oldText, newText, filename = 'file.txt') {
    const diff = this.createDiff(oldText, newText);
    const lines = [];

    lines.push(`--- a/${filename}`);
    lines.push(`+++ b/${filename}`);
    lines.push(`@@ -1,${oldText.split('\n').length} +1,${newText.split('\n').length} @@`);

    diff.forEach(line => {
      let prefix = ' ';
      if (line.type === 'added') prefix = '+';
      if (line.type === 'removed') prefix = '-';

      lines.push(prefix + line.content);
    });

    return lines.join('\n');
  }
}

export default DiffViewer;
