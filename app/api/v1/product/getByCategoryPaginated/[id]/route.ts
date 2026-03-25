import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const categoryId = parseInt(params.id)
        const { searchParams } = new URL(request.url)
        const page = parseInt(searchParams.get('page') || '1')
        const perPage = parseInt(searchParams.get('perPage') || '15')
        const sortBy = searchParams.get('sortBy') || 'popularity'
        const skip = (page - 1) * perPage

        if (isNaN(categoryId)) {
            return NextResponse.json({ error: 'Invalid category ID' }, { status: 400 })
        }

        // Build order by clause
        let orderBy: any = { createdAt: 'desc' }
        switch (sortBy) {
            case 'popularity':
                orderBy = { views: 'desc' }
                break
            case 'rating':
                orderBy = { rating: 'desc' }
                break
            case 'newest':
                orderBy = { createdAt: 'desc' }
                break
            default:
                orderBy = { views: 'desc' }
        }

        const products = await prisma.product.findMany({
            where: {
                categoryId,
                status: 1
            },
            include: {
                images: {
                    where: { isMain: 1 },
                    take: 1
                }
            },
            orderBy,
            skip,
            take: perPage
        })

        const total = await prisma.product.count({
            where: {
                categoryId,
                status: 1
            }
        })

        const formattedProducts = products.map(product => ({
            id: product.id,
            product_name: product.productName,
            slug: product.slug,
            seo_title: product.seoTitle,
            seo_description: product.seoDescription,
            seo_keywords: product.seoKeywords,
            description: product.description,
            price: product.price,
            sku: product.sku,
            status: product.status,
            status_label: product.status === 1 ? 'Активный' : 'Неактивный',
            review_count: product.reviewCount,
            views: product.views,
            rating: product.rating,
            image: product.images[0] ? {
                id: product.images[0].id,
                path: product.images[0].path,
                uuid: product.images[0].uuid,
                is_main: product.images[0].isMain
            } : null,
            created_at: product.createdAt.toISOString()
        }))

        return NextResponse.json({
            data: formattedProducts,
            meta: {
                current_page: page,
                from: skip + 1,
                last_page: Math.ceil(total / perPage),
                links: [],
                path: request.url,
                per_page: perPage,
                to: Math.min(skip + perPage, total),
                total
            }
        })
    } catch (error) {
        console.error('Category products fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
