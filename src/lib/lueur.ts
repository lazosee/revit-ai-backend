import { sendToClaude } from './claude'

export async function askLueur(userRequest: string) {
	try {
		const prompt = `This is the user request: ${userRequest}`
		const code = await sendToClaude(prompt)
		return code
	} catch (error) {
		console.error('Error in askLueur: \n', error)
		throw error
	}
}
