import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const perPage = parseInt(searchParams.get('perPage') || '30')
    const skip = (page - 1) * perPage

    const products = await prisma.product.findMany({
      where: { status: 1 },
      include: {
        images: {
          where: { isMain: 1 },
          take: 1
        },
        category: true,
        user: {
          select: {
            companyName: true,
            firstName: true,
            lastName: true
          }
        }
      },
      orderBy: { views: 'desc' },
      skip,
      take: perPage
    })

    const total = await prisma.product.count({
      where: { status: 1 }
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
    console.error('Popular products fetch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
