import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json()

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 })
        }

        // For development, we'll simulate OTP sending
        // In production, you would integrate with an SMS/Email service
        console.log(`OTP would be sent to: ${email}`)

        // Generate a simple OTP for development (in production, use a proper OTP service)
        const otp = Math.floor(100000 + Math.random() * 900000).toString()

        // Store OTP in database or cache (for now, we'll just log it)
        console.log(`Generated OTP for ${email}: ${otp}`)

        return NextResponse.json({
            success: true,
            message: 'Code sent',
            // For development, include the OTP in response
            otp: process.env.NODE_ENV === 'development' ? otp : undefined
        })
    } catch (error) {
        console.error('Send OTP error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
