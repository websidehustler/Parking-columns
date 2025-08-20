import React, { useState, useMemo } from 'react';
import { Search, Filter, Grid, List } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { Product } from '../types/Product';

interface ShopProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function Shop({ products, onAddToCart }: ShopProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get unique categories and types for filters
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean));
    return Array.from(cats).sort();
  }, [products]);

  const types = useMemo(() => {
    const typeSet = new Set(products.map(p => p.type).filter(Boolean));
    return Array.from(typeSet).sort();
  }, [products]);

  // Filter products based on search and filters
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = !searchTerm || 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesType = !selectedType || product.type === selectedType;
      
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [products, searchTerm, selectedCategory, selectedType]);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <section id="shop" className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10">
          <h2 className="futuristic-title text-4xl md:text-5xl mb-6">PRODUCT CATALOG</h2>
          <p className="futuristic-text text-xl max-w-3xl mx-auto leading-relaxed">
            Explore our advanced collection of premium aluminum parking columns and protective barriers. 
            Each product represents the pinnacle of engineering excellence with professional installation services.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card-futuristic p-8 mb-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-futuristic w-full pl-10 pr-4 py-3"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-futuristic w-full px-4 py-3"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="input-futuristic w-full px-4 py-3"
            >
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-all duration-300 border ${
                  viewMode === 'grid' 
                    ? 'bg-yellow-400 text-black border-yellow-400' 
                    : 'bg-transparent text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:bg-opacity-10'
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-all duration-300 border ${
                  viewMode === 'list' 
                    ? 'bg-yellow-400 text-black border-yellow-400' 
                    : 'bg-transparent text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:bg-opacity-10'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm futuristic-text">
            <span>Showing {filteredProducts.length} of {products.length} products</span>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setSelectedType('');
              }}
              className="text-yellow-400 hover:text-yellow-300 font-medium tracking-wide transition-colors"
            >
              CLEAR FILTERS
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 relative z-10">
            <div className="text-yellow-400 mb-6">
              <Filter className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="futuristic-subtitle text-2xl mb-4">NO PRODUCTS FOUND</h3>
            <p className="futuristic-text text-lg">
              {products.length === 0 
                ? 'No products have been uploaded yet. Access the admin panel to import your product catalog.'
                : 'Adjust your search parameters or filter criteria to find matching products.'
              }
            </p>
          </div>
        ) : (
          <div className={`grid gap-8 relative z-10 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}

        {/* Product Modal */}
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onAddToCart={onAddToCart}
        />
      </div>
    </section>
  );
}