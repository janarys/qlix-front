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

        const formData = await request.formData()
        const file = formData.get('file') as File
        const categoryId = formData.get('category_id') as string

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        if (!categoryId) {
            return NextResponse.json({ error: 'Category ID is required' }, { status: 400 })
        }

        // Read the Excel file
        const buffer = await file.arrayBuffer()
        const workbook = await import('xlsx').then(xlsx => xlsx.read(buffer))
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const data = await import('xlsx').then(xlsx => xlsx.utils.sheet_to_json(worksheet))

        if (!data || data.length === 0) {
            return NextResponse.json({ error: 'No data found in file' }, { status: 400 })
        }

        const results = {
            success: 0,
            errors: 0,
            details: [] as any[]
        }

        // Process each row
        for (let i = 0; i < data.length; i++) {
            const row = data[i] as any

            try {
                // Extract product data from Excel row
                const productName = row['Название'] || row['Name'] || row['Product Name'] || row['product_name']
                const price = row['Цена'] || row['Price'] || row['price']
                const sku = row['Артикул'] || row['SKU'] || row['sku'] || row['Артикул']
                const description = row['Описание'] || row['Description'] || row['description']
                const fullDescription = row['Полное описание'] || row['Full Description'] || row['full_description']

                if (!productName || !price) {
                    results.errors++
                    results.details.push({
                        row: i + 1,
                        error: 'Missing product name or price',
                        data: row
                    })
                    continue
                }

                // Generate slug
                const slug = productName
                    .toLowerCase()
                    .replace(/[^a-z0-9\s-]/g, '')
                    .replace(/\s+/g, '-')
                    .replace(/-+/g, '-')
                    .trim()

                // Check if product already exists
                const existingProduct = await prisma.product.findUnique({
                    where: { slug }
                })

                let finalSlug = slug
                if (existingProduct) {
                    finalSlug = `${slug}-${Date.now()}-${i}`
                }

                // Create product
                const product = await prisma.product.create({
                    data: {
                        productName: productName.toString(),
                        slug: finalSlug,
                        description: description ? description.toString() : '',
                        fullDescription: fullDescription ? fullDescription.toString() : '',
                        price: parseFloat(price.toString()),
                        sku: sku ? sku.toString() : '',
                        status: 1,
                        seoTitle: productName.toString(),
                        seoDescription: description ? description.toString() : '',
                        seoKeywords: '',
                        userId: payload.userId,
                        categoryId: parseInt(categoryId)
                    }
                })

                results.success++
                results.details.push({
                    row: i + 1,
                    success: true,
                    productId: product.id,
                    productName: productName
                })

            } catch (error) {
                results.errors++
                results.details.push({
                    row: i + 1,
                    error: error instanceof Error ? error.message : 'Unknown error',
                    data: row
                })
            }
        }

        return NextResponse.json({
            message: `Import completed. Success: ${results.success}, Errors: ${results.errors}`,
            results
        })

    } catch (error) {
        console.error('Product import error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
