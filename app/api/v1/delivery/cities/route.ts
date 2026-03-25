import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const name = searchParams.get('name')

        let cities
        if (name && name.length > 0) {
            cities = await prisma.city.findMany({
                where: {
                    name: { contains: name }
                },
                take: 10,
                orderBy: { name: 'asc' }
            })
        } else {
            cities = await prisma.city.findMany({
                take: 10,
                orderBy: { name: 'asc' }
            })
        }

        const formattedCities = cities.map(city => ({
            id: city.id,
            name: city.name,
            code: city.code,
            region: city.region
        }))

        return NextResponse.json({
            data: formattedCities
        })
    } catch (error) {
        console.error('Cities fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
