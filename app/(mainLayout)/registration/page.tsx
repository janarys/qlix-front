'use client'
import { LoginCard } from "@/components/login-card/login-card";
import { PhoneInput } from "@/components/phone-input/phone-input";
import { Snackbar } from "@/components/snackbar/snackbar";
import { CheckRadio } from "@/components/ui/CheckRadio";
import { Button } from "@/components/v2/button/button";
import { FormErrorMessage } from "@/components/v2/form-error-message/form-error-message";
import { Input } from "@/components/v2/input/input";
import { LoginLayout } from "@/components/v2/login-layout/login-layout";
import { useAuthStore } from "@/store/useAuth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import styles from './page.module.scss';
import { post } from "@/helpers/fetcher";
import { cleanPhone } from "@/helpers/clean-phone";
import { setCookie } from "cookies-next";

interface Inputs {
    code: string,
    bin: string,
    phone: string,
    password: string,
    confirm: string,
    referal: string,
    buyer: boolean,
    seller: boolean,
    agree: boolean
}

const error_empty = "Обязательное поле"

export default function RegistrationPage({ params: { }, searchParams: { email } }: { params: {}, searchParams: { email: string } }) {
    const { back, push } = useRouter()
    const { register, handleSubmit, watch, setError, setValue, formState: { errors }, control } = useForm<Inputs>()
    const [isOpen, setOpen] = useState(false)
    const { signIn } = useAuthStore()

    const submit = async (data: Inputs) => {
        if (!data.phone) {
            return setError('phone', { message: error_empty })
        }
        if (data.phone.length < 18) {
            return setError('phone', { message: 'Введите корректный номер телефона' })
        }
        if (!data.buyer && !data.seller) {
            return setError('seller', { message: "Выберите одно из двух" })
        }
        if (data.password.length < 6) {
            return setError('password', { message: "Минимум 6 символов" })
        }
        if (data.password !== data.confirm) {
            return setError('confirm', { message: "Пароль не совпадает" })
        }
        if (!data.agree) {
            return setError('agree', { message: error_empty })
        }

        const res = await post('v2/auth/register', {
            email: email,
            password: data.password,
            password_confirmation: data.confirm,
            phone: cleanPhone(data.phone),
            code: data.code,
            is_seller: data.seller,
            is_customer: data.buyer,
            referral_code: data.referal,
            legal_id: data.bin
        });

        if (res.token) {
            signIn(res.token)
            setTimeout(() => {
                push('/profile');
            }, 1000);
        }

    }
    const sendOtp = async () => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v2/auth/sendOtp`, {
            method: 'POST',
            body: JSON.stringify({ email: email }),
            headers: {
                accept: 'application/json',
                'content-type': 'application/json',
            },
        }).then(res => res.json())

        if (response.message === 'Code sent') {
            setOpen(true)
        }
    }

    return <LoginLayout>
        <LoginCard>
            <h4 className={styles.title}>Регистрация</h4>
            <span className={styles.text}>Мы отправили код сообщением на ваш e-mail.</span>
            <form className={styles.form} onSubmit={handleSubmit(submit)}>
                <Input placeholder="Код*" {...register('code', { required: true })} />
                {errors.code && <FormErrorMessage>{errors.code?.message || error_empty}</FormErrorMessage>}
                <Input placeholder="БИН/ИИН*" {...register('bin', { required: true })} />
                {errors.bin && <FormErrorMessage>{errors.bin?.message || error_empty}</FormErrorMessage>}
                <Controller control={control} render={({ field: { value, onChange } }) => <PhoneInput value={value} onChange={onChange} />} name={"phone"} />
                {errors.phone && <FormErrorMessage>{errors.phone?.message || error_empty}</FormErrorMessage>}
                <Input type="password" placeholder="Новый пароль*" {...register('password', { required: true })} />
                {errors.password && <FormErrorMessage>{errors.password?.message || error_empty}</FormErrorMessage>}
                <Input type="password" placeholder="Подтвердите пароль*" {...register('confirm', { required: true })} />
                {errors.confirm && <FormErrorMessage>{errors.confirm?.message || error_empty}</FormErrorMessage>}
                <Input placeholder="Реферальный код" />
                <div >
                    <div className={styles.userType}>
                        <span className={styles.label}>Вы являетесь:</span>
                        <Controller
                            control={control} name="buyer" render={({ field: { value, onChange } }) =>
                                <CheckRadio
                                    type={'checkbox'}
                                    label={<>покупатель</>}
                                    checked={watch('buyer')}
                                    onChange={() => {
                                        setValue('buyer', true)
                                        setValue('seller', false)
                                    }}
                                />}
                        />

                        <Controller
                            control={control} name="seller" render={({ field: { value, onChange } }) =>
                                <CheckRadio
                                    type={'checkbox'}
                                    label={<>продавец</>}
                                    checked={watch('seller')}
                                    onChange={() => {
                                        setValue('buyer', false)
                                        setValue('seller', true)
                                    }}
                                />}
                        />
                    </div>
                    {errors.seller && <FormErrorMessage>{errors.seller?.message || error_empty}</FormErrorMessage>}
                </div>
                <div className={styles.agreements}>
                    <Controller
                        control={control}
                        name="agree"
                        render={({ field: { value, onChange } }) => <CheckRadio
                            type={'checkbox'}
                            value={value}
                            onChange={onChange}
                            label={
                                <>
                                    Соглашаюсь с{' '}
                                    <Link
                                        className={'checkbox-radio-link link link-accent'}
                                        target='_blank'
                                        href={'/docs/Пользовательское соглашение.pdf'}
                                    >
                                        условиями пользования сервисов Qlixmed
                                    </Link>{' '}
                                    и{' '}
                                    <Link
                                        className={'checkbox-radio-link link link-accent'}
                                        target='_blank'
                                        href={'/docs/Согласие на сбор и обработку персональных данных.pdf'}
                                    >
                                        условиями обработки персональных данных
                                    </Link>
                                </>
                            }
                        />}
                    />
                    {errors.agree && <FormErrorMessage>{errors.agree?.message || error_empty}</FormErrorMessage>}
                    <CheckRadio
                        type={'checkbox'}
                        label={
                            <>
                                Соглашаюсь на
                                <Link
                                    className={'checkbox-radio-link link link-accent'}
                                    target='_blank'
                                    href={'/docs/Соглашение о получении рекламных сообщений.pdf'}
                                > {' '}
                                    получение сообщений рекламного характера
                                </Link>
                            </>
                        }
                    />
                </div>
                <Button>Продолжить</Button>
                <Button variant="ghost" onClick={sendOtp}>Получить новый код</Button>
                <Button variant="ghost" onClick={back}>Назад</Button>
            </form>
            <Snackbar
                setOpen={setOpen}
                open={isOpen}
                message={'На ваш e-mail отправлен код подтверждения'}
                type={'warning'}
            />
        </LoginCard>
    </LoginLayout>
}