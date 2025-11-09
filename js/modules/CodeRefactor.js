/**
 * Code Refactor Module
 * Advanced code refactoring and transformation
 */

import { GeminiAPI } from '../core/GeminiAPI.js';
import { CodeParser } from '../utils/CodeParser.js';
import { DiffViewer } from '../utils/DiffViewer.js';

export class CodeRefactor {
  constructor() {
    this.api = new GeminiAPI();
  }

  /**
   * Refactor code with specific improvements
   * @param {string} code - Original code
   * @param {string} language - Programming language
   * @param {Array} improvements - Array of improvement types
   * @returns {Promise<object>} - Refactored code and diff
   */
  async refactor(code, language, improvements = ['readability', 'performance']) {
    const improvementList = improvements.join(', ');

    const prompt = `Refactor this ${language} code focusing on: ${improvementList}

Original Code:
\`\`\`${language}
${code}
\`\`\`

Provide:
1. Refactored code (in code block)
2. List of changes made
3. Explanation of improvements

Format: Return refactored code first, then explanations.`;

    try {
      const response = await this.api.send(prompt, { temperature: 0.4 });

      const codeBlocks = CodeParser.extractCodeBlocks(response);
      const refactoredCode = codeBlocks.length > 0 ? codeBlocks[0].code : code;

      const diff = DiffViewer.createDiff(code, refactoredCode);
      const stats = DiffViewer.getStats(diff);

      return {
        original: code,
        refactored: refactoredCode,
        diff,
        stats,
        explanation: response,
        language
      };
    } catch (error) {
      console.error('Refactoring error:', error);
      throw error;
    }
  }

  /**
   * Extract function/method
   * @param {string} code - Original code
   * @param {string} selection - Selected code to extract
   * @param {string} functionName - New function name
   * @param {string} language - Programming language
   * @returns {Promise<object>} - Refactored code
   */
  async extractFunction(code, selection, functionName, language) {
    const prompt = `Extract this selected code into a function named "${functionName}" in ${language}:

Original Code:
\`\`\`${language}
${code}
\`\`\`

Code to Extract:
\`\`\`${language}
${selection}
\`\`\`

Provide the refactored code with the extracted function.`;

    try {
      const response = await this.api.send(prompt, { temperature: 0.3 });
      const codeBlocks = CodeParser.extractCodeBlocks(response);
      const refactoredCode = codeBlocks.length > 0 ? codeBlocks[0].code : code;

      return {
        original: code,
        refactored: refactoredCode,
        extractedFunction: functionName
      };
    } catch (error) {
      console.error('Extract function error:', error);
      throw error;
    }
  }

  /**
   * Rename variable/function throughout code
   * @param {string} code - Original code
   * @param {string} oldName - Current name
   * @param {string} newName - New name
   * @param {string} language - Programming language
   * @returns {object} - Refactored code
   */
  renameSymbol(code, oldName, newName, language) {
    // Smart rename (respects word boundaries)
    const regex = new RegExp(`\\b${oldName}\\b`, 'g');
    const refactored = code.replace(regex, newName);

    const changes = (code.match(regex) || []).length;

    return {
      original: code,
      refactored,
      changes,
      oldName,
      newName
    };
  }

  /**
   * Inline function/variable
   * @param {string} code - Original code
   * @param {string} symbolName - Symbol to inline
   * @param {string} language - Programming language
   * @returns {Promise<object>} - Refactored code
   */
  async inlineSymbol(code, symbolName, language) {
    const prompt = `Inline the function/variable "${symbolName}" in this ${language} code:

\`\`\`${language}
${code}
\`\`\`

Replace all usages with the actual implementation.`;

    try {
      const response = await this.api.send(prompt, { temperature: 0.2 });
      const codeBlocks = CodeParser.extractCodeBlocks(response);
      const refactoredCode = codeBlocks.length > 0 ? codeBlocks[0].code : code;

      return {
        original: code,
        refactored: refactoredCode,
        inlinedSymbol: symbolName
      };
    } catch (error) {
      console.error('Inline symbol error:', error);
      throw error;
    }
  }

  /**
   * Convert code to design pattern
   * @param {string} code - Original code
   * @param {string} pattern - Design pattern name
   * @param {string} language - Programming language
   * @returns {Promise<object>} - Refactored code
   */
  async applyDesignPattern(code, pattern, language) {
    const prompt = `Refactor this ${language} code to use the ${pattern} design pattern:

\`\`\`${language}
${code}
\`\`\`

Provide:
1. Refactored code implementing the pattern
2. Explanation of how the pattern is applied
3. Benefits of this refactoring`;

    try {
      const response = await this.api.send(prompt, { temperature: 0.4 });
      const codeBlocks = CodeParser.extractCodeBlocks(response);
      const refactoredCode = codeBlocks.length > 0 ? codeBlocks[0].code : code;

      return {
        original: code,
        refactored: refactoredCode,
        pattern,
        explanation: response
      };
    } catch (error) {
      console.error('Apply design pattern error:', error);
      throw error;
    }
  }

  /**
   * Modernize code (update to latest language features)
   * @param {string} code - Legacy code
   * @param {string} language - Programming language
   * @param {string} targetVersion - Target language version
   * @returns {Promise<object>} - Modernized code
   */
  async modernize(code, language, targetVersion) {
    const prompt = `Modernize this ${language} code to ${targetVersion} using latest features:

\`\`\`${language}
${code}
\`\`\`

Use modern syntax:
- Arrow functions (JS)
- Async/await
- Destructuring
- Spread operators
- Latest APIs

Provide modernized code with explanations.`;

    try {
      const response = await this.api.send(prompt, { temperature: 0.4 });
      const codeBlocks = CodeParser.extractCodeBlocks(response);
      const modernizedCode = codeBlocks.length > 0 ? codeBlocks[0].code : code;

      return {
        original: code,
        modernized: modernizedCode,
        targetVersion,
        explanation: response
      };
    } catch (error) {
      console.error('Modernize error:', error);
      throw error;
    }
  }

  /**
   * Split large file into modules
   * @param {string} code - Large file code
   * @param {string} language - Programming language
   * @returns {Promise<Array>} - Array of module files
   */
  async splitIntoModules(code, language) {
    const prompt = `Split this large ${language} file into logical modules:

\`\`\`${language}
${code}
\`\`\`

Create separate modules based on:
- Functionality
- Cohesion
- Single Responsibility Principle

Provide each module as a separate code block with filename.`;

    try {
      const response = await this.api.send(prompt, { temperature: 0.4, maxTokens: 3000 });
      const codeBlocks = CodeParser.extractCodeBlocks(response);

      return codeBlocks.map((block, index) => ({
        filename: `module${index + 1}.${CodeParser.detectLanguage(block.code)}`,
        code: block.code,
        language: block.language
      }));
    } catch (error) {
      console.error('Split modules error:', error);
      throw error;
    }
  }
}

export default CodeRefactor;
