import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json()

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 })
        }

        // Check if user exists
        const user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        // For development, we'll simulate OTP sending
        console.log(`Recovery OTP would be sent to: ${email}`)

        // Generate a simple OTP for development
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        console.log(`Generated recovery OTP for ${email}: ${otp}`)

        return NextResponse.json({
            success: true,
            message: 'Recovery OTP sent successfully',
            // For development, include the OTP in response
            otp: process.env.NODE_ENV === 'development' ? otp : undefined
        })
    } catch (error) {
        console.error('Send recovery OTP error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
