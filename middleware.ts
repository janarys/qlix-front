import { redirect } from 'next/navigation'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
    if (request.headers.get('content-type') === 'application/x-www-form-urlencoded') {
        const data = await request.formData()
        const error_code = data.get('error_code')
        const url = new URL('/orders', request.url)

        if (error_code === '0') {
            NextResponse.redirect(url)
        }
    }
}
export const config = {
    matcher: '/cart',
}
