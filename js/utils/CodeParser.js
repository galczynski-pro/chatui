/**
 * Code Parser Utilities
 * Extract code blocks, detect languages, analyze structure
 */

export class CodeParser {
  /**
   * Extract code blocks from markdown-style text
   * @param {string} text - Text containing code blocks
   * @returns {Array} - Array of {language, code, index}
   */
  static extractCodeBlocks(text) {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const blocks = [];
    let match;

    while ((match = codeBlockRegex.exec(text)) !== null) {
      blocks.push({
        language: match[1] || 'plaintext',
        code: match[2].trim(),
        index: match.index,
        fullMatch: match[0]
      });
    }

    return blocks;
  }

  /**
   * Detect programming language from code content
   * @param {string} code - Code to analyze
   * @returns {string} - Detected language
   */
  static detectLanguage(code) {
    const patterns = {
      javascript: [/^import .+ from/, /^const .+ =/, /function\s+\w+/, /=>/],
      python: [/^import /, /^def \w+/, /^class \w+/, /__init__/],
      java: [/public class/, /private void/, /System\.out\.println/],
      cpp: [/#include </, /using namespace/, /std::/],
      csharp: [/using System/, /namespace /, /public class/],
      go: [/^package /, /func \w+/, /import \(/],
      rust: [/^use /, /fn \w+/, /let mut/],
      php: [/<\?php/, /\$\w+ =/, /function \w+/],
      ruby: [/^require /, /^class \w+/, /def \w+/],
      sql: [/SELECT .+ FROM/, /INSERT INTO/, /CREATE TABLE/]
    };

    for (const [lang, regexes] of Object.entries(patterns)) {
      if (regexes.some(regex => regex.test(code))) {
        return lang;
      }
    }

    return 'plaintext';
  }

  /**
   * Extract function/method definitions
   * @param {string} code - Code to parse
   * @param {string} language - Programming language
   * @returns {Array} - Array of function info
   */
  static extractFunctions(code, language = 'javascript') {
    const functions = [];

    const patterns = {
      javascript: /(?:function\s+(\w+)|const\s+(\w+)\s*=.*?(?:function|\(.*?\)\s*=>))/g,
      python: /def\s+(\w+)\s*\(/g,
      java: /(?:public|private|protected)?\s+\w+\s+(\w+)\s*\(/g,
      php: /function\s+(\w+)\s*\(/g
    };

    const pattern = patterns[language] || patterns.javascript;
    let match;

    while ((match = pattern.exec(code)) !== null) {
      const name = match[1] || match[2];
      if (name) {
        functions.push({
          name,
          index: match.index,
          line: code.substring(0, match.index).split('\n').length
        });
      }
    }

    return functions;
  }

  /**
   * Count lines of code (excluding comments and blanks)
   * @param {string} code - Code to analyze
   * @returns {object} - {total, code, comments, blank}
   */
  static countLines(code) {
    const lines = code.split('\n');
    let codeLines = 0;
    let commentLines = 0;
    let blankLines = 0;

    let inBlockComment = false;

    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed.length === 0) {
        blankLines++;
        continue;
      }

      // Block comments
      if (trimmed.startsWith('/*') || trimmed.startsWith('"""') || trimmed.startsWith("'''")) {
        inBlockComment = true;
        commentLines++;
        if (trimmed.endsWith('*/') || trimmed.endsWith('"""') || trimmed.endsWith("'''")) {
          inBlockComment = false;
        }
        continue;
      }

      if (inBlockComment) {
        commentLines++;
        if (trimmed.endsWith('*/') || trimmed.endsWith('"""') || trimmed.endsWith("'''")) {
          inBlockComment = false;
        }
        continue;
      }

      // Single line comments
      if (trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('--')) {
        commentLines++;
        continue;
      }

      codeLines++;
    }

    return {
      total: lines.length,
      code: codeLines,
      comments: commentLines,
      blank: blankLines
    };
  }

  /**
   * Format code with basic indentation
   * @param {string} code - Code to format
   * @param {number} tabSize - Tab size (default 2)
   * @returns {string} - Formatted code
   */
  static formatIndentation(code, tabSize = 2) {
    const lines = code.split('\n');
    let indentLevel = 0;
    const formatted = [];

    for (let line of lines) {
      const trimmed = line.trim();

      // Decrease indent for closing brackets
      if (/^[}\])]/.test(trimmed)) {
        indentLevel = Math.max(0, indentLevel - 1);
      }

      // Add indentation
      formatted.push(' '.repeat(indentLevel * tabSize) + trimmed);

      // Increase indent for opening brackets
      if (/[{[\(]\s*$/.test(trimmed)) {
        indentLevel++;
      }
    }

    return formatted.join('\n');
  }

  /**
   * Extract imports/dependencies
   * @param {string} code - Code to parse
   * @param {string} language - Programming language
   * @returns {Array} - Array of import statements
   */
  static extractImports(code, language = 'javascript') {
    const imports = [];

    const patterns = {
      javascript: /import\s+.*?from\s+['"](.+?)['"]/g,
      python: /(?:import|from)\s+([\w.]+)/g,
      java: /import\s+([\w.]+);/g,
      go: /import\s+(?:\([\s\S]*?\)|"(.+?)")/g
    };

    const pattern = patterns[language];
    if (!pattern) return imports;

    let match;
    while ((match = pattern.exec(code)) !== null) {
      imports.push(match[1]);
    }

    return imports;
  }
}

export default CodeParser;
