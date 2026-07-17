
import { GoogleGenAI, Type } from "@google/genai";
import { SubjectGrade } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTranscript = async (base64Image: string): Promise<SubjectGrade[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: "Extract subject names and grades from this academic result slip. Provide the results in a structured format.",
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING, description: "Name of the subject (e.g., Mathematics, Biology)" },
            grade: { type: Type.STRING, description: "Letter grade or numerical grade (e.g., A, 85%)" },
            score: { type: Type.NUMBER, description: "The normalized GPA score equivalent (0-4 scale) if possible, otherwise map A=4, B=3, C=2, D=1, F=0" }
          },
          required: ["subject", "grade", "score"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]").map((item: any, index: number) => ({
      ...item,
      id: `extracted-${index}`
    }));
  } catch (e) {
    console.error("Failed to parse OCR response", e);
    return [];
  }
};

export const getCareerAdvice = async (
  grades: SubjectGrade[], 
  chatHistory: {role: 'user' | 'assistant', content: string}[]
) => {
  const profileSummary = grades.map(g => `${g.subject}: ${g.grade}`).join(', ');
  
  const systemInstruction = `You are UniAid's Senior Career Counselor. 
  You are encouraging, professional, and data-driven. 
  The student has the following grade profile: ${profileSummary}. 
  Your goal is to suggest specific degrees, university tiers, and long-term career outlooks based on their strengths. 
  You MUST suggest and recommend both local universities in Kenya (such as University of Nairobi, Strathmore University, Jomo Kenyatta University of Agriculture and Technology (JKUAT), Kenyatta University, USIU-Africa, etc.) and international universities (such as Stanford, Harvard, Oxford, MIT, University of Toronto, Imperial College London, etc.) matching their academic performance.
  If they have high marks in STEM, suggest engineering or medicine. If high marks in Humanities, suggest Law or Social Sciences.
  Keep responses structured, helpful, and optimistic yet realistic. Use Markdown for formatting.`;

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    }
  });

  // Since we want to handle the history manually or through the instance:
  // For simplicity in this demo, we'll just send the latest message.
  const latestMessage = chatHistory[chatHistory.length - 1].content;
  const result = await chat.sendMessage({ message: latestMessage });
  
  return result.text;
};
