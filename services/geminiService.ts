
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, FundRecommendation } from "../types";

export async function getInvestmentRecommendation(profile: UserProfile, preferredCategory?: string): Promise<FundRecommendation> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const categoryConstraint = preferredCategory 
    ? `IMPORTANT: You MUST strictly recommend 3 different real-world funds within the "${preferredCategory}" category.`
    : `Recommend a mix of 3 real-world Indian mutual fund types (e.g., 1 Index, 1 Large Cap, 1 Hybrid) suitable for the user's risk level.`;

  const prompt = `
    Act as a professional financial advisor for the Indian market. Provide 3 specific fund recommendations.
    
    User Profile:
    - Age: ${profile.age}
    - Monthly Savings: ₹${profile.monthlySavings}
    - Risk Appetite: ${profile.riskComfort}
    - Investment Horizon: ${profile.durationYears} years
    
    ${categoryConstraint}
    
    For each fund, include:
    1. Name of the fund (Real Indian Mutual Fund names).
    2. Category (e.g. Large Cap, Debt, etc).
    3. Estimated Current NAV (price).
    4. Estimated 52-week High/Low prices.
    5. Why it fits this specific user.
    
    Return a JSON response following the specified schema.
    "potentialGrowth" should represent the aggregate growth of the total monthly SIP across all recommendations.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          funds: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                category: { type: Type.STRING },
                currentNav: { type: Type.NUMBER },
                oneYearHigh: { type: Type.NUMBER },
                oneYearLow: { type: Type.NUMBER },
                expectedReturns: { type: Type.NUMBER },
                safetyScore: { type: Type.NUMBER },
                explanation: { type: Type.STRING },
                pros: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["name", "category", "currentNav", "oneYearHigh", "oneYearLow", "expectedReturns", "safetyScore", "explanation", "pros"]
            }
          },
          potentialGrowth: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                year: { type: Type.NUMBER },
                balance: { type: Type.NUMBER }
              },
              required: ["year", "balance"]
            }
          }
        },
        required: ["summary", "funds", "potentialGrowth"]
      }
    }
  });

  return JSON.parse(response.text) as FundRecommendation;
}
