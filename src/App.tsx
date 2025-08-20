import React from 'react';
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Shop from './components/Shop';
import ReturnPolicy from './components/ReturnPolicy';
import Cart from './components/Cart';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import { useProducts } from './hooks/useProducts';
import { useCart } from './hooks/useCart';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  const { 
    products, 
    loading, 
    importFromCSV, 
    clearAllProducts 
  } = useProducts();
  
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getTotalPrice,
    getTotalItems
  } = useCart();

  const handleCheckout = () => {
    alert('Checkout functionality would be implemented here. This is a demo.');
    // In a real app, this would redirect to a payment processor
  };

  return (
    <div className="min-h-screen">
      <Header 
        cartItemCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
        onAdminClick={() => setIsAdminOpen(true)}
      />
      <Hero />
      <Shop 
        products={products}
        onAddToCart={addToCart}
      />
      <ReturnPolicy />
      
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        totalPrice={getTotalPrice()}
        onCheckout={handleCheckout}
      />
      
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onImportCSV={importFromCSV}
        onClearProducts={clearAllProducts}
      />
      
      <Footer />
    </div>
  );
}

export default App;