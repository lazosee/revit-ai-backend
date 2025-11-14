import { sendToAI } from './ai'

export async function askLueur(userRequest: string) {
	try {
		const prompt = `This is the user request: ${userRequest}`
		const code = await sendToAI(prompt)
		return code.candidates?.[0].content?.parts?.[0].text
	} catch (error) {
		console.error('Error in askLueur: \n', error)
		throw error
	}
}
