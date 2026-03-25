import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('Starting database seeding...')

    // Create roles
    const customerRole = await prisma.role.upsert({
        where: { name: 'customer' },
        update: {},
        create: { name: 'customer' }
    })

    const sellerRole = await prisma.role.upsert({
        where: { name: 'seller' },
        update: {},
        create: { name: 'seller' }
    })

    console.log('Created roles:', { customerRole, sellerRole })

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 12)

    const customer = await prisma.user.upsert({
        where: { email: 'customer@example.com' },
        update: {},
        create: {
            email: 'customer@example.com',
            password: hashedPassword,
            phone: '+77001234567',
            firstName: 'Иван',
            lastName: 'Иванов',
            roles: {
                create: {
                    roleId: customerRole.id
                }
            }
        }
    })

    const seller = await prisma.user.upsert({
        where: { email: 'seller@example.com' },
        update: {},
        create: {
            email: 'seller@example.com',
            password: hashedPassword,
            phone: '+77007654321',
            firstName: 'Петр',
            lastName: 'Петров',
            companyName: 'МедТехника Казахстан',
            roles: {
                create: {
                    roleId: sellerRole.id
                }
            },
            sellerInfo: {
                create: {
                    companyName: 'МедТехника Казахстан',
                    description: 'Поставщик медицинского оборудования',
                    rating: 4.5,
                    isVerified: 1
                }
            }
        }
    })

    console.log('Created users:', { customer, seller })

    // Create categories
    const medicalEquipment = await prisma.category.upsert({
        where: { slug: 'medical-equipment' },
        update: {},
        create: {
            categoryName: 'Медицинское оборудование',
            slug: 'medical-equipment',
            description: 'Профессиональное медицинское оборудование',
            seoTitle: 'Медицинское оборудование',
            seoDescription: 'Купить медицинское оборудование в Казахстане',
            seoKeywords: 'медицинское оборудование, медтехника'
        }
    })

    const diagnosticEquipment = await prisma.category.upsert({
        where: { slug: 'diagnostic-equipment' },
        update: {},
        create: {
            categoryName: 'Диагностическое оборудование',
            slug: 'diagnostic-equipment',
            description: 'Оборудование для диагностики',
            parentId: medicalEquipment.id,
            seoTitle: 'Диагностическое оборудование',
            seoDescription: 'Диагностическое медицинское оборудование',
            seoKeywords: 'диагностика, медицинское оборудование'
        }
    })

    const ultrasound = await prisma.category.upsert({
        where: { slug: 'ultrasound' },
        update: {},
        create: {
            categoryName: 'Ультразвуковые аппараты',
            slug: 'ultrasound',
            description: 'УЗИ аппараты и оборудование',
            parentId: diagnosticEquipment.id,
            seoTitle: 'УЗИ аппараты',
            seoDescription: 'Ультразвуковые диагностические аппараты',
            seoKeywords: 'УЗИ, ультразвук, диагностика'
        }
    })

    console.log('Created categories:', { medicalEquipment, diagnosticEquipment, ultrasound })

    // Create sample products
    const product1 = await prisma.product.upsert({
        where: { slug: 'mindray-dc-8-ultrasound' },
        update: {},
        create: {
            productName: 'УЗИ аппарат Mindray DC-8',
            slug: 'mindray-dc-8-ultrasound',
            description: 'Портативный УЗИ аппарат Mindray DC-8 с цветным дисплеем',
            fullDescription: '<p>Портативный ультразвуковой диагностический аппарат Mindray DC-8 предназначен для проведения широкого спектра диагностических исследований.</p><p><strong>Основные характеристики:</strong></p><ul><li>Цветной ЖК-дисплей 12.1"</li><li>Частотный диапазон 2-10 МГц</li><li>Режимы сканирования: B, M, Color Doppler</li><li>Встроенная память для хранения изображений</li><li>Вес: 4.5 кг</li></ul>',
            price: 2500000,
            sku: 'MDC8-001',
            status: 1,
            rating: 4.8,
            views: 156,
            reviewCount: 12,
            seoTitle: 'УЗИ аппарат Mindray DC-8 - купить в Казахстане',
            seoDescription: 'Портативный УЗИ аппарат Mindray DC-8 с цветным дисплеем. Доставка по Казахстану.',
            seoKeywords: 'УЗИ, Mindray, DC-8, ультразвук, диагностика',
            userId: seller.id,
            categoryId: ultrasound.id,
            images: {
                create: [
                    {
                        path: '/storage/productImages/mindray-dc-8-1.jpg',
                        isMain: 1
                    },
                    {
                        path: '/storage/productImages/mindray-dc-8-2.jpg',
                        isMain: 0
                    }
                ]
            }
        }
    })

    const product2 = await prisma.product.upsert({
        where: { slug: 'omega-3-ultrasound' },
        update: {},
        create: {
            productName: 'УЗИ аппарат Omega 3',
            slug: 'omega-3-ultrasound',
            description: 'Компактный УЗИ аппарат Omega 3 для базовых исследований',
            fullDescription: '<p>Компактный ультразвуковой аппарат Omega 3 идеально подходит для базовых диагностических исследований.</p><p><strong>Характеристики:</strong></p><ul><li>Монохромный дисплей 10.4"</li><li>Частотный диапазон 2-8 МГц</li><li>Режимы: B, M</li><li>Легкий и портативный</li><li>Вес: 3.2 кг</li></ul>',
            price: 1800000,
            sku: 'OMG3-001',
            status: 1,
            rating: 4.5,
            views: 98,
            reviewCount: 8,
            seoTitle: 'УЗИ аппарат Omega 3 - компактная диагностика',
            seoDescription: 'Компактный УЗИ аппарат Omega 3 для базовых исследований. Низкая цена, высокое качество.',
            seoKeywords: 'УЗИ, Omega, ультразвук, компактный',
            userId: seller.id,
            categoryId: ultrasound.id,
            images: {
                create: [
                    {
                        path: '/storage/productImages/omega-3-1.jpg',
                        isMain: 1
                    }
                ]
            }
        }
    })

    // Create more sample products
    const product3 = await prisma.product.upsert({
        where: { slug: 'philips-epiq-7-ultrasound' },
        update: {},
        create: {
            productName: 'УЗИ аппарат Philips Epiq 7',
            slug: 'philips-epiq-7-ultrasound',
            description: 'Высококлассный УЗИ аппарат Philips Epiq 7 с передовыми технологиями',
            fullDescription: '<p>УЗИ аппарат Philips Epiq 7 представляет собой флагманскую модель с передовыми технологиями визуализации.</p><p><strong>Основные характеристики:</strong></p><ul><li>Цветной сенсорный дисплей 15"</li><li>Частотный диапазон 1-15 МГц</li><li>Режимы: B, M, Color Doppler, Power Doppler, 3D/4D</li><li>Технология PureWave</li><li>Встроенная система архивирования</li><li>Вес: 12.5 кг</li></ul>',
            price: 4500000,
            sku: 'PEP7-001',
            status: 1,
            rating: 4.9,
            views: 234,
            reviewCount: 18,
            seoTitle: 'УЗИ аппарат Philips Epiq 7 - премиум диагностика',
            seoDescription: 'Профессиональный УЗИ аппарат Philips Epiq 7 с передовыми технологиями. Доставка по Казахстану.',
            seoKeywords: 'УЗИ, Philips, Epiq 7, ультразвук, диагностика, премиум',
            userId: seller.id,
            categoryId: ultrasound.id,
            images: {
                create: [
                    {
                        path: '/storage/productImages/philips-epiq-7-1.jpg',
                        isMain: 1
                    },
                    {
                        path: '/storage/productImages/philips-epiq-7-2.jpg',
                        isMain: 0
                    }
                ]
            }
        }
    })

    const product4 = await prisma.product.upsert({
        where: { slug: 'siemens-acuson-x300-ultrasound' },
        update: {},
        create: {
            productName: 'УЗИ аппарат Siemens Acuson X300',
            slug: 'siemens-acuson-x300-ultrasound',
            description: 'Компактный УЗИ аппарат Siemens Acuson X300 для широкого спектра исследований',
            fullDescription: '<p>УЗИ аппарат Siemens Acuson X300 - это универсальное решение для различных клинических задач.</p><p><strong>Характеристики:</strong></p><ul><li>Цветной дисплей 12.1"</li><li>Частотный диапазон 2-12 МГц</li><li>Режимы: B, M, Color Doppler, Tissue Doppler</li><li>Технология SieClear</li><li>Портативная конструкция</li><li>Вес: 8.2 кг</li></ul>',
            price: 3200000,
            sku: 'SAX3-001',
            status: 1,
            rating: 4.7,
            views: 189,
            reviewCount: 14,
            seoTitle: 'УЗИ аппарат Siemens Acuson X300 - универсальная диагностика',
            seoDescription: 'Компактный УЗИ аппарат Siemens Acuson X300 для широкого спектра исследований.',
            seoKeywords: 'УЗИ, Siemens, Acuson X300, ультразвук, диагностика',
            userId: seller.id,
            categoryId: ultrasound.id,
            images: {
                create: [
                    {
                        path: '/storage/productImages/siemens-acuson-x300-1.jpg',
                        isMain: 1
                    }
                ]
            }
        }
    })

    const product5 = await prisma.product.upsert({
        where: { slug: 'ge-logiq-e9-ultrasound' },
        update: {},
        create: {
            productName: 'УЗИ аппарат GE Logiq E9',
            slug: 'ge-logiq-e9-ultrasound',
            description: 'Передовой УЗИ аппарат GE Logiq E9 с технологиями визуализации нового поколения',
            fullDescription: '<p>УЗИ аппарат GE Logiq E9 оснащен передовыми технологиями визуализации для точной диагностики.</p><p><strong>Основные особенности:</strong></p><ul><li>Сенсорный дисплей 17"</li><li>Частотный диапазон 1-18 МГц</li><li>Режимы: B, M, Color Doppler, Elastography, 3D/4D</li><li>Технология cSound</li><li>Автоматические измерения</li><li>Вес: 15.8 кг</li></ul>',
            price: 5200000,
            sku: 'GLE9-001',
            status: 1,
            rating: 4.8,
            views: 298,
            reviewCount: 22,
            seoTitle: 'УЗИ аппарат GE Logiq E9 - передовые технологии',
            seoDescription: 'Передовой УЗИ аппарат GE Logiq E9 с технологиями визуализации нового поколения.',
            seoKeywords: 'УЗИ, GE, Logiq E9, ультразвук, диагностика, технологии',
            userId: seller.id,
            categoryId: ultrasound.id,
            images: {
                create: [
                    {
                        path: '/storage/productImages/ge-logiq-e9-1.jpg',
                        isMain: 1
                    },
                    {
                        path: '/storage/productImages/ge-logiq-e9-2.jpg',
                        isMain: 0
                    },
                    {
                        path: '/storage/productImages/ge-logiq-e9-3.jpg',
                        isMain: 0
                    }
                ]
            }
        }
    })

    const product6 = await prisma.product.upsert({
        where: { slug: 'mindray-resona-7-ultrasound' },
        update: {},
        create: {
            productName: 'УЗИ аппарат Mindray Resona 7',
            slug: 'mindray-resona-7-ultrasound',
            description: 'Инновационный УЗИ аппарат Mindray Resona 7 с технологией ZST+',
            fullDescription: '<p>УЗИ аппарат Mindray Resona 7 представляет новое поколение ультразвуковых систем с технологией ZST+.</p><p><strong>Ключевые преимущества:</strong></p><ul><li>Цветной дисплей 15"</li><li>Частотный диапазон 1-16 МГц</li><li>Режимы: B, M, Color Doppler, Elastography, 3D/4D</li><li>Технология ZST+</li><li>Автоматическая оптимизация изображения</li><li>Вес: 11.2 кг</li></ul>',
            price: 3800000,
            sku: 'MDR7-001',
            status: 1,
            rating: 4.6,
            views: 167,
            reviewCount: 11,
            seoTitle: 'УЗИ аппарат Mindray Resona 7 - инновационные технологии',
            seoDescription: 'Инновационный УЗИ аппарат Mindray Resona 7 с технологией ZST+ для точной диагностики.',
            seoKeywords: 'УЗИ, Mindray, Resona 7, ультразвук, диагностика, ZST+',
            userId: seller.id,
            categoryId: ultrasound.id,
            images: {
                create: [
                    {
                        path: '/storage/productImages/mindray-resona-7-1.jpg',
                        isMain: 1
                    },
                    {
                        path: '/storage/productImages/mindray-resona-7-2.jpg',
                        isMain: 0
                    }
                ]
            }
        }
    })

    console.log('Created products:', { product1, product2, product3, product4, product5, product6 })

    // Create cities
    const cities = [
        { name: 'Алматы', code: 'ALA', region: 'Алматинская область' },
        { name: 'Астана', code: 'AST', region: 'Акмолинская область' },
        { name: 'Шымкент', code: 'SHM', region: 'Южно-Казахстанская область' },
        { name: 'Актобе', code: 'AKT', region: 'Актюбинская область' },
        { name: 'Тараз', code: 'TAR', region: 'Жамбылская область' }
    ]

    for (const cityData of cities) {
        await prisma.city.upsert({
            where: { code: cityData.code },
            update: {},
            create: cityData
        })
    }

    console.log('Created cities')

    // Create delivery tariffs
    await prisma.deliveryTariff.createMany({
        data: [
            {
                deliveryMethod: 'express',
                sellerId: seller.id,
                cityCode: 'ALA',
                weight: 5,
                price: 5000
            },
            {
                deliveryMethod: 'standard',
                sellerId: seller.id,
                cityCode: 'ALA',
                weight: 10,
                price: 3000
            },
            {
                deliveryMethod: 'express',
                sellerId: seller.id,
                cityCode: 'AST',
                weight: 5,
                price: 8000
            },
            {
                deliveryMethod: 'standard',
                sellerId: seller.id,
                cityCode: 'AST',
                weight: 10,
                price: 5000
            }
        ]
    })

    console.log('Created delivery tariffs')

    console.log('Database seeding completed successfully!')
}

main()
    .catch((e) => {
        console.error('Error during seeding:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
