import { create } from 'zustand';
import { getCookie, setCookie } from 'cookies-next';


export type TProduct = { id: number, quantity: number, isSelected: boolean, price: number }
export type TProducts = [] | TProduct[]
interface ICartStore {
  products: TProducts,
  isAllSelected: boolean,
  addToCart: (id: number, quantity?: number) => void,
  selectProduct: (id: number) => void,
  selectAll: () => void,
  clearCart: () => void,
  deleteById: (id: number) => void,
  incCount: (id: number) => void,
  decCount: (id: number) => void,
  setPrice: (price: number, id: number) => void
}



export const useCartStore = create<ICartStore>((set) => ({
  products: JSON.parse(getCookie('cart') ? getCookie('cart') as string : '[]'),
  isAllSelected: false,
  priceSum: 0,

  addToCart: (product_id, quantity) => set(() => {
    const list: TProducts = JSON.parse(getCookie('cart') ? getCookie('cart') as string : '[]')
    let result = list.length ? list : [] as TProducts;
    const res = result.find(({ id }) => id === product_id);

    if (!res) {
      result = [...result, { id: product_id, quantity: quantity ? quantity : 1, isSelected: false, price: 0 }]
    } else {
      result = result.map((el) => {
        if (el.id === product_id) {
          return { id: el.id, quantity: el.quantity + 1, isSelected: false, price: 0 };
        } else {
          return el;
        }
      });
    }
    setCookie('cart', JSON.stringify(result))
    return { products: result };
  }),

  selectProduct: (id) => set(({ products }) => {
    const result = products.map((el) => el.id === id ? { ...el, isSelected: !el.isSelected } : el)
    return { products: result }
  }),

  selectAll: () => set(({ products, isAllSelected }) => {
    const result = products.map((el) => isAllSelected ? { ...el, isSelected: false } : { ...el, isSelected: true }
    )
    return { products: result, isAllSelected: !isAllSelected }
  }),

  clearCart: () => set(() => {
    setCookie('cart', JSON.stringify([]))
    return { products: [] }
  }),

  deleteById: (id) => set(({ products }) => {
    const result = products.filter((el) => el.id !== id)
    setCookie('cart', JSON.stringify(result))
    return { products: result }
  }),

  incCount: (id) => set(({ products }) => {
    const result = products.map(el => el.id === id ? { ...el, quantity: el.quantity + 1, price: el.price + (el.price / el.quantity) } : el)
    setCookie('cart', JSON.stringify(result))
    return { products: result }
  }),

  decCount: (id) => set(({ products }) => {
    const result = products.map(el => el.id === id ? { ...el, quantity: el.quantity - 1, price: el.price - (el.price / el.quantity) } : el)
    setCookie('cart', JSON.stringify(result))
    return { products: result }
  }),

  setPrice: (price, id) => set(({ products }) => {
    const result = products.map((el) => el.id === id ? { ...el, price: price * el.quantity } : el)
    return { products: result }
  })

}));
