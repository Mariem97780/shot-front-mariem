import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider , useCart} from './context/CartContext';
import ScrollToTop from './ScrollToTop';
import Home from './pages/home';
import ProductsPage from './pages/ProductsPage';
import ProductDetails from './pages/ProductDetails';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Register from './pages/Register';
import Login from './pages/Login';
import VerifyOTP from './pages/VerifyOTP';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import PasswordChanged from './pages/PasswordChanged';
import Profile from './pages/Profile';
import AddCard from './pages/AddCard';
import WishlistSidebar from './components/WishlistSidebar'; // Import manquant
import ShopSidebar from './components/ShopSidebar'; //Import manquant
import EditProfile from './pages/editProfile'; // Vérifie le chemin du fichier

function AppContent() {
  const { 
    isWishlistOpen, isShopOpen, closeSidebars, 
    wishlistItems, cartItems, isClearing, 
    removeFromWishlist, clearAllWishlist, addToShop 
  } = useCart();

  return (
    <>
      <ScrollToTop />
      
      {/* Sidebars Globales */}
      <WishlistSidebar 
        isOpen={isWishlistOpen} 
        onClose={closeSidebars} 
        wishlistItems={wishlistItems}
        isClearing={isClearing}
        onAddToShop={addToShop}
        onRemoveItem={removeFromWishlist}
        onClearAll={clearAllWishlist}
      />
      <ShopSidebar 
        isOpen={isShopOpen} 
        onClose={closeSidebars} 
        cartItems={cartItems} 
      />

      {/* Overlay Global */}
      {(isWishlistOpen || isShopOpen) && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[150]" onClick={closeSidebars} />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:productId" element={<ProductDetails />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/password-changed" element={<PasswordChanged />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/add-card" element={<AddCard />} /> 
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>
    </>
  );
}

// Remplace toute ta fonction App() par celle-ci
function App() {
  return (
    <Router>
      <CartProvider>
        {/* En appelant AppContent ici, le Panier et la Wishlist 
            seront DISPONIBLES sur TOUTES les routes (Profile, AddCard, Home, etc.) */}
        <AppContent /> 
      </CartProvider>
    </Router>
  );
}

export default App;