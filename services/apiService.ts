import { ApiAnalysisResult } from '../types';

// The new API endpoint and authentication token from the problem description
const API_BASE_URL = 'http://localhost:8000/api/v1';
const API_TOKEN = '85588a9591083c828a4f3453f60fd72bd545e329394fe347f6622b07efb52bf4';

/**
 * Calls the backend API to process a document URL against a list of questions.
 * @param documentUrl The URL of the document to be analyzed.
 * @param questions An array of questions to ask about the document.
 * @returns A promise that resolves to the API's analysis result.
 */
export const processBatchQuery = async (documentUrl: string, questions: string[]): Promise<ApiAnalysisResult> => {
    const endpoint = `${API_BASE_URL}/hackrx/run`;

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${API_TOKEN}`
            },
            body: JSON.stringify({
                "documents": documentUrl,
                "questions": questions
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `API request failed with status ${response.status}`);
        }

        const result: ApiAnalysisResult = await response.json();
        return result;

    } catch (error) {
        console.error("Error calling the processing API:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to get a response from the server. Details: ${error.message}`);
        }
        throw new Error("An unknown error occurred while contacting the server.");
    }
};