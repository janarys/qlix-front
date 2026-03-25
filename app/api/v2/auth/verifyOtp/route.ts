import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashPassword, generateToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
    try {
        const { email, otp, password, firstName, lastName, phone } = await request.json()

        if (!email || !otp || !password) {
            return NextResponse.json({ error: 'Email, OTP, and password are required' }, { status: 400 })
        }

        // For development, accept any 6-digit OTP
        // In production, verify against stored OTP
        const isValidOtp = /^\d{6}$/.test(otp)

        if (!isValidOtp) {
            return NextResponse.json({ error: 'Invalid OTP format' }, { status: 400 })
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 })
        }

        const hashedPassword = await hashPassword(password)

        // Create user first
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                phone,
                firstName,
                lastName
            }
        })

        // Add customer role
        await prisma.userRole.create({
            data: {
                userId: user.id,
                roleId: 1 // Customer role ID from seeded data
            }
        })

        // Fetch user with roles
        const userWithRoles = await prisma.user.findUnique({
            where: { id: user.id },
            include: {
                roles: {
                    include: {
                        role: true
                    }
                }
            }
        })

        const token = generateToken({
            userId: userWithRoles!.id,
            email: userWithRoles!.email
        })

        return NextResponse.json({
            success: true,
            token,
            user: {
                id: userWithRoles!.id,
                email: userWithRoles!.email,
                firstName: userWithRoles!.firstName,
                lastName: userWithRoles!.lastName,
                roles: userWithRoles!.roles.map(userRole => ({
                    id: userRole.role.id,
                    name: userRole.role.name
                }))
            }
        })
    } catch (error) {
        console.error('Verify OTP error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
