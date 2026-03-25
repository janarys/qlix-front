import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const productId = parseInt(params.id)

    if (isNaN(productId)) {
      return NextResponse.json({ error: 'Invalid product ID' }, { status: 400 })
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        images: true,
        category: {
          include: {
            parent: {
              include: {
                parent: true
              }
            }
          }
        },
        user: {
          select: {
            id: true,
            companyName: true,
            firstName: true,
            lastName: true
          }
        }
      }
    })

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    // Build breadcrumbs
    const breadcrumbs = []
    if (product.category?.parent?.parent) {
      breadcrumbs.push({
        title: product.category.parent.parent.categoryName,
        slug: `/catalog/${product.category.parent.parent.slug}`
      })
    }
    if (product.category?.parent) {
      breadcrumbs.push({
        title: product.category.parent.categoryName,
        slug: `/catalog/${product.category.parent.slug}`
      })
    }
    if (product.category) {
      breadcrumbs.push({
        title: product.category.categoryName,
        slug: `/catalog/${product.category.slug}`
      })
    }

    const formattedProduct = {
      id: product.id,
      product_name: product.productName,
      slug: product.slug,
      seo_title: product.seoTitle,
      seo_description: product.seoDescription,
      seo_keywords: product.seoKeywords,
      description: product.description,
      full_description: product.fullDescription,
      price: product.price,
      sku: product.sku,
      status: product.status,
      status_label: product.status === 1 ? 'Активный' : 'Неактивный',
      review_count: product.reviewCount,
      views: product.views,
      rating: product.rating,
      images: product.images.map(img => ({
        id: img.id,
        path: img.path,
        uuid: img.uuid,
        is_main: img.isMain
      })),
      breadcrumbs,
      sellers: [{
        id: product.user.id,
        name: product.user.companyName || `${product.user.firstName} ${product.user.lastName}` || 'Продавец'
      }],
      created_at: product.createdAt.toISOString()
    }

    return NextResponse.json(formattedProduct)
  } catch (error) {
    console.error('Product details fetch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
