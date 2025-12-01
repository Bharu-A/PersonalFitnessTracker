import { GoogleGenerativeAI } from "@google/generative-ai";

export async function getAIAdvice(apiKey, habits, entry, score) {
    if (!apiKey) return "Please enter your Gemini API Key in settings to get personalized advice.";

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
        You are a high-performance life coach. 
        Here is my daily data:
        Score: ${score}/100
        Habits Completed: ${JSON.stringify(entry)}
        Habit Definitions: ${JSON.stringify(habits.map(h => h.label))}
        
        Give me a short, punchy, motivational analysis of my day. 
        If score is low, be tough but encouraging. 
        If high, challenge me to go further.
        Keep it under 50 words. Use emojis.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("AI Error:", error);
        return "AI connection failed. Check your API key or try again later.";
    }
}
