import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Pricing Tool Endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      const {
        description,
        freelancerLevel,
        clientCountry,
        freelancerCountry,
        deadline,
        pricingType,
      } = req.body;

      if (!description) {
        return res.status(400).json({ error: "Project description is required" });
      }

      const prompt = `
You are a freelancer pricing reality checker and strategist.
Analyze the following freelance project request and the freelancer's context to provide realistic market pricing and communication advice.

PROJECT DESCRIPTION:
${description}

CONTEXT:
- Freelancer Experience Level: ${freelancerLevel}
- Client Location: ${clientCountry}
- Freelancer Location: ${freelancerCountry}
- Deadline Urgency: ${deadline}
- Pricing Type: ${pricingType}

Extract the project scope and estimate realistic market pricing based on the provided locations, experience, and urgency. 
Always consider regional pricing differences when comparing the client location with the freelancer location. 
Provide a range, and explain your reasoning simply.
Generate a client-ready quote message, justification, and negotiation advice.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              scope: {
                type: Type.OBJECT,
                properties: {
                  project_type: { type: Type.STRING, description: "Type of project (e.g. Website, Copywriting, Design)" },
                  deliverables: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key deliverables" },
                  estimated_complexity: { type: Type.STRING, description: "low, medium, or high" },
                  estimated_hours: { type: Type.STRING, description: "e.g., '10-20 hours'" },
                  assumptions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "What is unclear or missing" }
                },
                required: ["project_type", "deliverables", "estimated_complexity", "estimated_hours", "assumptions"]
              },
              pricing: {
                type: Type.OBJECT,
                properties: {
                  market_insights: { 
                    type: Type.STRING, 
                    description: "Explanation of regional differences between client and freelancer pricing expectations." 
                  },
                  recommended_price_range: { 
                    type: Type.STRING, 
                    description: "The formatted recommended price range e.g., $1,200 - $1,800" 
                  },
                  recommended_price_target: { 
                    type: Type.STRING, 
                    description: "The specific recommended target price e.g., $1,500" 
                  },
                  price_low: {
                    type: Type.INTEGER,
                    description: "Numeric low end value of the recommended price range."
                  },
                  price_high: {
                    type: Type.INTEGER,
                    description: "Numeric high end value of the recommended price range."
                  },
                  price_target: {
                    type: Type.INTEGER,
                    description: "Numeric target recommended price."
                  },
                  reasoning: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING }, 
                    description: "Given reasons for this price like time, complexity, regional." 
                  },
                },
                required: ["market_insights", "recommended_price_range", "recommended_price_target", "price_low", "price_high", "price_target", "reasoning"]
              },
              communication: {
                type: Type.OBJECT,
                properties: {
                  quote_message: { type: Type.STRING, description: "Client-ready quote message (professional, simple)" },
                  justification: { type: Type.STRING, description: "Justification for pricing" },
                  pushback_response: { type: Type.STRING, description: "Polite response if client says 'too expensive'" },
                  reduced_scope_options: { type: Type.STRING, description: "Version with reduced scope options" }
                },
                required: ["quote_message", "justification", "pushback_response", "reduced_scope_options"]
              }
            },
            required: ["scope", "pricing", "communication"]
          },
        },
      });

      const responseText = response.text;
      
      try {
        const jsonResponse = JSON.parse(responseText || "{}");
        res.json(jsonResponse);
      } catch (e) {
        console.error("Failed to parse AI response as JSON", e);
        res.status(500).json({ error: "Failed to parse AI response" });
      }

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "An error occurred while analyzing pricing." });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on http://localhost:3000");
  });
}

startServer();
