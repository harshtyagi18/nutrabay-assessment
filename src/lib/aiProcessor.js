const OLLAMA_BASE_URL =
  process.env.OLLAMA_BASE_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3";

/**
 * Process SOP text through Ollama to generate training content
 * @param {string} sopText - Raw SOP text content
 * @returns {Promise<Object>} Structured training content
 */
export async function processSOPWithAI(sopText) {

  const MAX_CHARS = 8000;
  let processedText = sopText;
  if (sopText.length > MAX_CHARS) {
    console.log(`AI: Truncating SOP from ${sopText.length} to ${MAX_CHARS} chars for performance.`);
    processedText = sopText.substring(0, MAX_CHARS) + "... [truncated for length]";
  }

  const prompt = buildPrompt(processedText);

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt,
        stream: false,
        format: "json",
        options: {
          temperature: 0.3,
          num_predict: 4096,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Ollama API error (${response.status}): ${errorText}`
      );
    }

    const data = await response.json();


    let rawResponse = data.response;
    if (!rawResponse) throw new Error("Empty response from Ollama");


    rawResponse = rawResponse.replace(/```json\n?|```/g, "").trim();

    try {
      const parsed = JSON.parse(rawResponse);
      return validateAndNormalize(parsed);
    } catch (parseError) {
      console.error("JSON Parse Error. Raw response was:", rawResponse);

      const firstBrace = rawResponse.indexOf('{');
      const lastBrace = rawResponse.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
        try {
          const fallbackParsed = JSON.parse(rawResponse.substring(firstBrace, lastBrace + 1));
          return validateAndNormalize(fallbackParsed);
        } catch (innerError) {
          throw new Error(`AI generated invalid JSON structure: ${parseError.message}`);
        }
      }
      throw new Error(`AI generated invalid JSON structure: ${parseError.message}`);
    }
  } catch (error) {
    console.error("AI Processor Detail Error:", error);
    if (error.message.includes("fetch failed") || error.message.includes("ECONNREFUSED") || error.message.includes("undici")) {
      throw new Error(
        "Cannot connect to Ollama. Make sure Ollama is running (run 'ollama serve' in a terminal)."
      );
    }
    throw error;
  }
}

function buildPrompt(sopText) {
  return `### SYSTEM ROLE
You are an expert technical trainer. Transform the provided SOP into high-density training content.

### INPUT SOP
"""
${sopText}
"""

### TASK
Analyze and synthesize ONLY the provided SOP text into a JSON response. 
- DO NOT use external knowledge. 
- Ensure the "quiz" correctAnswer is the EXACT 0-based index of the correct option. 
- The description/explanation MUST match the chosen correct answer.

JSON Structure:
{
  "title": "Professional SOP Title",
  "summary": {
    "overview": "3-sentence high-level summary of THIS SPECIFIC SOP.",
    "keyPoints": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5", "Point 6", "Point 7"],
    "scope": "Target audience.",
    "importance": "Business impact."
  },
  "trainingSteps": [
    {
      "stepNumber": 1,
      "title": "Step Title",
      "description": "Explanation.",
      "keyActions": ["Action 1", "Action 2"],
      "tips": "Pro-tip."
    }
  ],
  "quiz": [
    {
      "id": 1,
      "question": "Question about THIS SOP",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Rationale matching the correct option."
    }
  ],
  "slides": [
    {
      "title": "Slide Title",
      "content": ["High impact bullet 1", "Bullet 2", "Bullet 3"]
    }
  ],
  "workflow": [
    {
      "id": 1,
      "label": "Stage Name",
      "description": "Stage details."
    }
  ]
}

### CONSTRAINTS
- Generate exactly 7 key points in the summary.
- Generate exactly 5 training steps.
- Generate exactly 5 workflow stages. THE WORKFLOW STAGES MUST CORRESPOND DIRECTLY TO THE TRAINING STEPS (1-to-1).
- Generate exactly 5 quiz questions.
- **STRICT CORRECTNESS**: The "correctAnswer" index (0-3) MUST point to the option that is actually correct. THE "explanation" MUST DESCRIBE WHY THAT SPECIFIC INDEX IS CORRECT.
- **NO HALLUCINATIONS**: Do not explain one option while marking another as correct. Every answer must be logically grounded in the SOP.
- Generate 6-8 slides. Slide bullets MUST be concise (max 80 chars each).
- Output MUST be valid JSON only. DO NOT include any text outside the JSON.`;
}

function validateAndNormalize(data) {

  if (!data.title) data.title = "SOP Training Module";
  if (!data.summary) data.summary = { overview: "", keyPoints: [], scope: "", importance: "" };
  if (!data.trainingSteps) data.trainingSteps = [];
  if (!data.quiz) data.quiz = [];


  if (!Array.isArray(data.summary.keyPoints)) data.summary.keyPoints = [];


  data.trainingSteps = data.trainingSteps.map((step, i) => ({
    stepNumber: step.stepNumber || i + 1,
    title: step.title || `Step ${i + 1}`,
    description: step.description || "",
    keyActions: Array.isArray(step.keyActions) ? step.keyActions : [],
    tips: step.tips || "",
  }));


  data.quiz = data.quiz.map((q, i) => ({
    id: q.id || i + 1,
    question: q.question || "",
    options: Array.isArray(q.options) ? q.options : [],
    correctAnswer: typeof q.correctAnswer === "number" ? q.correctAnswer : 0,
    explanation: q.explanation || "",
  }));


  if (Array.isArray(data.workflow)) {
    data.workflow = data.workflow.map((w, i) => ({
      id: w.id || i + 1,
      label: w.label || `Stage ${i + 1}`,
      description: w.description || "",
    }));
  } else {
    data.workflow = [];
  }

  return data;
}
