import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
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

        const productId = parseInt(params.id)

        const product = await prisma.product.findFirst({
            where: {
                id: productId,
                userId: payload.userId
            },
            include: {
                images: true,
                category: true
            }
        })

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 })
        }

        const formattedProduct = {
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
            category_id: product.categoryId,
            category: {
                id: product.category.id,
                category_name: product.category.categoryName,
                slug: product.category.slug
            },
            images: product.images.map(img => ({
                id: img.id,
                path: img.path,
                uuid: img.uuid,
                is_main: img.isMain
            })),
            created_at: product.createdAt.toISOString(),
            updated_at: product.updatedAt.toISOString()
        }

        return NextResponse.json(formattedProduct)

    } catch (error) {
        console.error('Product fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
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

        const productId = parseInt(params.id)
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
            seo_keywords
        } = await request.json()

        // Check if product exists and belongs to user
        const existingProduct = await prisma.product.findFirst({
            where: {
                id: productId,
                userId: payload.userId
            }
        })

        if (!existingProduct) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 })
        }

        // Generate new slug if product name changed
        let slug = existingProduct.slug
        if (product_name && product_name !== existingProduct.productName) {
            slug = product_name
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim()

            // Check if new slug already exists
            const slugExists = await prisma.product.findFirst({
                where: {
                    slug,
                    id: { not: productId }
                }
            })

            if (slugExists) {
                slug = `${slug}-${Date.now()}`
            }
        }

        const updatedProduct = await prisma.product.update({
            where: { id: productId },
            data: {
                productName: product_name || existingProduct.productName,
                slug,
                description: description || existingProduct.description,
                fullDescription: full_description || existingProduct.fullDescription,
                price: price ? parseFloat(price.toString()) : existingProduct.price,
                sku: sku || existingProduct.sku,
                status: status ? parseInt(status.toString()) : existingProduct.status,
                seoTitle: seo_title || existingProduct.seoTitle,
                seoDescription: seo_description || existingProduct.seoDescription,
                seoKeywords: seo_keywords || existingProduct.seoKeywords,
                categoryId: category_id ? parseInt(category_id.toString()) : existingProduct.categoryId
            },
            include: {
                images: true,
                category: true
            }
        })

        return NextResponse.json({
            id: updatedProduct.id,
            message: 'Product updated successfully'
        })

    } catch (error) {
        console.error('Product update error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
