import { geminiApiKey } from './Constants';
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(geminiApiKey);

export const generateMovieRecommendations = async (userMood) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `Based on this mood: "${userMood}", suggest 10 movies that would be perfect. 
    For each movie, provide:
    - Title only
    
    Make sure the response is valid array with string title only. Give exactly 10 movie titles.`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();

    
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
};
