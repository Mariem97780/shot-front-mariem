import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Heart, ShoppingCart, User, Moon, Globe } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const Navbar = ({ 
  activeIcon, 
  setActiveIcon, 
  activeLink, 
  setActiveLink, 
  cartItemsCount = 0,
  onHeartClick,
  onCartClick 
}) => {
  const languageMenuRef = useRef(null); // Cette ligne crée la référence manquante
  const navigate = useNavigate();
  const { i18n } = useTranslation(); // <--- AJOUTE CECI ICI
  
  const location = useLocation();
  const [userName, setUserName] = useState(null);
  const [userAvatar, setUserAvatar] = useState(null);
  const [showLanguages, setShowLanguages] = useState(false);
  
const LanguageMenu = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLanguages(false); // Ferme le menu après le clic
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4">
      <button onClick={() => { i18n.changeLanguage('en'); setShowLanguages(false); }} className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-xl transition-colors group text-left">
        <img src="https://flagcdn.com/w40/gb.png" alt="English" className="w-6 h-4 object-cover rounded-sm" />
        <span className="text-sm font-bold text-[#1A1A1A] group-hover:text-[#129384]">English</span>
      </button>

      <button onClick={() => { i18n.changeLanguage('fr'); setShowLanguages(false); }} className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-xl transition-colors group text-left">
        <img src="https://flagcdn.com/w40/fr.png" alt="Français" className="w-6 h-4 object-cover rounded-sm" />
        <span className="text-sm font-bold text-[#1A1A1A] group-hover:text-[#129384]">Français</span>
      </button>
    </div>
  );
};

  const icons = [
    { id: 'moon', icon: Moon },
    { id: 'globe', icon: Globe },
    { id: 'heart', icon: Heart, action: onHeartClick },
    { id: 'cart', icon: ShoppingCart, action: onCartClick },
    { id: 'user', icon: User }
  ];
  
  const navLinks = ['Home', 'Products', 'About us', 'Contact'];

  const getLinkPath = (item) => {
    switch(item) {
      case 'Products': return '/products';
      case 'Home': return '/';
      case 'About us': return '/about';
      case 'Contact': return '/contact';
      default: return '#';
    }
  };

  return (
    <div className="desktop-nav fixed top-0 left-0 z-[100] w-full pt-6 px-4 md:px-10 pointer-events-auto">
      <nav className="mx-auto max-w-7xl nav-fixed-video rounded-full px-6 md:px-10 flex items-center justify-between shadow-2xl bg-white/10 backdrop-blur-md border border-white/10">
        <Link to="/">
          <div className="flex-shrink-0">
            <img src="/images/shot2.png" alt="S.HOT" className="h-7 md:h-9 w-auto cursor-pointer" />
          </div>
        </Link>
        
        <div className="flex items-center gap-10" onMouseLeave={() => setActiveLink && setActiveLink(null)}>
          {navLinks.map((item) => (
            <Link key={item} to={getLinkPath(item)}>
              <button 
                onMouseEnter={() => setActiveLink && setActiveLink(item)} 
                className={`nav-link-item ${activeLink === item ? 'nav-link-active' : ''}`}
              >
                {item}
              </button>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1">
            {icons.map((item) => {
              
// CAS DU GLOBE (CORRIGÉ AVEC ACTIONS DE CHANGEMENT DE LANGUE)
              if (item.id === 'globe') {
                return (
                  <div key={item.id} className="relative" ref={languageMenuRef}>
                    <div 
                      onClick={() => setShowLanguages(!showLanguages)}
                      className={`icon-box-vid relative cursor-pointer transition-all duration-300 ${showLanguages ? 'bg-white !text-[#129384] opacity-100 shadow-lg' : 'opacity-80'}`}
                    >
                      <item.icon size={18} strokeWidth={2.5} />
                    </div>

                    {showLanguages && (
                      <div className="absolute top-full mt-4 right-0 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 px-4 min-w-[160px] z-[110]">
                        <div className="space-y-1">
                          {/* BOUTON ANGLAIS */}
                          <button 
                            onClick={() => { i18n.changeLanguage('en'); setShowLanguages(false); }} 
                            className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-xl transition-colors group text-left"
                          >
                            <img src="https://flagcdn.com/w40/gb.png" alt="English" className="w-6 h-4 object-cover rounded-sm" />
                            <span className="text-sm font-bold text-[#1A1A1A] group-hover:text-[#129384]">English</span>
                          </button>

                          {/* BOUTON FRANÇAIS */}
                          <button 
                            onClick={() => { i18n.changeLanguage('fr'); setShowLanguages(false); }} 
                            className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-xl transition-colors group text-left"
                          >
                            <img src="https://flagcdn.com/w40/fr.png" alt="Français" className="w-6 h-4 object-cover rounded-sm" />
                            <span className="text-sm font-bold text-[#1A1A1A] group-hover:text-[#129384]">Français</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              // CAS DE L'UTILISATEUR (CONSERVÉ)
              if (item.id === 'user') {
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setActiveIcon && setActiveIcon(item.id);
                      navigate(userName ? '/profile' : '/login');
                    }}
                    className={`flex items-center gap-3 cursor-pointer transition-all duration-300 rounded-full p-2 pr-9 border border-white/10 group ${userName ? 'bg-white/15 hover:bg-white text-white hover:text-[#1A1A1A]' : 'icon-box-vid'}`}
                  >
                    {userName ? (
                      <>
                        <div className="relative flex-shrink-0">
                          {userAvatar ? (
                            <img src={userAvatar} alt="User" className="w-11 h-11 rounded-full object-cover border-2 border-[#129384]" />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-[#129384] flex items-center justify-center text-sm text-white font-bold border-2 border-[#129384]">
                              {userName.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <span className="text-[17px] font-bold">
                          {userName.split(' ')[0]} {userName.split(' ')[1] ? userName.split(' ')[1].charAt(0) + '.' : ''}
                        </span>
                      </>
                    ) : (
                      <div className="relative px-2">
                        <item.icon size={18} className="text-white" strokeWidth={2.5} />
                      </div>
                    )}
                  </div>
                );
              }

              // AUTRES ICONES (CONSERVÉES)
              return (
                <div 
                  key={item.id} 
                  onClick={() => { 
                    setActiveIcon && setActiveIcon(item.id); 
                    if(item.action) item.action(); 
                  }} 
                  className={`icon-box-vid relative cursor-pointer ${activeIcon === item.id ? 'icon-box-active' : 'opacity-80'}`}
                >
                  <item.icon size={18} strokeWidth={2.5} />
                  {item.id === 'cart' && cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {cartItemsCount}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          
          {!userName && (
            <Link to="/register">
              <button className="btn-signup-vid ml-1 md:ml-2 text-xs md:text-sm">Sign Up</button>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;