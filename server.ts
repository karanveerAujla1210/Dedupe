import express from "express";
import path from "path";
import multer from "multer";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

const upload = multer({ storage: multer.memoryStorage() });
const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// Initialize Gemini Client Lazily/Safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health Check Endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "AuditPro Enterprise API", timestamp: new Date().toISOString() });
});

// AI Bank Statement Analysis Endpoint
app.post("/api/ai/analyze-statement", upload.single("file"), async (req, res) => {
  try {
    const ai = getGeminiClient();
    const promptText = req.body.prompt || "Perform a detailed bank statement audit. Identify monthly salary credits, recurring EMI obligations, circular funds transfer suspicions, cash withdrawal velocity, high-risk bounces, and account stability score.";
    const rawTextData = req.body.textData || "";

    const contents: any[] = [];
    
    if (req.file) {
      const mimeType = req.file.mimetype || "application/pdf";
      const base64Data = req.file.buffer.toString("base64");
      contents.push({
        inlineData: {
          mimeType,
          data: base64Data,
        },
      });
    }

    if (rawTextData) {
      contents.push({ text: `Raw Statement Excerpt:\n${rawTextData}` });
    }

    contents.push({ text: promptText });

    const systemInstruction = `
You are an expert AI Bank Statement Underwriting & Forensic Auditor for Indian & global banking institutions.
Analyze the provided bank statement data and output structured JSON with the following schema:
- riskScore: number from 300 to 900 (Credit/Risk score)
- overallVerdict: string ("QUALIFIED", "NEEDS_REVIEW", "HIGH_RISK", "REJECTED")
- salaryAnalysis: object with monthlyIncome (number), detectedEmployer (string), salaryDate (string), stabilityConfidence (number 0-100)
- totalEmiObligation: number (total monthly EMI obligations detected)
- detectedEmis: array of objects { lenderName: string, amount: number, frequency: string, dayOfMonth: number, status: string }
- circularTransactionRisk: object { detected: boolean, score: number 0-100, details: string }
- cashWithdrawalVelocity: object { monthlyAverage: number, ratioToIncome: number, riskLevel: string }
- bouncesAndPenalties: object { inwardBounces: number, outwardBounces: number, totalPenaltyFees: number }
- auditFindings: array of objects { category: string, severity: "CRITICAL"|"WARNING"|"INFO", title: string, description: string, evidence: string }
- monthlyTrends: array of objects { month: string, credits: number, debits: number, closingBalance: number, detectedSalary: number }
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts: contents },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            overallVerdict: { type: Type.STRING },
            salaryAnalysis: {
              type: Type.OBJECT,
              properties: {
                monthlyIncome: { type: Type.NUMBER },
                detectedEmployer: { type: Type.STRING },
                salaryDate: { type: Type.STRING },
                stabilityConfidence: { type: Type.NUMBER },
              },
            },
            totalEmiObligation: { type: Type.NUMBER },
            detectedEmis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  lenderName: { type: Type.STRING },
                  amount: { type: Type.NUMBER },
                  frequency: { type: Type.STRING },
                  dayOfMonth: { type: Type.NUMBER },
                  status: { type: Type.STRING },
                },
              },
            },
            circularTransactionRisk: {
              type: Type.OBJECT,
              properties: {
                detected: { type: Type.BOOLEAN },
                score: { type: Type.NUMBER },
                details: { type: Type.STRING },
              },
            },
            cashWithdrawalVelocity: {
              type: Type.OBJECT,
              properties: {
                monthlyAverage: { type: Type.NUMBER },
                ratioToIncome: { type: Type.NUMBER },
                riskLevel: { type: Type.STRING },
              },
            },
            bouncesAndPenalties: {
              type: Type.OBJECT,
              properties: {
                inwardBounces: { type: Type.NUMBER },
                outwardBounces: { type: Type.NUMBER },
                totalPenaltyFees: { type: Type.NUMBER },
              },
            },
            auditFindings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  severity: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  evidence: { type: Type.STRING },
                },
              },
            },
            monthlyTrends: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  month: { type: Type.STRING },
                  credits: { type: Type.NUMBER },
                  debits: { type: Type.NUMBER },
                  closingBalance: { type: Type.NUMBER },
                  detectedSalary: { type: Type.NUMBER },
                },
              },
            },
          },
        },
      },
    });

    const parsedJson = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsedJson });
  } catch (err: any) {
    console.error("AI Statement Analysis Error:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to analyze statement" });
  }
});

// AI Underwriting Lead Risk Scoring Endpoint
app.post("/api/ai/lead-assessment", async (req, res) => {
  try {
    const ai = getGeminiClient();
    const { leadData } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Perform comprehensive credit risk underwriting for borrower lead:
${JSON.stringify(leadData, null, 2)}
Return recommendation, key risk flags, debt service capacity analysis, and approved maximum loan limit.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            grade: { type: Type.STRING },
            approvalStatus: { type: Type.STRING },
            maxRecommendedSanction: { type: Type.NUMBER },
            fovrPercentage: { type: Type.NUMBER },
            summaryNote: { type: Type.STRING },
            positiveIndicators: { type: Type.ARRAY, items: { type: Type.STRING } },
            redFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    });

    res.json({ success: true, assessment: JSON.parse(response.text || "{}") });
  } catch (err: any) {
    console.error("AI Lead Assessment Error:", err);
    res.status(500).json({ success: false, error: err.message || "Failed to assess lead" });
  }
});

// Mount Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AuditPro Enterprise Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
