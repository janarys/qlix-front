'use client';

import { useCartStore } from '@/store/useCart';
import { Button } from './ui/button/button';

export function BuyButton({
  children,
  product,
  className,
}: {
  children: React.ReactNode;
  product: any;
  className?: any;
}) {

  const { addToCart } = useCartStore()


  return (
    <Button
      classNames={className}
      style={{ background: '#337bf9', color: 'white' }}
      onClick={(e: any) => {
        e.preventDefault();
        addToCart(product.id)
      }}
    >
      {children}
    </Button>
  );
}
