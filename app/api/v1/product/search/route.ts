import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const name = searchParams.get('name')

        if (!name || name.length < 2) {
            return NextResponse.json([])
        }

        const products = await prisma.product.findMany({
            where: {
                AND: [
                    { status: 1 },
                    {
                        OR: [
                            { productName: { contains: name } },
                            { description: { contains: name } },
                            { seoKeywords: { contains: name } }
                        ]
                    }
                ]
            },
            include: {
                images: {
                    where: { isMain: 1 },
                    take: 1
                }
            },
            take: 10,
            orderBy: { views: 'desc' }
        })

        const formattedProducts = products.map(product => ({
            id: product.id,
            product_name: product.productName,
            slug: product.slug,
            seo_title: product.seoTitle,
            seo_description: product.seoDescription,
            seo_keywords: product.seoKeywords,
            sku: product.sku,
            status: product.status,
            status_label: product.status === 1 ? 'Активный' : 'Неактивный',
            image: product.images[0] ? {
                id: product.images[0].id,
                path: product.images[0].path,
                uuid: product.images[0].uuid,
                is_main: product.images[0].isMain
            } : null
        }))

        return NextResponse.json(formattedProducts)
    } catch (error) {
        console.error('Product search error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
