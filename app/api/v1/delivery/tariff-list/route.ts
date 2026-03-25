import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const deliveryMethod = searchParams.get('delivery_method')
        const sellerId = searchParams.get('seller_id')
        const cityCode = searchParams.get('city_code')
        const weight = parseFloat(searchParams.get('weight') || '0')

        if (!deliveryMethod || !sellerId || !cityCode || !weight) {
            return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 })
        }

        const tariffs = await prisma.deliveryTariff.findMany({
            where: {
                deliveryMethod,
                sellerId: parseInt(sellerId),
                cityCode,
                weight: { gte: weight }
            },
            orderBy: { price: 'asc' },
            take: 1
        })

        if (tariffs.length === 0) {
            return NextResponse.json({
                data: [{
                    id: 1,
                    delivery_method: deliveryMethod,
                    seller_id: parseInt(sellerId),
                    city_code: cityCode,
                    weight: weight,
                    price: 0,
                    estimated_days: '1-3'
                }]
            })
        }

        const formattedTariffs = tariffs.map(tariff => ({
            id: tariff.id,
            delivery_method: tariff.deliveryMethod,
            seller_id: tariff.sellerId,
            city_code: tariff.cityCode,
            weight: tariff.weight,
            price: tariff.price,
            estimated_days: '1-3'
        }))

        return NextResponse.json({
            data: formattedTariffs
        })
    } catch (error) {
        console.error('Delivery tariffs fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
