/**
 * Project Analyzer Module
 * Analyzes uploaded code projects and provides insights
 */

import { GeminiAPI } from '../core/GeminiAPI.js';
import { CodeParser } from '../utils/CodeParser.js';
import { FileHandler } from '../utils/FileHandler.js';

export class ProjectAnalyzer {
  constructor() {
    this.api = new GeminiAPI();
    this.currentProject = null;
  }

  /**
   * Analyze uploaded project files
   * @param {FileList} files - Project files
   * @returns {Promise<object>} - Analysis results
   */
  async analyzeProject(files) {
    const fileData = await FileHandler.readMultiple(files);

    const project = {
      name: 'Uploaded Project',
      files: fileData,
      timestamp: Date.now(),
      analysis: null
    };

    this.currentProject = project;

    // Basic analysis
    const basicAnalysis = this.performBasicAnalysis(fileData);

    // AI-powered analysis
    const aiAnalysis = await this.performAIAnalysis(fileData);

    project.analysis = {
      ...basicAnalysis,
      ...aiAnalysis
    };

    return project;
  }

  /**
   * Perform basic statistical analysis
   * @param {Array} files - File data array
   * @returns {object} - Basic stats
   */
  performBasicAnalysis(files) {
    const stats = {
      totalFiles: files.length,
      totalSize: 0,
      languages: {},
      totalLines: 0,
      codeLines: 0,
      commentLines: 0,
      blankLines: 0,
      functions: []
    };

    files.forEach(file => {
      stats.totalSize += file.size;

      const language = CodeParser.detectLanguage(file.content);
      stats.languages[language] = (stats.languages[language] || 0) + 1;

      const lineStats = CodeParser.countLines(file.content);
      stats.totalLines += lineStats.total;
      stats.codeLines += lineStats.code;
      stats.commentLines += lineStats.comments;
      stats.blankLines += lineStats.blank;

      const functions = CodeParser.extractFunctions(file.content, language);
      stats.functions.push(...functions.map(fn => ({
        ...fn,
        file: file.name
      })));
    });

    return stats;
  }

  /**
   * Perform AI-powered deep analysis
   * @param {Array} files - File data array
   * @returns {Promise<object>} - AI analysis
   */
  async performAIAnalysis(files) {
    // Create project summary
    const projectSummary = files.map(f =>
      `File: ${f.name} (${f.extension})\n${f.content.substring(0, 1000)}...`
    ).join('\n\n---\n\n');

    const prompt = `Analyze this code project and provide:
1. **Project Type**: What kind of application/library is this?
2. **Technologies**: Main frameworks, libraries, and technologies used
3. **Architecture**: Overall architecture pattern (MVC, microservices, etc.)
4. **Code Quality**: Assessment of code quality, structure, and best practices
5. **Security Issues**: Potential security vulnerabilities
6. **Performance**: Performance considerations and bottlenecks
7. **Recommendations**: Top 5 improvement suggestions

Project Files:
${projectSummary}

Provide a comprehensive analysis in markdown format.`;

    try {
      const analysis = await this.api.send(prompt, {
        temperature: 0.3,
        maxTokens: 2048
      });

      return {
        aiAnalysis: analysis,
        aiGeneratedAt: Date.now()
      };
    } catch (error) {
      console.error('AI Analysis Error:', error);
      return {
        aiAnalysis: 'AI analysis failed: ' + error.message,
        aiError: true
      };
    }
  }

  /**
   * Generate architecture diagram (mermaid)
   * @param {Array} files - File data
   * @returns {Promise<string>} - Mermaid diagram code
   */
  async generateArchitectureDiagram(files) {
    const fileList = files.map(f => `- ${f.name} (${f.extension})`).join('\n');

    const prompt = `Generate a Mermaid.js architecture diagram for this project based on the following files:

${fileList}

Provide ONLY the mermaid code block, no other text.`;

    try {
      const diagram = await this.api.send(prompt, { temperature: 0.2 });
      return diagram.replace(/```mermaid\n?/g, '').replace(/```/g, '').trim();
    } catch (error) {
      console.error('Diagram generation error:', error);
      return null;
    }
  }

  /**
   * Find code smells and anti-patterns
   * @param {string} code - Code to analyze
   * @param {string} language - Programming language
   * @returns {Promise<Array>} - Array of issues
   */
  async findCodeSmells(code, language) {
    const prompt = `Analyze this ${language} code for code smells, anti-patterns, and potential bugs. List specific issues with line references if possible.

Code:
\`\`\`${language}
${code}
\`\`\`

Format: List each issue with severity (High/Medium/Low), description, and suggested fix.`;

    try {
      const analysis = await this.api.send(prompt, { temperature: 0.3 });
      return this.parseCodeSmells(analysis);
    } catch (error) {
      console.error('Code smell analysis error:', error);
      return [];
    }
  }

  /**
   * Parse code smell analysis response
   * @param {string} response - AI response
   * @returns {Array} - Parsed issues
   */
  parseCodeSmells(response) {
    const issues = [];
    const lines = response.split('\n');

    let currentIssue = null;

    lines.forEach(line => {
      const severityMatch = line.match(/\*\*(High|Medium|Low)\*\*/i);
      if (severityMatch) {
        if (currentIssue) {
          issues.push(currentIssue);
        }
        currentIssue = {
          severity: severityMatch[1],
          description: line,
          fix: ''
        };
      } else if (currentIssue && line.trim()) {
        currentIssue.description += '\n' + line;
      }
    });

    if (currentIssue) {
      issues.push(currentIssue);
    }

    return issues;
  }

  /**
   * Generate project documentation
   * @param {object} project - Project data
   * @returns {Promise<string>} - Markdown documentation
   */
  async generateDocumentation(project) {
    const fileList = project.files.map(f => `- ${f.name}`).join('\n');

    const prompt = `Generate comprehensive markdown documentation for this project.

Include:
1. Project Overview
2. Installation Instructions
3. Usage Guide
4. File Structure
5. API/Function Reference
6. Contributing Guidelines

Files:
${fileList}

Generate professional documentation in markdown format.`;

    try {
      return await this.api.send(prompt, { temperature: 0.5, maxTokens: 3000 });
    } catch (error) {
      console.error('Documentation generation error:', error);
      return '# Documentation\n\nFailed to generate documentation.';
    }
  }
}

export default ProjectAnalyzer;
