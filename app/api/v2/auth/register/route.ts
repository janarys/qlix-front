import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashPassword, generateToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
    try {
        const { email, password, phone, firstName, lastName, companyName } = await request.json()

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 })
        }

        const hashedPassword = await hashPassword(password)

        // Create user with customer role
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                phone,
                firstName,
                lastName,
                companyName,
                roles: {
                    create: {
                        roleId: 1 // Customer role ID from seeded data
                    }
                }
            },
            include: {
                roles: {
                    include: {
                        role: true
                    }
                }
            }
        })

        const token = generateToken({
            userId: user.id,
            email: user.email
        })

        return NextResponse.json({ token })
    } catch (error) {
        console.error('Registration error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
