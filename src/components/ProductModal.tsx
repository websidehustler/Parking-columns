import React from 'react';
import { X, ShoppingCart } from 'lucide-react';
import { Product } from '../types/Product';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  if (!isOpen || !product) return null;

  const formatPrice = (price: string) => {
    if (!price) return 'Price on request';
    return price.includes('€') ? price : `€ ${price}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">{product.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img
                src={product.image || 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=600'}
                alt={product.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            
            <div className="space-y-4">
              <div>
                <span className="inline-block text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {product.type}
                </span>
              </div>
              
              <div className="text-3xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">SKU:</span>
                  <p className="text-gray-600">{product.sku}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Category:</span>
                  <p className="text-gray-600">{product.category}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Part:</span>
                  <p className="text-gray-600">{product.part}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Color:</span>
                  <p className="text-gray-600">{product.color}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Dimensions</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Width:</span>
                    <p className="font-medium">{product.width}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Depth:</span>
                    <p className="font-medium">{product.depth}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Height:</span>
                    <p className="font-medium">{product.height}</p>
                  </div>
                </div>
              </div>
              
              {product.weight && (
                <div>
                  <span className="font-medium text-gray-700">Weight:</span>
                  <p className="text-gray-600">{product.weight}</p>
                </div>
              )}
              
              {product.included && (
                <div>
                  <span className="font-medium text-gray-700">What's Included:</span>
                  <p className="text-gray-600">{product.included}</p>
                </div>
              )}
              
              {product.ipRating && (
                <div>
                  <span className="font-medium text-gray-700">IP Rating:</span>
                  <p className="text-gray-600">{product.ipRating}</p>
                </div>
              )}
              
              {product.price && !product.price.includes('NOT IN PRICING') && (
                <button
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              )}
            </div>
          </div>
          
          {product.technicalInfo && (
            <div className="mt-8">
              <h4 className="font-medium text-gray-700 mb-2">Technical Information</h4>
              <p className="text-gray-600 whitespace-pre-line">{product.technicalInfo}</p>
            </div>
          )}
          
          {product.description && (
            <div className="mt-6">
              <h4 className="font-medium text-gray-700 mb-2">Description</h4>
              <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}