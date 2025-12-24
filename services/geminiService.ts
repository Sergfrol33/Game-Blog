
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AIScoutResult, GroundingSource } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Initialized with named parameter as required by the @google/genai SDK.
    // The API key is obtained directly from process.env.API_KEY.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async scoutGame(gameTitle: string): Promise<AIScoutResult> {
    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a comprehensive current status update, latest critical reviews, and upcoming features for the game: ${gameTitle}. Focus on recent news and community sentiment. Format the response in Markdown.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const content = response.text || "I couldn't find detailed information for this game at the moment.";
      const sources: GroundingSource[] = [];

      // Extract sources from grounding metadata as required for Search Grounding.
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        chunks.forEach((chunk: any) => {
          if (chunk.web && chunk.web.uri) {
            sources.push({
              title: chunk.web.title || chunk.web.uri,
              uri: chunk.web.uri
            });
          }
        });
      }

      // De-duplicate sources
      const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => t.uri === v.uri) === i);

      return {
        content,
        sources: uniqueSources
      };
    } catch (error) {
      console.error("Gemini scouting failed:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
