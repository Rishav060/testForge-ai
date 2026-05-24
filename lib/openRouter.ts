import OpenAI from "openai";
import type { GenerateRequest } from "@/types";

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function generateTestSuite(request: GenerateRequest) {
  try {
    const prompt = `
You are an expert QA engineer AI agent.

Analyze the following software requirement and generate:

1. Unit Test Cases
2. Integration Test Cases
3. Edge Cases
4. Security Test Cases
5. Validation Checks
6. Risk Analysis
7. Severity Labels

Requirement:
${request.requirement}

Framework:
${request.framework}

Project Type:
${request.projectType}

IMPORTANT:
Return ONLY raw valid JSON.
Do not add markdown.
Do not add explanations.
Do not add intro text.
Do not use code fences.

Expected JSON structure:
{
  "requirement": "string",
  "unitTests": [],
  "integrationTests": [],
  "edgeCases": [],
  "securityTests": [],
  "coverageAnalysis": {
    "totalTests": 0,
    "coverageScore": 0,
    "riskAreas": [],
    "suggestions": []
  }
}
`;

    const completion = await client.chat.completions.create({
      model: "openai/gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are an expert QA automation architect and testing specialist.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const raw =
      completion.choices[0]?.message?.content || "{}";

    try {
      return JSON.parse(raw);
    } catch {
      return {
        requirement: request.requirement,
        unitTests: [],
        integrationTests: [],
        edgeCases: [],
        securityTests: [],
        coverageAnalysis: {
          totalTests: 0,
          coverageScore: 0,
          riskAreas: [],
          suggestions: [],
        },
        generatedAt: new Date().toISOString(),
        rawOutput: raw,
      };
    }
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}