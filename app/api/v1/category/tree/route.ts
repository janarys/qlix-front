import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const categories = await prisma.category.findMany({
      where: { parentId: null },
      include: {
        children: {
          include: {
            children: {
              include: {
                _count: {
                  select: {
                    products: true
                  }
                }
              }
            },
            _count: {
              select: {
                products: true
              }
            }
          }
        },
        _count: {
          select: {
            products: true
          }
        }
      },
      orderBy: { categoryName: 'asc' }
    })

    const formatCategory = (category: any): any => ({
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
      product_count: category._count.products,
      sub_categories: category.children?.map((child: any) => formatCategory(child)) || []
    })

    const formattedCategories = categories.map(formatCategory)

    return NextResponse.json(formattedCategories)
  } catch (error) {
    console.error('Category tree fetch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
