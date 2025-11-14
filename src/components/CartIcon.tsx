'use client';

import { useCart } from '@/contexts/CartContext';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface CartIconProps {
  className?: string;
  mobile?: boolean;
}

export default function CartIcon({ className = '', mobile = false }: CartIconProps) {
  const { totalItems } = useCart();
  const router = useRouter();

  const handleCartClick = () => {
    router.push('/checkout');
  };

  return (
    <Button
      variant={mobile ? "ghost" : "outline"}
      size="icon"
      onClick={handleCartClick}
      className={`relative ${className}`}
      suppressHydrationWarning={true}
    >
      <ShoppingCart className="h-5 w-5" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Button>
  );
}