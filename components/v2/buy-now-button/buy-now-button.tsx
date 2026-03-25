'use client'

import { useRouter } from "next/navigation";
import { ReactNode } from "react";

export function BuyNowButton({ className, price, href }: { className: string, price?: string, href: string }) {
    const { push } = useRouter()
    return <span className={className} onClick={() => push(`https://wa.me/77015412461${`?text=Здравствуйте,%20пишу%20с%20сайта%20Qlixmed.kz. По товару https://qlixmed.kz${href}`}`)}>
        {price ? "Купить сейчас" : "Узнать цену"}
    </span>
}