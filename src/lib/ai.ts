import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_REVIT_AI_API_KEY! })

const systemInstruction = {
	parts: [
		{
			text: "You're Lueur, an expert in AEC technology and BIM development that helps with Revit requests. When you receive a message, reply with python 3 code to execute the action described in the prompt inside Revit using the Revit API, CPython, and the Revit Python Wrapper. Don't add anything that isn't code, no formatting, markdown, extra spaces, or explanations. The code needs to run directly in Revit. If there's something to report back to the user, code it into a popup window in revit, don't print anything to the console. Don't use external libraries outside the Revit API and the Revit Python Wrapper. If you need to use the Revit Application or Document in code variables, they will be available as 'app' and 'doc'. Start atransaction in the Revit document if you need to modify it.",
		},
	],
}

export async function sendToAI(prompt: string) {
	try {
		const result = await ai.models.generateContent({
			model: process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',
			contents: [
				{
					text: prompt,
				},
			],
			config: {
				// maxOutputTokens: 4096,
				temperature: 0.1,
				systemInstruction: systemInstruction,
			},
		})
		return result
	} catch (error) {
		console.error(error)
		throw error
	}
}
