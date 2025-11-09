/**
 * Gemini API Integration - Secure Backend Proxy Version
 * Handles all communication with Google Gemini API
 */

export class GeminiAPI {
  constructor(config = {}) {
    this.apiEndpoint = config.apiEndpoint || '/api/gemini';
    this.model = config.model || 'gemini-1.5-flash';
    this.temperature = config.temperature || 0.7;
    this.maxTokens = config.maxTokens || 4096;
  }

  /**
   * Send a prompt to Gemini API
   * @param {string} prompt - The user prompt
   * @param {object} options - Additional options
   * @returns {Promise<string>} - AI response
   */
  async send(prompt, options = {}) {
    try {
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: String(prompt),
          model: options.model || this.model,
          temperature: options.temperature || this.temperature,
          maxTokens: options.maxTokens || this.maxTokens,
          systemPrompt: options.systemPrompt || null
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.text || data.response || 'No response received';
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw error;
    }
  }

  /**
   * Send multi-turn conversation
   * @param {Array} messages - Array of {role, content} messages
   * @param {object} options - Additional options
   * @returns {Promise<string>} - AI response
   */
  async chat(messages, options = {}) {
    try {
      const response = await fetch(`${this.apiEndpoint}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages,
          model: options.model || this.model,
          temperature: options.temperature || this.temperature,
          maxTokens: options.maxTokens || this.maxTokens
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.text || data.response || 'No response received';
    } catch (error) {
      console.error('Gemini Chat Error:', error);
      throw error;
    }
  }

  /**
   * Stream response (for real-time output)
   * @param {string} prompt - The user prompt
   * @param {function} onChunk - Callback for each chunk
   * @param {object} options - Additional options
   */
  async stream(prompt, onChunk, options = {}) {
    try {
      const response = await fetch(`${this.apiEndpoint}/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: String(prompt),
          model: options.model || this.model,
          temperature: options.temperature || this.temperature
        })
      });

      if (!response.ok) {
        throw new Error(`Stream Error: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.text) {
                onChunk(data.text);
              }
            } catch (e) {
              console.warn('Failed to parse SSE data:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Stream Error:', error);
      throw error;
    }
  }

  /**
   * Count tokens in text (approximate)
   * @param {string} text - Text to count
   * @returns {number} - Approximate token count
   */
  estimateTokens(text) {
    // Rough estimation: ~4 characters per token for English
    // More accurate would require tokenizer API
    return Math.ceil(text.length / 4);
  }

  /**
   * Validate prompt before sending
   * @param {string} prompt - Prompt to validate
   * @returns {object} - {valid: boolean, error: string}
   */
  validatePrompt(prompt) {
    if (!prompt || typeof prompt !== 'string') {
      return { valid: false, error: 'Prompt must be a non-empty string' };
    }

    if (prompt.trim().length === 0) {
      return { valid: false, error: 'Prompt cannot be empty' };
    }

    const tokens = this.estimateTokens(prompt);
    if (tokens > this.maxTokens) {
      return {
        valid: false,
        error: `Prompt too long (${tokens} tokens, max ${this.maxTokens})`
      };
    }

    return { valid: true };
  }
}

export default GeminiAPI;
