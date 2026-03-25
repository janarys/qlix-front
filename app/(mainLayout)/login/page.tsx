'use client'
import { LoginCard } from "@/components/login-card/login-card";
import { Button } from "@/components/v2/button/button";
import { FormErrorMessage } from "@/components/v2/form-error-message/form-error-message";
import { Input } from "@/components/v2/input/input";
import { LoginLayout } from "@/components/v2/login-layout/login-layout";
import { useAuthStore } from "@/store/useAuth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import styles from './page.module.scss';

type Inputs = {
    email: string,
    password: string
}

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

export default function LoginPage() {
    const { register, handleSubmit, setError, formState: { errors } } = useForm<Inputs>()
    const { push } = useRouter()
    const { signIn } = useAuthStore()


    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const isRegistered = await check(data.email)
        if (isRegistered) {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v2/auth/login`, {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                    accept: 'application/json',
                    'content-type': 'application/json',
                },
            }).then(res => res.json())

            if (response.message === "Unauthorized") {
                setError('password', { message: 'Hеверный логин или пароль' })
            }

            if (response.token) {
                signIn(response.token)
                push('/')
            }
        } else {
            setError('email', { message: 'E-mail не зарегистрирован' })
        }

    };


    return (
        <LoginLayout>
            <LoginCard>
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <Input placeholder="E-mail" type='email' {...register('email', { required: true })} />
                    {errors.email && <FormErrorMessage>{errors.email.message || "Обязательное поле"}</FormErrorMessage>}
                    <Input placeholder="Пароль" type='password' {...register('password', { required: true })} />
                    {errors.password?.message === '' && <FormErrorMessage>Обязательное поле</FormErrorMessage>}
                    {errors.password?.message === 'Hеверный логин или пароль' && <FormErrorMessage>{errors.password.message}</FormErrorMessage>}
                    <Button type='submit'>Войти</Button>
                    <Link className={styles.forgot} href={'/check-email?type=recover-password'}>Забыли пароль?</Link>
                    <div className={styles.divider}>
                        <div className={styles.line} />
                        <span>или</span>
                        <div className={styles.line} />
                    </div>
                    <Button type="button" variant="outlined" onClick={() => {
                        push('/check-email?type=registration')
                    }
                    }>Регистрация</Button>
                </form>
            </LoginCard>
        </LoginLayout>
    )
}