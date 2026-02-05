import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartSidebar from './components/CartSidebar';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Endpoint MockAPI Siswa
  const API_URL = "https://6982bbf19c3efeb892a32337.mockapi.io/api/product";

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error("Error ambil data:", err));
  }, []);

  // Fitur: Tambah ke Keranjang (Cek Duplikat)
  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(item => item.id === product.id);
      if (exist) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  // Fitur: Update Qty (+/-)
  const updateQty = (id, amount) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, qty: Math.max(1, item.qty + amount) };
      }
      return item;
    }));
  };

  // Fitur: Hapus Item
  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Fitur: Kosongkan Keranjang
  const clearCart = () => {
    setCart([]);
  };

  // State for Theme
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or system preference
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ||
        (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <>
      <Header
        cartCount={cart.reduce((a, c) => a + c.qty, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <CartSidebar
        isOpen={isCartOpen}
        closeCart={() => setIsCartOpen(false)}
        cartItems={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        clearCart={clearCart}
      />

      <main className="container mx-auto px-4 md:px-8 py-8 pt-24 min-h-screen">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-text-primary tracking-tight">🛍️ Katalog Produk Resmi</h1>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <ProductList products={products} onAddToCart={addToCart} />
        )}
      </main>
    </>
  );
}

export default App;

