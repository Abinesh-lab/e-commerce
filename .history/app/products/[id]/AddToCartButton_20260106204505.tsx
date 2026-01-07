'use client';

import { useCartStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    stock: number;
  };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success('Added to cart');
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={product.stock === 0}
      className={`w-full py-3 rounded-md text-white font-semibold ${
        product.stock === 0
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-primary-600 hover:bg-primary-700'
      }`}
    >
      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
    </button>
  );
}
