import { useState, useEffect } from 'react';
import { Product } from '../types/Product';
import { initialProducts } from '../data/initialProducts';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load products from localStorage on mount
    const savedProducts = localStorage.getItem('parking-columns-products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // Load initial products if no saved products exist
      setProducts(initialProducts);
      localStorage.setItem('parking-columns-products', JSON.stringify(initialProducts));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('parking-columns-products', JSON.stringify(newProducts));
  };

  const addProduct = (product: Product) => {
    const newProducts = [...products, product];
    saveProducts(newProducts);
  };

  const updateProduct = (id: string, updatedProduct: Product) => {
    const newProducts = products.map(p => p.id === id ? updatedProduct : p);
    saveProducts(newProducts);
  };

  const deleteProduct = (id: string) => {
    const newProducts = products.filter(p => p.id !== id);
    saveProducts(newProducts);
  };

  const importFromCSV = (csvData: Product[]) => {
    setLoading(true);
    // Merge with existing products, avoiding duplicates by SKU
    const existingSKUs = new Set(products.map(p => p.sku));
    const newProducts = csvData.filter(p => !existingSKUs.has(p.sku));
    const allProducts = [...products, ...newProducts];
    saveProducts(allProducts);
    setLoading(false);
    return newProducts.length;
  };

  const clearAllProducts = () => {
    setProducts([]);
    localStorage.removeItem('parking-columns-products');
  };

  return {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    importFromCSV,
    clearAllProducts
  };
}