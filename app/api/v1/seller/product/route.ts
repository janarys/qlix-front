import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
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

        const {
            product_name,
            category_id,
            price,
            status,
            description,
            full_description,
            sku,
            seo_title,
            seo_description,
            seo_keywords,
            images
        } = await request.json()

        if (!product_name || !category_id || !price) {
            return NextResponse.json({ error: 'Product name, category, and price are required' }, { status: 400 })
        }

        // Generate slug from product name
        const slug = product_name
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim()

        // Check if slug already exists
        const existingProduct = await prisma.product.findUnique({
            where: { slug }
        })

        let finalSlug = slug
        if (existingProduct) {
            finalSlug = `${slug}-${Date.now()}`
        }

        const product = await prisma.product.create({
            data: {
                productName: product_name,
                slug: finalSlug,
                description: description || '',
                fullDescription: full_description || '',
                price: parseFloat(price),
                sku: sku || '',
                status: parseInt(status) || 1,
                seoTitle: seo_title || product_name,
                seoDescription: seo_description || description || '',
                seoKeywords: seo_keywords || '',
                userId: payload.userId,
                categoryId: parseInt(category_id),
                images: images && images.length > 0 ? {
                    create: images.map((imageUuid: string, index: number) => ({
                        path: `/uploads/${imageUuid}`,
                        uuid: imageUuid,
                        isMain: index === 0 ? 1 : 0
                    }))
                } : undefined
            },
            include: {
                images: true,
                category: true
            }
        })

        return NextResponse.json({
            id: product.id,
            message: 'Product created successfully'
        })

    } catch (error) {
        console.error('Product creation error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
