import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

function getFriendlyErrorMessage(error: any): string {
  const errMsg = error.message || "";
  try {
    const parsed = JSON.parse(errMsg);
    if (parsed && parsed.error && parsed.error.message) {
      return parsed.error.message;
    }
  } catch (e) {
    // Not JSON, use as is
  }
  return errMsg || "Failed to analyze document.";
}

async function generateContentWithRetryAndFallback(
  ai: GoogleGenAI,
  contents: string,
  retries = 3,
  initialDelay = 1000
): Promise<string | undefined> {
  let lastError: any = null;

  // 1. Try with the primary model (gemini-2.5-flash) with retries
  let delay = initialDelay;
  for (let i = 0; i < retries; i++) {
    try {
      console.log(`[AI] Attempting generateContent with gemini-2.5-flash (Attempt ${i + 1}/${retries})...`);
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents
      });
      console.log(`[AI] Successfully generated content using gemini-2.5-flash.`);
      return response.text;
    } catch (error: any) {
      lastError = error;
      const errMsg = error.message || "";
      const isTransient = 
        errMsg.includes("503") || 
        errMsg.includes("UNAVAILABLE") || 
        errMsg.includes("high demand") || 
        errMsg.includes("429") || 
        errMsg.includes("RESOURCE_EXHAUSTED") ||
        (typeof error.status === 'number' && (error.status === 429 || error.status === 503 || error.status === 504));

      if (isTransient && i < retries - 1) {
        console.warn(`[AI] gemini-2.5-flash failed with transient error: ${getFriendlyErrorMessage(error)}. Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2; // exponential backoff
      } else {
        console.error(`[AI] gemini-2.5-flash attempt failed: ${getFriendlyErrorMessage(error)}`);
        break; // Stop retrying primary model if not transient, or if we ran out of retries
      }
    }
  }

  // 2. Fallback to gemini-1.5-flash as a backup model
  console.warn(`[AI] gemini-2.5-flash failed or hit limit. Falling back to gemini-1.5-flash...`);
  delay = initialDelay;
  for (let i = 0; i < retries; i++) {
    try {
      console.log(`[AI] Attempting generateContent with gemini-1.5-flash (Attempt ${i + 1}/${retries})...`);
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: contents
      });
      console.log(`[AI] Successfully generated content using gemini-1.5-flash.`);
      return response.text;
    } catch (error: any) {
      lastError = error;
      const errMsg = error.message || "";
      const isTransient = 
        errMsg.includes("503") || 
        errMsg.includes("UNAVAILABLE") || 
        errMsg.includes("high demand") || 
        errMsg.includes("429") || 
        errMsg.includes("RESOURCE_EXHAUSTED") ||
        (typeof error.status === 'number' && (error.status === 429 || error.status === 503 || error.status === 504));

      if (isTransient && i < retries - 1) {
        console.warn(`[AI] gemini-1.5-flash failed with transient error: ${getFriendlyErrorMessage(error)}. Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      } else {
        console.error(`[AI] gemini-1.5-flash attempt failed: ${getFriendlyErrorMessage(error)}`);
        break;
      }
    }
  }

  throw lastError || new Error("Failed to analyze document after retries and fallback.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  // API Route for AI
  app.post("/api/analyze", async (req, res) => {
    try {
      const { prompt, text } = req.body;
      const apiKey = process.env.AI_API_KEY;
      if (!apiKey) {
        throw new Error("AI_API_KEY is not configured.");
      }
      
      const ai = new GoogleGenAI({ apiKey });
      
      const contents = text ? `${prompt}\n\nDocument Text:\n${text}` : prompt;

      const result = await generateContentWithRetryAndFallback(ai, contents);
      
      res.json({ result });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: getFriendlyErrorMessage(error) });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
