import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types/Product';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  totalPrice: number;
  onCheckout: () => void;
}

export default function Cart({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  totalPrice,
  onCheckout 
}: CartProps) {
  if (!isOpen) return null;

  const formatPrice = (price: string) => {
    const numPrice = parseFloat(price.replace(/[€,]/g, ''));
    return `€ ${numPrice.toFixed(2)}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-end z-50">
      <div className="modal-futuristic h-full w-full max-w-md overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-yellow-400 border-opacity-30">
          <h2 className="futuristic-subtitle text-2xl">SHOPPING CART</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-yellow-400 hover:bg-opacity-10 transition-all duration-300 text-yellow-400 hover:text-yellow-300"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 futuristic-text">
            <ShoppingBag className="h-20 w-20 mb-6 text-yellow-400 animate-float" />
            <p className="futuristic-subtitle text-xl mb-2">YOUR CART IS EMPTY</p>
            <p className="text-gray-400">Add premium products to begin your order</p>
          </div>
        ) : (
          <>
            <div className="flex-1 p-6 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 card-futuristic p-4 border border-yellow-400 border-opacity-20">
                  <img
                    src={item.image || 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=100'}
                    alt={item.title}
                    className="w-16 h-16 object-cover border border-yellow-400 border-opacity-30"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white truncate text-sm">{item.title}</h4>
                    <p className="text-xs text-yellow-400 font-mono">{item.sku}</p>
                    <p className="text-sm font-bold text-yellow-400">{formatPrice(item.price)}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-yellow-400 hover:bg-opacity-20 transition-colors text-yellow-400"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    
                    <span className="w-8 text-center font-bold text-yellow-400">{item.quantity}</span>
                    
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-yellow-400 hover:bg-opacity-20 transition-colors text-yellow-400"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 text-red-400 hover:bg-red-400 hover:bg-opacity-20 transition-colors ml-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-yellow-400 border-opacity-30 p-6 space-y-6">
              <div className="flex items-center justify-between text-2xl font-bold">
                <span>Total:</span>
                <span className="text-yellow-400 font-mono">€ {totalPrice.toFixed(2)}</span>
              </div>
              
              <button
                onClick={onCheckout}
                className="w-full btn-futuristic py-4 text-lg"
              >
                PROCEED TO CHECKOUT
              </button>
              
              <button
                onClick={onClose}
                className="w-full btn-futuristic-outline py-4 text-lg"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}