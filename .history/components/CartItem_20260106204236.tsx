'use client';

import Image from 'next/image';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
  };
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
      <div className="relative w-20 h-20">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover rounded"
        />
      </div>
      
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-primary-600 font-bold">{formatPrice(item.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="p-1 rounded-md bg-gray-200 hover:bg-gray-300"
        >
          <FiMinus />
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="p-1 rounded-md bg-gray-200 hover:bg-gray-300"
        >
          <FiPlus />
        </button>
      </div>

      <div className="text-right min-w-[80px]">
        <p className="font-bold text-gray-800">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>

      <button
        onClick={() => removeItem(item.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-md"
      >
        <FiTrash2 className="w-5 h-5" />
      </button>
    </div>
  );
}
