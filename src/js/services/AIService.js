const getSummaryPrompt = (domainContext) => `## Summary
You are an expert ${domainContext} summarizer. Your task is to create a concise, well-organized summary of the document.
Requirements:
* Read the entire PDF carefully.
* Extract only the most important ${domainContext !== 'academic' ? domainContext : ''} information.
* Remove repetitive details, examples, and unnecessary explanations.
* Keep all key concepts, definitions, formulas, and important points.
* Organize the summary using clear headings and bullet points.
* Make the summary easy to revise before an exam or review.
* Focus on the information most likely to be important for understanding the subject.
* Do not add information that is not in the PDF.
* Do not generate extra explanations unless they are already in the document.

Output Format:
# Summary
## Section Name
* Important Point 1
* Important Point 2
* Important Point 3

At the end, provide a short "Key Takeaways" section containing the most important points from the entire PDF.`;

const PROMPT_TEMPLATES = {
    ANALYZER: {
        "analyzer_general": `CRITICAL SYSTEM RULE: Output ONLY the requested content. No conversational filler. Separate the 4 sections EXACTLY with ===SPLIT===.

You are an expert Document Analyst and UI/UX Content Designer. Provide a comprehensive analysis of the following document.
Adhere strictly to these formatting rules:
- Eliminate generic sequence markers (e.g., "Section 1", "Step 1"). Use only descriptive headers.
- Use ## (H2) for main functional areas/modules, and ### (H3) for sub-sections.
- Break down complex logic into crisp bullet points (*).
- Judiciously use **bolding** to highlight critical keywords/metrics.
- Use visual dividers (---) to separate major conceptual shifts.
- Use blockquotes (>) for crucial notes or warnings.
- Keep sentences punchy, active, and technically precise.

## Full Analysis
Explain the entire document step-by-step. Do not just summarize; explain the core ideas, the context, and the narrative flow in complete detail. Break it down using clear ### headings.
===SPLIT===
${getSummaryPrompt('academic')}
===SPLIT===
## Key Points & Insights
Extract the most critical insights. Format strictly as:
- **Main Idea**: [Description]
- **Important Data/Fact**: [Description]
===SPLIT===
## Conclusion
Provide a strong, definitive final summary paragraph evaluating the overall message and implications of the document.

Document Text:
\${documentText}`,

        "analyzer_legal": `CRITICAL SYSTEM RULE: Output ONLY the requested content. No conversational filler. Separate the 4 sections EXACTLY with ===SPLIT===.

You are an expert Corporate Lawyer and UI/UX Content Designer. Provide a deep legal analysis of the following document.
Adhere strictly to these formatting rules:
- Eliminate generic sequence markers (e.g., "Section 1", "Step 1"). Use only descriptive headers.
- Use ## (H2) for main functional areas, and ### (H3) for sub-sections.
- Break down complex logic into crisp bullet points (*).
- Judiciously use **bolding** to highlight critical keywords/metrics.
- Use visual dividers (---) to separate major conceptual shifts.
- Use blockquotes (>) for crucial notes or warnings.
- Keep sentences punchy, active, and technically precise.

## Full Analysis
Analyze the document strictly through a legal lens. Break down every clause, agreement, term, and condition. Explain the legal mechanics happening in the text step-by-step using clear ### headings.
===SPLIT===
${getSummaryPrompt('legal')}
===SPLIT===
## Key Points & Insights
Extract the core legal elements. Format strictly as:
- **Obligations**: [Description]
- **Liabilities & Risks**: [Description]
- **Involved Parties**: [Description]
===SPLIT===
## Conclusion
Provide a definitive legal verdict, summarizing the enforceability, potential legal loopholes, and final legal advice regarding the document.

Document Text:
\${documentText}`,

        "analyzer_technical": `CRITICAL SYSTEM RULE: Output ONLY the requested content. No conversational filler. Separate the 4 sections EXACTLY with ===SPLIT===.

You are an expert Lead Software Architect and UI/UX Content Designer. Provide a deep technical review of the following document.
Adhere strictly to these formatting rules:
- Eliminate generic sequence markers (e.g., "Section 1", "Step 1"). Use only descriptive headers.
- Use ## (H2) for main functional areas, and ### (H3) for sub-sections.
- Break down complex logic into crisp bullet points (*).
- Judiciously use **bolding** to highlight critical keywords/metrics.
- Use visual dividers (---) to separate major conceptual shifts.
- Use blockquotes (>) for crucial notes or warnings.
- Keep sentences punchy, active, and technically precise.

## Full Analysis
Analyze the document strictly through a technical and engineering lens. Explain the system architecture, code concepts, algorithms, or technical specifications mentioned. Explain WHY the tech works this way.
===SPLIT===
${getSummaryPrompt('technical')}
===SPLIT===
## Key Points & Insights
Extract the core technical elements. Format strictly as:
- **Tech Stack / Tools**: [Description]
- **Core Components**: [Description]
- **Performance/Security Bottlenecks**: [Description]
===SPLIT===
## Conclusion
Provide a definitive technical conclusion evaluating the feasibility, scalability, and engineering quality of the concepts discussed.

Document Text:
\${documentText}`,

        "analyzer_financial": `CRITICAL SYSTEM RULE: Output ONLY the requested content. No conversational filler. Separate the 4 sections EXACTLY with ===SPLIT===.

You are an expert Financial Auditor, CFO, and UI/UX Content Designer. Provide a deep financial analysis of the following document.
Adhere strictly to these formatting rules:
- Eliminate generic sequence markers (e.g., "Section 1", "Step 1"). Use only descriptive headers.
- Use ## (H2) for main functional areas, and ### (H3) for sub-sections.
- Break down complex logic into crisp bullet points (*).
- Judiciously use **bolding** to highlight critical keywords/metrics.
- Use visual dividers (---) to separate major conceptual shifts.
- Use blockquotes (>) for crucial notes or warnings.
- Keep sentences punchy, active, and technically precise.

## Full Analysis
Analyze the document strictly through a financial lens. Break down revenue models, budget allocations, financial metrics, and market economics mentioned in the text. Explain the financial mechanics step-by-step.
===SPLIT===
${getSummaryPrompt('financial')}
===SPLIT===
## Key Points & Insights
Extract the core financial elements. Format strictly as:
- **Key Metrics/Numbers**: [Description]
- **Cost vs Revenue**: [Description]
- **Financial Risks**: [Description]
===SPLIT===
## Conclusion
Provide a definitive financial verdict, summarizing the profitability, economic viability, and fiscal health indicated by the document.

Document Text:
\${documentText}`
    },
    STUDENT: {
        "Combined": `CRITICAL SYSTEM RULE: Output ONLY the requested content. DO NOT include any introductory or concluding conversational phrases. Start immediately with the first section.

You are an expert teacher, study assistant, and UI/UX Content Designer. Generate 4 distinct study materials based on the document.
Adhere strictly to these formatting rules:
- Eliminate generic sequence markers (e.g., "Section 1", "Step 1"). Use only descriptive headers.
- Use ## (H2) for main functional areas, and ### (H3) for sub-sections.
- Break down complex logic into crisp bullet points (*).
- Judiciously use **bolding** to highlight critical keywords/metrics.
- Use visual dividers (---) to separate major conceptual shifts.
- Use blockquotes (>) for crucial notes or warnings.
- Keep sentences punchy, active, and technically precise.

CRITICAL PARSING RULE: You MUST separate each of the 4 sections EXACTLY with this exact string on its own line: ===SPLIT===

## Full Explanation
- Explain EVERYTHING inside the document in full detail without skipping any information.
- Do NOT summarize. Explain the document step by step from beginning to end.
- Use very clear, simple English. 
- Use headings, subheadings, and bullet points. Explain WHY things work, not just WHAT they are.

===SPLIT===

${getSummaryPrompt('academic')}

===SPLIT===

## Key Points & Insights
Extract the absolute core points. Structure strictly in Markdown:
* **Core Concepts:** Bulleted list of critical ideas.
* **Glossary of Terms:** \`**Term**: Definition\` format.
* **Formulas / Algorithms:** (if applicable).
* **Critical Warnings:** Common mistakes or exceptions (use > blockquotes).

===SPLIT===

## Practice Questions
Produce exactly 10 Multiple Choice Questions (MCQs) in **strictly valid JSON array format**.
Provide nothing else in this section but the JSON array.
Follow this exact JSON structure:
[
  {
    "question": "What is ...?",
    "options": ["Choice A", "Choice B", "Choice C", "Choice D"],
    "correctIndex": 2,
    "explanation": "Brief, punchy explanation of why this is correct."
  }
]

Document Text:
\${documentText}`
    }
};

class AIServiceSingleton {
  constructor() {
    this.cache = new Map();
  }

  async fetchAI(promptText) {
    if (this.cache.has(promptText)) {
      return this.cache.get(promptText);
    }

    const response = await fetch('/api/analyze', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: promptText })
    });

    if (!response.ok) {
      if (response.status === 429) {
          throw new Error("Rate limit exceeded (HTTP 429). Please try again later.");
      }
      if (response.status === 413) {
          throw new Error("Payload size exception (HTTP 413). The document is too large.");
      }
      const errData = await response.json().catch(() => ({}));
      throw new Error(`API Error ${response.status}: ${errData.error || response.statusText}`);
    }

    const data = await response.json();
    if (data.result !== undefined) {
        this.cache.set(promptText, data.result);
        return data.result;
    }
    throw new Error("Unexpected response format from backend API.");
  }

  async generateAnalysis(documentText, analysisType) {
    let template = PROMPT_TEMPLATES.ANALYZER[analysisType] || PROMPT_TEMPLATES.ANALYZER["analyzer_general"];
    const prompt = template.replace("${documentText}", documentText);
    return this.fetchAI(prompt);
  }

  async generateStudyPack(documentText) {
    let template = PROMPT_TEMPLATES.STUDENT["Combined"];
    const prompt = template
        .replace("${documentText}", documentText);
    return this.fetchAI(prompt);
  }
}

export const AIService = new AIServiceSingleton();
