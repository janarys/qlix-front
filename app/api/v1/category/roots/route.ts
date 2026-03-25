import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const take = searchParams.get('take') ? parseInt(searchParams.get('take')!) : undefined

    const categories = await prisma.category.findMany({
      where: { parentId: null },
      include: {
        _count: {
          select: {
            products: true
          }
        }
      },
      take,
      orderBy: { categoryName: 'asc' }
    })

    const formattedCategories = categories.map(category => ({
      id: category.id,
      category_name: category.categoryName,
      description: category.description,
      slug: category.slug,
      seo_title: category.seoTitle,
      seo_description: category.seoDescription,
      seo_keywords: category.seoKeywords,
      image_path: category.imagePath,
      image_alt: category.imageAlt,
      image_title: category.imageTitle,
      product_count: category._count.products
    }))

    return NextResponse.json(formattedCategories)
  } catch (error) {
    console.error('Categories fetch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
