'use client'
import { LoginCard } from "@/components/login-card/login-card";
import { Button } from "@/components/v2/button/button";
import { FormErrorMessage } from "@/components/v2/form-error-message/form-error-message";
import { Input } from "@/components/v2/input/input";
import { LoginLayout } from "@/components/v2/login-layout/login-layout";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import styles from './page.module.scss';
import { useState } from "react";
import { Snackbar } from "@/components/snackbar/snackbar";

interface Inputs {
    password: string,
    confirm: string,
    code: string
}


const error_empty = "Обязательное поле"

export default function ForgotPassword({ params: { }, searchParams: { email } }: { params: {}, searchParams: { email: string } }) {

    const { back, push } = useRouter()
    const { register, formState: { errors }, setError, handleSubmit } = useForm<Inputs>()
    const [isOpen, setOpen] = useState(false)

    const onSubmit = async (data: Inputs) => {
        if (data.password.length < 6) {
            return setError('password', { message: "Минимум 6 символов" })
        }
        if (data.password !== data.confirm) {
            return setError('confirm', { message: "Пароль не совпадает" })
        }
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v2/auth/password/recovery`, {
            method: 'POST',
            body: JSON.stringify({
                email: email,
                password: data.password,
                password_confirmation: data.confirm,
                code: data.code,
            }),
            headers: {
                accept: 'application/json',
                'content-type': 'application/json',
            },
        }).then(res => res.json())

        if (response.message === "Password updated successfully") {
            push('/login')
        } else {
            setOpen(true)
        }
    }

    return (
        <LoginLayout>
            <LoginCard>
                <h4 className={styles.title}>Задайте пароль</h4>
                <span className={styles.text}>Мы отправили код сообщением. Новый пароль будет использоваться для
                    входа в аккаунт.</span>
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <Input type="password" placeholder="Пароль" {...register('password', { required: true })} />
                    {errors.password && <FormErrorMessage>{errors.password?.message || error_empty}</FormErrorMessage>}
                    <Input type="password" placeholder="Подтвердите пароль" {...register('confirm', { required: true })} />
                    {errors.confirm && <FormErrorMessage>{errors.confirm?.message || error_empty}</FormErrorMessage>}
                    <Input placeholder="Код подтверждения" {...register('code', { required: true })} />
                    {errors.code && <FormErrorMessage>{errors.code?.message || error_empty}</FormErrorMessage>}
                    <span className={styles.tip}>*Внимание, на E-mail будут приходить заявки</span>
                    <Button type="submit">Bосстановить</Button>
                    <Button type="button" variant="ghost" onClick={back}>Назад</Button>
                </form>
                <Snackbar
                    setOpen={setOpen}
                    open={isOpen}
                    message={'Что то пошло не так, попробуйте позже'}
                    type={'error'}
                />
            </LoginCard>
        </LoginLayout>
    )
}