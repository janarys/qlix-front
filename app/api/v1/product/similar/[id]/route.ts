import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const productId = parseInt(params.id)
        const { searchParams } = new URL(request.url)
        const page = parseInt(searchParams.get('page') || '1')
        const perPage = parseInt(searchParams.get('perPage') || '14')
        const skip = (page - 1) * perPage

        if (isNaN(productId)) {
            return NextResponse.json({ error: 'Invalid product ID' }, { status: 400 })
        }

        // Get the product to find its category
        const product = await prisma.product.findUnique({
            where: { id: productId },
            select: { categoryId: true }
        })

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 })
        }

        // Get similar products from the same category
        const similarProducts = await prisma.product.findMany({
            where: {
                categoryId: product.categoryId,
                id: { not: productId },
                status: 1
            },
            include: {
                images: {
                    where: { isMain: 1 },
                    take: 1
                }
            },
            skip,
            take: perPage,
            orderBy: { views: 'desc' }
        })

        const formattedProducts = similarProducts.map(product => ({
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
            data: formattedProducts
        })
    } catch (error) {
        console.error('Similar products fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
