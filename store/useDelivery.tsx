import { fetcher } from '@/helpers/fetcher';
import { getCookie, setCookie } from 'cookies-next';
import { create } from 'zustand';


type TDeliveryType = 'pvz' | 'courier'
interface ICity { code: string, name: string, region: string }

interface IDeliveryStore {
    deliveryType: TDeliveryType,
    setDeliveryType: (deliveryType: TDeliveryType) => void,
    selectedCity: ICity | null,
    selectCity: ({ code, name, region }: ICity) => void,
    address?: string,
    setAddress: (address: string) => void,
    selectedPvz?: string,
    selectPvz: (pvz: string) => void,
    tarifs: any,
    tarifCode: number | null,
    getTarifs: (data: any) => any,
    setTarif: (code: number) => void,
    deliverySum: null | number,
    setDeliverySum: (sum: number) => void
}


export const useDeliveryStore = create<IDeliveryStore>((set) => ({
    deliveryType: 'pvz',
    selectedCity: null,
    address: undefined,
    selectedPvz: undefined,
    tarifs: null,
    tarifCode: null,
    setDeliveryType: (deliveryType) => set(() => ({ deliveryType: deliveryType })),
    selectCity: ({ code, name, region }) => set(() => ({ selectedCity: { code, name, region } })),
    setAddress: (address) => set(() => ({ address: address })),
    selectPvz: (pvz) => set(() => ({ selectedPvz: pvz })),
    getTarifs: async (data: any) => {
        const res = await fetcher(`${process.env.NEXT_PUBLIC_API_URL}v1/delivery/tariff-list?delivery_method=${data.deliveryType}&seller_id=${data.sellerId}&city_code=${data.selectedCityCode}&weight=${data.total_weight}`)
        if (res.data) {
            return set(({ tarifs: res.data }))
        }
    },
    setTarif: (code) => set({ tarifCode: code }),
    deliverySum: null,
    setDeliverySum: (sum) => set({ deliverySum: sum })

}))