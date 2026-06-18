import { useState, useCallback, useEffect } from "react";

import Navbar       from "./components/Navbar";
import CartDrawer   from "./components/CartDrawer";
import HomePage     from "./components/HomePage";
import MenuPage     from "./components/MenuPage";
import WishlistPage from "./components/WishlistPage";
import OrderPage    from "./components/OrderPage";
import ReviewsPage  from "./components/ReviewsPage";

import "./styles/globals.css";


const getCartCount = (items) => items.reduce((s, i) => s + i.qty, 0);


function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });
  useEffect(() => {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

export default function App() {
  const [page, setPage]         = useState("Home");
  const [cartOpen, setCartOpen] = useState(false);
  const [darkMode, setDarkMode] = useLocalStorage("cb_dark", false);
  const [cart, setCart]         = useLocalStorage("cb_cart", []);
  const [wishlist, setWishlist] = useLocalStorage("cb_wish", []);
  const [toast, setToast]       = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  const handleAddCart = useCallback((product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: product.id, name: product.name, emoji: product.emoji, price: product.price, qty: 1 }];
    });
    showToast(`🛒 ${product.name} added to cart`);
  }, [setCart, showToast]);

  const handleUpdateQty = useCallback((id, qty) => {
    if (qty <= 0) setCart((prev) => prev.filter((i) => i.id !== id));
    else setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  }, [setCart]);

  const handleRemove = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    showToast("🗑 Item removed from cart");
  }, [setCart, showToast]);

  const handleClearCart  = useCallback(() => setCart([]), [setCart]);

  const handleToggleWish = useCallback((id) => {
    setWishlist((prev) => {
      const inList = prev.includes(id);
      showToast(inList ? "💔 Removed from wishlist" : "♥ Added to wishlist");
      return inList ? prev.filter((w) => w !== id) : [...prev, id];
    });
  }, [setWishlist, showToast]);

  const handleCheckout = useCallback(() => { setCartOpen(false); setPage("Order"); }, []);

  const cartCount = getCartCount(cart);

  const pageProps = {
    cart, wishlist,
    onAddCart: handleAddCart,
    onUpdateQty: handleUpdateQty,
    onToggleWish: handleToggleWish,
    onNavigate: setPage,
  };

  return (
    <div>
      <Navbar
        page={page} onNavigate={setPage}
        cartCount={cartCount} wishlistCount={wishlist.length}
        darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)}
        onOpenCart={() => setCartOpen(true)}
      />
      <main>
        {page === "Home"     && <HomePage     {...pageProps} />}
        {page === "Menu"     && <MenuPage     {...pageProps} />}
        {page === "Wishlist" && <WishlistPage {...pageProps} />}
        {page === "Order"    && <OrderPage cart={cart} onClearCart={handleClearCart} onNavigate={setPage} />}
        {page === "Reviews"  && <ReviewsPage />}
      </main>
      {cartOpen && (
        <CartDrawer
          cart={cart} onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty} onRemove={handleRemove}
          onClear={handleClearCart} onCheckout={handleCheckout}
        />
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
