'use client'
import { LoginCard } from "@/components/login-card/login-card";
import { LoginLayout } from "@/components/v2/login-layout/login-layout";
import styles from './page.module.scss'
import { FormEvent, useState } from "react";
import { Input } from "@/components/v2/input/input";
import { Button } from "@/components/v2/button/button";
import { useRouter } from "next/navigation";
import { FormErrorMessage } from "@/components/v2/form-error-message/form-error-message";
import { useAuthStore } from "@/store/useAuth";


const check = async (email: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v2/auth/check`, {
        method: 'POST',
        body: JSON.stringify({ email: email }),
        headers: {
            accept: 'application/json',
            'content-type': 'application/json',
        },
    }).then(res => res.json())
    return response.registered
}


export default function CheckEmail({ params: { }, searchParams: { type } }: { params: {}, searchParams: { type: string } }) {
    const [value, setValue] = useState('')
    const { back, push } = useRouter()
    const [already, setAlready] = useState<null | boolean>(null)

    const sendOtp = async (email: string) => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v2/auth/sendOtp`, {
            method: 'POST',
            body: JSON.stringify({ email: email }),
            headers: {
                accept: 'application/json',
                'content-type': 'application/json',
            },
        }).then(res => res.json())

        if (response.message === 'Code sent') {
            push(`/${type}?email=${value}`)
        }
    }

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const isRegistered = await check(value)

        if (isRegistered && type === "registration") {
            return setAlready(true)
        }

        if (isRegistered) {
            setAlready(true)
        } else {
            setAlready(false)
        }
        sendOtp(value)

    }

    return (
        <LoginLayout>
            <LoginCard>
                <h4 className={styles.title}>Введите e-mail </h4>
                <span className={styles.text}>Мы отправим код сообщением. Отвечать на сообщение не нужно</span>
                <form className={styles.form} onSubmit={onSubmit}>
                    <Input placeholder="Ваш E-mail" value={value} onChange={e => setValue(e.target.value)} />
                    {typeof already === "boolean" && !already && type === "recover-password" && <FormErrorMessage>E-mail не зарегистрирован</FormErrorMessage>}
                    {typeof already === "boolean" && already && type === "registration" && <FormErrorMessage>E-mail уже зарегистрирован</FormErrorMessage>}
                    <span className={styles.tip}>*Внимание, на E-mail будут приходить заявки</span>
                    <Button type="submit" disabled={!value.length}>Продолжить</Button>
                    <Button type="button" variant="ghost" onClick={back}>Назад</Button>
                </form>
            </LoginCard>
        </LoginLayout>
    )
}