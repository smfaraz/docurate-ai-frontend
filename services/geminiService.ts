import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Decision, JustificationDetail } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        decision: {
            type: Type.STRING,
            enum: [Decision.APPROVED, Decision.REJECTED, Decision.NEEDS_REVIEW],
            description: "The final verdict for the query."
        },
        payoutAmount: {
            type: Type.NUMBER,
            description: "The calculated payout amount based on the policy. Should be 0 if rejected or not applicable."
        },
        summary: {
            type: Type.STRING,
            description: "A concise, one-sentence summary of the decision and key reason."
        },
        justificationDetails: {
            type: Type.ARRAY,
            description: "A list of all clauses and reasons that justify the decision.",
            items: {
                type: Type.OBJECT,
                properties: {
                    clause: {
                        type: Type.STRING,
                        description: "The exact, verbatim text of the relevant clause from the policy document."
                    },
                    reasoning: {
                        type: Type.STRING,
                        description: "A clear explanation of how this clause applies to the user's query and influences the decision."
                    },
                    decisionImpact: {
                        type: Type.STRING,
                        enum: ["Supports Approval", "Supports Rejection", "Informational"],
                        description: "The role this clause plays in the final decision."
                    }
                },
                required: ["clause", "reasoning", "decisionImpact"]
            }
        }
    },
    required: ["decision", "payoutAmount", "summary", "justificationDetails"]
};


const systemInstruction = `You are an expert AI assistant specializing in insurance policy analysis. Your role is to meticulously analyze a given policy document against a user's query. Extract key details from the query and cross-reference them with the policy's rules, coverages, and exclusions. Your response must be a decision ('Approved', 'Rejected', or 'Needs More Information'), a calculated payout amount (0 if not applicable), and a brief summary. Crucially, you must provide detailed justifications, citing the exact policy clauses that underpin your decision. Your output must be a single, valid JSON object adhering to the specified schema, with no additional commentary.`;

export const processQuery = async (policyDocument: string, userQuery: string): Promise<AnalysisResult> => {
    try {
        const prompt = `
        POLICY DOCUMENT:
        ---
        ${policyDocument}
        ---

        USER QUERY:
        ---
        ${userQuery}
        ---
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.1,
            },
        });
        
        const jsonText = response.text.trim();
        const result: AnalysisResult = JSON.parse(jsonText);
        return result;

    } catch (error) {
        console.error("Error processing query with Gemini API:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to get a valid response from the AI. Details: ${error.message}`);
        }
        throw new Error("An unknown error occurred while processing the query.");
    }
};