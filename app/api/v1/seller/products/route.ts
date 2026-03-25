import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization')

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const token = authHeader.substring(7)
        const payload = verifyToken(token)

        if (!payload) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const page = parseInt(searchParams.get('page') || '1')
        const perPage = parseInt(searchParams.get('perPage') || '15')
        const skip = (page - 1) * perPage
        const search = searchParams.get('search') || ''
        const status = searchParams.get('status') || ''

        const whereClause: any = {
            userId: payload.userId
        }

        if (search) {
            whereClause.OR = [
                { productName: { contains: search } },
                { sku: { contains: search } }
            ]
        }

        if (status) {
            whereClause.status = parseInt(status)
        }

        const products = await prisma.product.findMany({
            where: whereClause,
            include: {
                images: {
                    where: { isMain: 1 },
                    take: 1
                },
                category: true
            },
            orderBy: { createdAt: 'desc' },
            skip,
            take: perPage
        })

        const total = await prisma.product.count({
            where: whereClause
        })

        const formattedProducts = products.map(product => ({
            id: product.id,
            product_name: product.productName,
            slug: product.slug,
            description: product.description,
            full_description: product.fullDescription,
            price: product.price,
            sku: product.sku,
            status: product.status,
            status_label: product.status === 1 ? 'Активный' : 'Неактивный',
            review_count: product.reviewCount,
            views: product.views,
            rating: product.rating,
            seo_title: product.seoTitle,
            seo_description: product.seoDescription,
            seo_keywords: product.seoKeywords,
            category: {
                id: product.category.id,
                category_name: product.category.categoryName,
                slug: product.category.slug
            },
            image: product.images[0] ? {
                id: product.images[0].id,
                path: product.images[0].path,
                uuid: product.images[0].uuid,
                is_main: product.images[0].isMain
            } : null,
            created_at: product.createdAt.toISOString(),
            updated_at: product.updatedAt.toISOString()
        }))

        return NextResponse.json({
            data: formattedProducts,
            meta: {
                total,
                page,
                perPage,
                totalPages: Math.ceil(total / perPage)
            }
        })

    } catch (error) {
        console.error('Seller products fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
