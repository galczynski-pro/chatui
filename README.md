# Code & Prompt Engineer 🚀

**Professional AI-Powered Code and Prompt Engineering IDE**

A modern, pure-black themed web application for intelligent code analysis, refactoring, and prompt engineering powered by Google Gemini AI.

---

## ✨ Features

### 🔍 Project Intelligence Hub
- **Upload & Analyze** - Drag & drop project files for instant analysis
- **AI-Powered Insights** - Deep code analysis with architecture recommendations
- **Code Metrics** - LOC, complexity, function counts, language breakdown
- **Auto Documentation** - Generate comprehensive project docs
- **Code Smell Detection** - Identify anti-patterns and issues
- **Architecture Diagrams** - Visual project structure

### 💻 Code Engineering Workspace
- **Multi-Language Support** - JavaScript, Python, Java, C++, Go, Rust, PHP
- **Intelligent Operations**:
  - Generate code from descriptions
  - Refactor for readability/performance
  - Explain complex code
  - Optimize algorithms
  - Generate unit tests
  - Create documentation
  - Convert between languages
- **Live Syntax Highlighting**
- **Copy & Download** - Easy code export

### 🧪 Prompt Engineering Lab
- **Visual Prompt Builder** - Template-based prompt creation
- **Variable System** - Dynamic prompt parameters
- **Template Library** - 10+ pre-built prompt templates
- **A/B Testing** - Compare prompt variations
- **Token Counter** - Estimate API costs
- **Optimize Prompts** - AI-powered prompt improvement
- **Export/Import** - Save and share prompts

### 💬 Smart Developer Chat
- **Context-Aware** - Remembers conversation history
- **Code-Friendly** - Automatic syntax highlighting
- **Developer-Focused** - Optimized for technical questions
- **Export Conversations** - Save chat history
- **Persistent Storage** - IndexedDB for offline access

---

## 🎨 Design

**Pure Black Theme** optimized for long coding sessions:
- Pure black (#000) background - OLED friendly
- Cyan/blue accents (#00d9ff)
- White/light gray text
- High contrast for readability
- Dark mode by default

---

## 🖥️ Desktop Installation

**3 Ways to Run on Desktop:**

### ⚡ Option 1: PWA (Recommended - Easiest)
1. Run: `./start-app.sh` (Linux/Mac) or `start-app.bat` (Windows)
2. Open http://localhost:8080 in Chrome/Edge
3. Click **Install** icon (⊕) in address bar
4. Done! App appears on desktop/Start menu

### 💪 Option 2: Electron Desktop App
```bash
npm install
./start-electron.sh    # Linux/Mac
start-electron.bat     # Windows
```

Build installers:
```bash
npm run electron:build:win     # Windows .exe
npm run electron:build:mac     # macOS .dmg
npm run electron:build:linux   # Linux AppImage
```

### 📌 Option 3: Desktop Shortcut
See detailed instructions in [INSTALL_DESKTOP.md](INSTALL_DESKTOP.md)

---

## 🚀 Quick Start

### Prerequisites
- Node.js (for local development)
- Google Gemini API key

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd chatui
```

2. **Install dependencies** (optional for local dev)
```bash
npm install
```

3. **Configure API Key**

Create a `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:
```
GEMINI_API_KEY=your_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

4. **Run locally**

Simple HTTP server:
```bash
npm run serve
# or
python3 -m http.server 8080
```

With Vite (for development):
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:8080
```

6. **Install as Desktop App (Optional)**

**PWA (Easiest):**
- Click install icon in browser address bar
- App works offline and looks native!

**Or use Electron:**
```bash
npm run electron:dev
```

See [INSTALL_DESKTOP.md](INSTALL_DESKTOP.md) for detailed desktop installation guide.

---

## 📁 Project Structure

```
code-prompt-engineer/
├── index.html              # Project Intelligence Hub
├── workspace.html          # Code Engineering Workspace
├── prompts.html           # Prompt Engineering Lab
├── chat.html              # Smart Developer Chat
│
├── js/
│   ├── core/
│   │   ├── GeminiAPI.js      # Secure API integration
│   │   └── Storage.js        # IndexedDB manager
│   │
│   ├── modules/
│   │   ├── ProjectAnalyzer.js    # Project analysis
│   │   ├── CodeRefactor.js       # Code refactoring
│   │   └── PromptBuilder.js      # Prompt engineering
│   │
│   └── utils/
│       ├── CodeParser.js         # Code parsing utilities
│       ├── FileHandler.js        # File I/O
│       ├── DiffViewer.js         # Code comparison
│       └── SyntaxHighlight.js    # Syntax highlighting
│
├── api/
│   └── gemini.js          # Serverless API proxy
│
├── css/
│   └── theme.css          # Pure black theme
│
├── templates/
│   └── prompts/
│       └── index.json     # Prompt templates
│
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `GOOGLE_API_KEY` | Alternative key name | No |

### Deployment

**Vercel/Netlify:**
1. Connect your GitHub repo
2. Add environment variable `GEMINI_API_KEY`
3. Deploy!

**Serverless Functions:**
- `/api/gemini.js` handles secure API calls
- Automatically detected by Vercel/Netlify

---

## 🔐 Security

✅ **Fixed Security Issues:**
- API key moved to backend (no longer exposed in browser)
- Server-side API proxy prevents abuse
- Environment variable configuration
- Input validation on all API calls

⚠️ **Important:**
- **Never commit `.env` files**
- Keep your API key secret
- Use rate limiting in production

---

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start dev server (Vite)
npm run build    # Build for production
npm run preview  # Preview production build
npm run serve    # Simple HTTP server
```

### Adding New Prompt Templates

Edit `/templates/prompts/index.json`:

```json
{
  "id": "my-template",
  "name": "My Template",
  "category": "Custom",
  "description": "Description here",
  "template": "Your prompt with {{variables}}",
  "variables": ["variable1", "variable2"]
}
```

---

## 📊 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Requires ES6 modules support.

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

MIT License - see LICENSE file for details

---

## 🙏 Acknowledgments

- **Google Gemini** - AI model powering the intelligence
- **Prism.js** - Syntax highlighting
- **Font Awesome** - Icons
- Original **Bocik** project - Foundation for this rebuild

---

## 🐛 Known Issues

- [ ] Diff viewer needs enhancement for large files
- [ ] Mobile UI could be improved
- [ ] Need to add more language templates

---

## 🗺️ Roadmap

- [ ] GitHub integration (clone repos for analysis)
- [ ] More AI models support (OpenAI, Claude, etc.)
- [ ] Real-time collaboration
- [ ] VS Code extension
- [ ] Docker container
- [ ] Dark/Light theme toggle
- [ ] Multi-language UI (i18n)

---

## 💡 Usage Tips

### Best Practices

1. **Project Analysis**: Upload multiple files for better insights
2. **Code Refactoring**: Start with small functions
3. **Prompt Engineering**: Use templates as starting points
4. **Chat**: Provide context for better answers

### Example Workflows

**Analyze New Project:**
1. Go to Project Intelligence Hub
2. Upload all code files
3. Review AI analysis
4. Generate documentation
5. Export analysis as JSON

**Refactor Legacy Code:**
1. Open Code Workspace
2. Paste old code
3. Select "Refactor" + language
4. Review suggestions
5. Apply changes

**Create Custom Prompt:**
1. Go to Prompt Lab
2. Load similar template
3. Modify for your needs
4. Test with variables
5. Save template

---

## 📧 Support

For issues, questions, or contributions:
- Open an issue on GitHub
- Check existing documentation
- Review FAQ (coming soon)

---

**Made with ❤️ for developers by developers**

🚀 Happy Coding!
