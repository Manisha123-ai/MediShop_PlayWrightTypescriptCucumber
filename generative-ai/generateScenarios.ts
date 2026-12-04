import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';
import { writeFileSync } from 'fs';

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

async function generateScenarios() {
    const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: `
            Application: MediShop WebApp
            Framework: Playwright with TypeScript and Cucumber BDD
            Module: Login
            Fields: Email and Password

            Generate 3 positive and 3 negative login scenarios.
            Use Gherkin syntax.
            Start each step with User.
            Use double quotes for field names.
            Do not assume unsupported application functionality.
            Do not invent exact error messages.
            Return only feature file content.
            Do not include explanations or implementation code.
        `
    });
    console.log(response.text);
    if (response.text) {
    writeFileSync('generative-ai/generatedScenarios.txt', response.text);
    console.log('Scenarios generated and saved successfully');
}
}

generateScenarios();