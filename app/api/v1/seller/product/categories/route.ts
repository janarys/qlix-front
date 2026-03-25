import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
    try {
        const categories = await prisma.category.findMany({
            orderBy: { categoryName: 'asc' }
        })

        return NextResponse.json(categories.map(category => ({
            id: category.id,
            category_name: category.categoryName,
            slug: category.slug,
            description: category.description
        })))

    } catch (error) {
        console.error('Categories fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
