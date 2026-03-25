import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
    try {
        const statuses = {
            '1': 'Активный',
            '0': 'Неактивный'
        }

        return NextResponse.json(statuses)

    } catch (error) {
        console.error('Statuses fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
