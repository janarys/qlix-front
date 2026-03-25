import { fetcher } from '@/helpers/fetcher';
import { getCookie, setCookie } from 'cookies-next';
import { create } from 'zustand';


type TProfileType = 'customer' | 'seller'
interface IProfile {
    address: null | string,
    company_name: null | string,
    email: string,
    first_name: null | string,
    last_name: null | string,
    id: number,
    is_vip: number,
    legal_id: string,
    phone: string,
    roles: {
        id: number,
        name: TProfileType
    }[]
}
interface IAuthStore {
    isSignedIn: boolean,
    profile: null | IProfile,
    profileType: TProfileType,
    signIn: (token: string) => void,
    logOut: () => void,
    getUser: () => void
}


function isSignedIn() {
    const token = typeof window !== 'undefined' ? getCookie('token') : false
    return token ? true : false
}


export const useAuthStore = create<IAuthStore>((set) => ({

    isSignedIn: isSignedIn(),

    profile: null,

    profileType: 'customer',

    getUser: async () => {
        console.log('asd')
        fetcher(`${process.env.NEXT_PUBLIC_API_URL}v1/profile`, getCookie('token')).then(res =>
            set(() => ({ profile: res, profileType: res.roles[0].name }))
        )
    },


    signIn: async (token: string) => set(() => {
        setCookie('token', token, { maxAge: 60 * 6 * 24 })
        return ({ isSignedIn: true })
    }),

    logOut: () => set(() => {
        setCookie('token', '')
        return ({ isSignedIn: false })
    })

}))



function getProfile() {
    if (isSignedIn()) {
        fetcher(`${process.env.NEXT_PUBLIC_API_URL}v1/profile`, getCookie('token')).then(res => useAuthStore.setState(() => {
            return { profile: res, profileType: res.roles[0].name }
        }))
    }
}

getProfile()