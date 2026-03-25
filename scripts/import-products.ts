import { PrismaClient } from '@prisma/client'
import * as XLSX from 'xlsx'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

interface ProductRow {
    'Название'?: string
    'Name'?: string
    'Product Name'?: string
    'product_name'?: string
    'Цена'?: number
    'Price'?: number
    'price'?: number
    'Артикул'?: string
    'SKU'?: string
    'sku'?: string
    'Описание'?: string
    'Description'?: string
    'description'?: string
    'Полное описание'?: string
    'Full Description'?: string
    'full_description'?: string
}

async function importProductsFromExcel(filePath: string, sellerId: number, categoryId: number) {
    try {
        console.log(`Reading Excel file: ${filePath}`)

        // Check if file exists
        if (!fs.existsSync(filePath)) {
            console.error(`File not found: ${filePath}`)
            return
        }

        // Read Excel file
        const workbook = XLSX.readFile(filePath)
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const data: ProductRow[] = XLSX.utils.sheet_to_json(worksheet)

        console.log(`Found ${data.length} rows in Excel file`)

        if (data.length === 0) {
            console.log('No data found in Excel file')
            return
        }

        const results = {
            success: 0,
            errors: 0,
            details: [] as any[]
        }

        // Process each row
        for (let i = 0; i < data.length; i++) {
            const row = data[i]

            try {
                // Extract product data from Excel row
                const productName = row['Название'] || row['Name'] || row['Product Name'] || row['product_name']
                const price = row['Цена'] || row['Price'] || row['price']
                const sku = row['Артикул'] || row['SKU'] || row['sku']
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
                    .toString()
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
                        userId: sellerId,
                        categoryId: categoryId,
                        images: {
                            create: {
                                path: '/img/placeholder.jpg',
                                uuid: `placeholder-${Date.now()}-${i}`,
                                isMain: 1
                            }
                        }
                    }
                })

                results.success++
                results.details.push({
                    row: i + 1,
                    success: true,
                    productId: product.id,
                    productName: productName
                })

                console.log(`✓ Created product: ${productName} (ID: ${product.id})`)

            } catch (error) {
                results.errors++
                results.details.push({
                    row: i + 1,
                    error: error instanceof Error ? error.message : 'Unknown error',
                    data: row
                })
                console.error(`✗ Error in row ${i + 1}:`, error)
            }
        }

        console.log('\n=== IMPORT RESULTS ===')
        console.log(`Success: ${results.success}`)
        console.log(`Errors: ${results.errors}`)
        console.log(`Total: ${data.length}`)

        if (results.errors > 0) {
            console.log('\n=== ERRORS ===')
            results.details
                .filter(d => !d.success)
                .forEach(detail => {
                    console.log(`Row ${detail.row}: ${detail.error}`)
                })
        }

        return results

    } catch (error) {
        console.error('Import error:', error)
        throw error
    }
}

async function main() {
    try {
        // Get command line arguments
        const args = process.argv.slice(2)

        if (args.length < 3) {
            console.log('Usage: npm run import-products <excel-file-path> <seller-id> <category-id>')
            console.log('Example: npm run import-products ./dixion.xlsx 1 3')
            process.exit(1)
        }

        const filePath = args[0]
        const sellerId = parseInt(args[1])
        const categoryId = parseInt(args[2])

        console.log(`Importing products from: ${filePath}`)
        console.log(`Seller ID: ${sellerId}`)
        console.log(`Category ID: ${categoryId}`)

        // Verify seller exists
        const seller = await prisma.user.findUnique({
            where: { id: sellerId }
        })

        if (!seller) {
            console.error(`Seller with ID ${sellerId} not found`)
            process.exit(1)
        }

        // Verify category exists
        const category = await prisma.category.findUnique({
            where: { id: categoryId }
        })

        if (!category) {
            console.error(`Category with ID ${categoryId} not found`)
            process.exit(1)
        }

        console.log(`Seller: ${seller.companyName || seller.firstName} ${seller.lastName}`)
        console.log(`Category: ${category.categoryName}`)

        // Import products
        await importProductsFromExcel(filePath, sellerId, categoryId)

    } catch (error) {
        console.error('Script error:', error)
        process.exit(1)
    } finally {
        await prisma.$disconnect()
    }
}

main()
