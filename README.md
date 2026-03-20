#  SOP Training Intelligence Engine
### Transforming Operational Documents into Multi-Modal Training Modules

Built for the **Nutrabay AI Automation Intern Assessment**, this engine provides a seamless, high-fidelity bridge between complex Standard Operating Procedures (SOPs) and professional training curricula. Using **Local AI (Ollama)**, it synthesizes strategic summaries, 1-to-1 operational workflows, knowledge assessments, and presentation decks entirely on your machine.

---

##  Core Features
- **Deep Extraction**: Military-grade text parsing for PDF & DOCX using a dedicated zero-worker Node.js engine and Mammoth.
- **Thematic Synthesis**: Context-aware AI analysis that extracts key strategic points and business impacts.
- **Master Process Flow**: 1-to-1 mapping of training steps to a visual macro-workflow (Indigo/Slate design).
- **Gamified Assessment**: Intelligent quiz generation with strict index-to-rationale verification to eliminate hallucinations.
- **Multi-Modal Export**: Client-side ZIP assembly containing 4 tailored PDFs (`summary.pdf`, `training.pdf`, `quiz.pdf`, `slides.pdf`).
- **Funky UX**: Real-time phase-tracking progress bar with a premium, eye-soothing Indigo/Slate aesthetic.

---

##  Quick Start (Basic)

### 1. Prerequisites
Ensure you have the following installed on your Windows environment:
- **Node.js**: v18.0 or higher
- **Ollama**: [Download from ollama.com](https://ollama.com/download)

### 2. Install Project Dependencies
In your terminal (PowerShell or CMD):
```powershell
npm install
```

### 3. Setup the AI Model
Open a **new terminal** and pull the recommended high-reliability model:
```powershell
ollama pull llama3
```
*Wait for the download to complete (~4.7 GB).*

### 4. Run the Development Server
```powershell
npm run dev
```
Navigate to `http://localhost:3000` to start transforming SOPs.

---

##  Operational Commands (Basic to Advanced)

### Basic Operations
- **`npm run dev`**: Starts the Next.js development server with Turbopack.
- **`ollama serve`**: Manually start the Ollama background engine if it's not already running.

### Model Management (Advanced)
Depending on your hardware, you can cycle through different models by setting the `OLLAMA_MODEL` environment variable.

| Model | Command | Best For |
| :--- | :--- | :--- |
| **Llama 3 (8B)** | `ollama pull llama3` | **High Reliability** (Recommended). Minimal hallucinations, excellent reasoning. |
| **Llama 3.2 (3B)** | `ollama pull llama3.2` | **Extreme Speed**. Fast generation, but higher risk of index mismatches in quizzes. |
| **Mistral (7B)** | `ollama pull mistral` | Alternative for strict technical formatting. |

### Environment Variables
Create a `.env.local` in the root directory to customize the engine:
```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
```

---

##  Technical Architecture

### Tech Stack
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/) (Custom UI Tokens)
- **Local AI**: [Ollama](https://ollama.com/) (Structured JSON Output Focus)
- **PDF Infrastructure**: [pdf2json](https://github.com/modesty/pdf2json) (Zero-Worker Engine for Windows Stability)
- **Packaging**: [JSZip](https://stuk.github.io/jszip/) & [jsPDF](https://parall.ax/products/jspdf)

### Folder Structure
- `src/app/api/sop`: Backend API route for file parsing and AI orchestration.
- `src/lib/pdfParser.js`: The robust extraction engine (PDF/DOCX).
- `src/lib/aiProcessor.js`: The "brain" — handles prompt engineering and JSON validation.
- `src/app/components`: Modular UI components (Tabs, Funky Progress Bar, Results Panel).

---

##  Pro-Tips for the Best Results
1. **Model Size**: For "Zero Hallucination" quizzes, always prefer **Llama 3 (8B)** over the smaller models.
2. **Document Quality**: Results are best when the PDF has clear headings. Avoid image-only PDFs (scanned without OCR).
3. **Memory**: If the generation is stuck at 92%, ensure Ollama is not being throttled by other heavy memory tasks on your PC.

--
*Made by **Harsh Tyagi** — Nutrabay AI Intern Assessment*
