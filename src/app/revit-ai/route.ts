import { askLueur } from '@/lib/lueur'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
	const url = new URL(req.url)
	const apiKey = req.headers.get('x-api-key') || url.searchParams.get('api_key')

	if (!apiKey || apiKey !== process.env.ENDPOINT_API_KEY) {
		return NextResponse.json({ error: 'Unauthorised!' }, { status: 401 })
	}

	try {
		if (!url.searchParams.has('instruction')) {
			return NextResponse.json(
				{ error: 'Please provide an instruction for Lueur Assistant in your query parameters.' },
				{ status: 400 }
			)
		}
		const userInstruction = url.searchParams.get('instruction') as string

		const answer = await askLueur(userInstruction)
		return NextResponse.json({ answer }, { status: 200 })
	} catch (error) {
		console.error('Error: \n', error)
		return NextResponse.json({ error: 'An error occurred', stack: error }, { status: 500 })
	}
}
