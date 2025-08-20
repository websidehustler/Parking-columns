import React from 'react';
import { ShoppingCart, Info } from 'lucide-react';
import { Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const formatPrice = (price: string) => {
    if (!price) return 'Price on request';
    return price.includes('€') ? price : `€ ${price}`;
  };

  return (
    <div className="card-futuristic overflow-hidden group transform transition-all duration-500 hover:scale-105">
      <div className="aspect-w-16 aspect-h-9 bg-black relative overflow-hidden">
        <img
          src={product.image || 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400'}
          alt={product.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110 filter brightness-75 group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <span className="badge-futuristic text-xs">
            {product.type}
          </span>
          <span className="text-xs text-yellow-400 font-mono tracking-wider">{product.sku}</span>
        </div>
        
        <h3 className="futuristic-subtitle text-lg mb-3 line-clamp-2 group-hover:text-yellow-300 transition-colors">
          {product.title}
        </h3>
        
        <div className="text-sm futuristic-text mb-4 space-y-1">
          <p><span className="text-yellow-400 font-medium">Category:</span> {product.category}</p>
          <p><span className="text-yellow-400 font-medium">Dimensions:</span> {product.width} × {product.depth} × {product.height}</p>
          {product.weight && <p><span className="text-yellow-400 font-medium">Weight:</span> {product.weight}</p>}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-yellow-400 font-mono tracking-wide">
            {formatPrice(product.price)}
          </span>
          
          <div className="flex space-x-2">
            <button
              onClick={() => onViewDetails(product)}
              className="p-2 text-gray-300 hover:text-yellow-400 hover:bg-yellow-400 hover:bg-opacity-10 transition-all duration-300 border border-transparent hover:border-yellow-400"
              title="View Details"
            >
              <Info className="h-4 w-4" />
            </button>
            
            {product.price && !product.price.includes('NOT IN PRICING') && (
              <button
                onClick={() => onAddToCart(product)}
                className="p-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300 transform hover:scale-110 font-bold"
                title="Add to Cart"
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}