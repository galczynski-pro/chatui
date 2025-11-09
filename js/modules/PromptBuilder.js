/**
 * Prompt Builder Module
 * Create, test, and optimize prompts for LLMs
 */

import { GeminiAPI } from '../core/GeminiAPI.js';
import { Storage } from '../core/Storage.js';

export class PromptBuilder {
  constructor() {
    this.api = new GeminiAPI();
    this.storage = new Storage();
    this.currentPrompt = null;
    this.templates = [];
  }

  /**
   * Load prompt templates
   * @returns {Promise<Array>} - Templates array
   */
  async loadTemplates() {
    try {
      const response = await fetch('/templates/prompts/index.json');
      this.templates = await response.json();
      return this.templates;
    } catch (error) {
      console.error('Failed to load templates:', error);
      return this.getDefaultTemplates();
    }
  }

  /**
   * Get default built-in templates
   * @returns {Array} - Default templates
   */
  getDefaultTemplates() {
    return [
      {
        id: 'code-review',
        name: 'Code Review',
        category: 'Code',
        template: 'Review this {{language}} code and provide:\n1. Code quality assessment\n2. Potential bugs\n3. Performance issues\n4. Security concerns\n5. Improvement suggestions\n\nCode:\n```{{language}}\n{{code}}\n```',
        variables: ['language', 'code']
      },
      {
        id: 'refactor',
        name: 'Refactor Code',
        category: 'Code',
        template: 'Refactor this {{language}} code to improve:\n- Readability\n- Performance\n- Maintainability\n\nOriginal Code:\n```{{language}}\n{{code}}\n```\n\nProvide the refactored code with explanations.',
        variables: ['language', 'code']
      },
      {
        id: 'unit-tests',
        name: 'Generate Unit Tests',
        category: 'Testing',
        template: 'Generate comprehensive unit tests for this {{language}} code using {{testFramework}}.\n\nCode:\n```{{language}}\n{{code}}\n```\n\nInclude:\n- Happy path tests\n- Edge cases\n- Error handling',
        variables: ['language', 'code', 'testFramework']
      },
      {
        id: 'explain-code',
        name: 'Explain Code',
        category: 'Documentation',
        template: 'Explain this {{language}} code in detail:\n\n```{{language}}\n{{code}}\n```\n\nInclude:\n1. What it does\n2. How it works\n3. Key concepts used\n4. Potential use cases',
        variables: ['language', 'code']
      },
      {
        id: 'optimize',
        name: 'Optimize Code',
        category: 'Performance',
        template: 'Optimize this {{language}} code for {{optimization}}.\n\nCurrent Code:\n```{{language}}\n{{code}}\n```\n\nProvide optimized version with benchmarks if applicable.',
        variables: ['language', 'code', 'optimization']
      },
      {
        id: 'convert-language',
        name: 'Convert Language',
        category: 'Conversion',
        template: 'Convert this {{sourceLanguage}} code to {{targetLanguage}}:\n\n```{{sourceLanguage}}\n{{code}}\n```\n\nMaintain the same functionality and add appropriate comments.',
        variables: ['sourceLanguage', 'targetLanguage', 'code']
      },
      {
        id: 'architecture',
        name: 'Architecture Design',
        category: 'Design',
        template: 'Design a {{architectureType}} architecture for:\n\n**Requirements:**\n{{requirements}}\n\n**Constraints:**\n{{constraints}}\n\nProvide:\n1. Architecture diagram (Mermaid)\n2. Component descriptions\n3. Data flow\n4. Technology recommendations',
        variables: ['architectureType', 'requirements', 'constraints']
      },
      {
        id: 'api-design',
        name: 'API Design',
        category: 'Design',
        template: 'Design a RESTful API for:\n\n**Purpose:** {{purpose}}\n**Resources:** {{resources}}\n\nProvide:\n1. Endpoint definitions\n2. Request/Response schemas\n3. Authentication strategy\n4. Error handling',
        variables: ['purpose', 'resources']
      }
    ];
  }

  /**
   * Build prompt from template
   * @param {string} templateId - Template ID
   * @param {object} variables - Variable values
   * @returns {string} - Built prompt
   */
  buildPrompt(templateId, variables = {}) {
    const template = this.templates.find(t => t.id === templateId);
    if (!template) {
      throw new Error(`Template not found: ${templateId}`);
    }

    let prompt = template.template;

    // Replace variables
    for (const [key, value] of Object.entries(variables)) {
      const regex = new RegExp(`{{${key}}}`, 'g');
      prompt = prompt.replace(regex, value);
    }

    this.currentPrompt = {
      template: template.id,
      variables,
      prompt,
      timestamp: Date.now()
    };

    return prompt;
  }

  /**
   * Test prompt with multiple variations
   * @param {string} basePrompt - Base prompt
   * @param {Array} variations - Array of variation strings
   * @returns {Promise<Array>} - Results for each variation
   */
  async testVariations(basePrompt, variations) {
    const results = [];

    for (const variation of variations) {
      const prompt = basePrompt + '\n\n' + variation;

      try {
        const response = await this.api.send(prompt);
        results.push({
          variation,
          response,
          success: true,
          tokens: this.api.estimateTokens(response),
          timestamp: Date.now()
        });
      } catch (error) {
        results.push({
          variation,
          error: error.message,
          success: false,
          timestamp: Date.now()
        });
      }

      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    return results;
  }

  /**
   * Optimize prompt for token efficiency
   * @param {string} prompt - Prompt to optimize
   * @returns {Promise<string>} - Optimized prompt
   */
  async optimizePrompt(prompt) {
    const optimizationPrompt = `Optimize this prompt to be more concise while maintaining clarity and effectiveness:

Original Prompt:
"""
${prompt}
"""

Provide ONLY the optimized prompt, no explanations.`;

    try {
      return await this.api.send(optimizationPrompt, { temperature: 0.3 });
    } catch (error) {
      console.error('Prompt optimization error:', error);
      return prompt;
    }
  }

  /**
   * A/B test two prompts
   * @param {string} promptA - First prompt
   * @param {string} promptB - Second prompt
   * @param {string} testInput - Test input
   * @returns {Promise<object>} - Comparison results
   */
  async abTest(promptA, promptB, testInput = '') {
    const fullPromptA = promptA + (testInput ? '\n\n' + testInput : '');
    const fullPromptB = promptB + (testInput ? '\n\n' + testInput : '');

    const [resultA, resultB] = await Promise.all([
      this.testSinglePrompt(fullPromptA),
      this.testSinglePrompt(fullPromptB)
    ]);

    return {
      promptA: {
        prompt: promptA,
        ...resultA
      },
      promptB: {
        prompt: promptB,
        ...resultB
      },
      comparison: {
        tokenDifference: resultA.tokens - resultB.tokens,
        responseLengthDifference: resultA.response.length - resultB.response.length
      }
    };
  }

  /**
   * Test single prompt
   * @param {string} prompt - Prompt to test
   * @returns {Promise<object>} - Test results
   */
  async testSinglePrompt(prompt) {
    const startTime = Date.now();

    try {
      const response = await this.api.send(prompt);
      const endTime = Date.now();

      return {
        response,
        tokens: this.api.estimateTokens(response),
        promptTokens: this.api.estimateTokens(prompt),
        duration: endTime - startTime,
        success: true
      };
    } catch (error) {
      return {
        error: error.message,
        success: false,
        duration: Date.now() - startTime
      };
    }
  }

  /**
   * Save custom prompt template
   * @param {object} template - Template object
   * @returns {Promise<number>} - Saved template ID
   */
  async saveTemplate(template) {
    return await this.storage.save('prompts', template);
  }

  /**
   * Load saved templates from storage
   * @returns {Promise<Array>} - Saved templates
   */
  async loadSavedTemplates() {
    return await this.storage.getAll('prompts');
  }

  /**
   * Export prompt as JSON
   * @param {object} prompt - Prompt data
   * @returns {string} - JSON string
   */
  exportPrompt(prompt) {
    return JSON.stringify(prompt, null, 2);
  }

  /**
   * Import prompt from JSON
   * @param {string} json - JSON string
   * @returns {object} - Parsed prompt
   */
  importPrompt(json) {
    try {
      return JSON.parse(json);
    } catch (error) {
      throw new Error('Invalid prompt JSON');
    }
  }
}

export default PromptBuilder;
