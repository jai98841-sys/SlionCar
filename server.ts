import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON middleware
  app.use(express.json());

  // API Route: Analyze with Gemini
  app.post("/api/gemini/analyze", async (req, res) => {
    try {
      const { company, role, status, notes } = req.body;
      if (!company || !role) {
        return res.status(400).json({ error: "Company and role are required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured in Settings > Secrets." });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `You are an expert career advisory coach for the high-end Singapore tech market, with deep expertise in the Singapore Ministry of Manpower (MOM) Employment Pass (EP) COMPASS criteria.
      
Analyze this job application:
- Company Name: ${company}
- Target Role: ${role}
- Application Stage: ${status}
- Additional Candidate Notes / Details: ${notes || "None provided"}

Please provide a highly polished, professional analysis structured in EXACTLY three logical sections:

### 🇸🇬 1. EP COMPASS Score & Relocation Feasibility
Provide a realistic COMPASS eligibility assessment (Salary requirements, qualification expectations, and sector diversity/strategic alignment under C1-C4 criteria). Explain what the candidate needs to prepare (e.g. verification reports via background check partners).

### 💡 2. Hyper-Tailored Singapore Interview Playbook
Draft 3 custom behavioral and design-round/tech questions highly specific to a ${role} position at ${company}. Provide custom strategic bullet points on how to answer them from a Singapore/Southeast Asia market perspective (e.g., regional expansion, localized compliance, cross-border team coordination).

### 🚀 3. Contextual Action Plan
Outline 3 immediate next steps for the candidate to maximize success (e.g., specific networking advice on LinkedIn, certifications like SCRUM/AWS depending on role, background alignment checks).

Avoid generic templates. Keep the tone inspiring, precise, and professional.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("Gemini Analyze Error:", error);
      res.status(500).json({ error: error.message || "An error occurred with Gemini." });
    }
  });

  // API Route: Cover Letter Builder
  app.post("/api/gemini/cover-letter", async (req, res) => {
    try {
      const { company, role, keySkills } = req.body;
      if (!company || !role) {
        return res.status(400).json({ error: "Company and role are required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured in Settings > Secrets." });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `Draft a concise, high-impact, professional Singapore-style cover letter pitch (approx 200-250 words) for:
Company: ${company}
Role: ${role}
Key strength or customized highlight: ${keySkills || "High-skilled contributor eager to join Singapore's digital workforce"}

The cover letter should look professional, flow seamlessly, emphasize alignment with Singapore's digital initiative/industry leadership, and display excellent readiness to collaborate with diverse teams under MOM expectations. Use crisp, compelling business English. Format as clean Markdown.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("Gemini Cover Letter Error:", error);
      res.status(500).json({ error: error.message || "An error occurred with Gemini." });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
