
import React, { useState, useEffect } from 'react';
import { Language, Product, CartItem, ChatThread, Message, UserProfile } from './types';
import { TRANSLATIONS, MOCK_PRODUCTS } from './constants';
import MarketplaceView from './components/MarketplaceView';
import ArchitectView from './components/ArchitectView';
import { Layout, AppWindow, Database, Moon, Sun } from 'lucide-react';

export type ViewState = 'home' | 'categories' | 'cart' | 'profile' | 'fav_list' | 'chat' | 'settings';
export type Theme = 'light' | 'dark';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Алишер Абдуллаев',
  phone: '+998 90 123 45 67',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
  addresses: [
    { id: '1', label: 'Дом', fullAddress: 'г. Ташкент, Мирзо-Улугбекский р-н, ул. Паркент, дом 15, кв 42', isDefault: true },
    { id: '2', label: 'Работа', fullAddress: 'г. Ташкент, Яккасарайский р-н, ул. Шота Руставели, 25', isDefault: false }
  ]
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('se_lang') as Language) || 'ru';
  });
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('se_theme') as Theme) || 'light';
  });
  const [mode, setMode] = useState<'app' | 'architect'>('app');
  const [view, setView] = useState<ViewState>(() => {
    return (localStorage.getItem('se_view') as ViewState) || 'home';
  });
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('se_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('se_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [chats, setChats] = useState<ChatThread[]>(() => {
    const saved = localStorage.getItem('se_chats');
    return saved ? JSON.parse(saved) : [];
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('se_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [activeSellerChatId, setActiveSellerChatId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('se_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('se_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('se_view', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('se_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('se_chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem('se_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const handleSendMessage = (sellerId: string, text: string) => {
    setChats(prev => {
      const existingThreadIndex = prev.findIndex(t => t.sellerId === sellerId);
      const newMessage: Message = {
        id: Date.now().toString(),
        senderId: 'me',
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: true
      };

      if (existingThreadIndex > -1) {
        const updated = [...prev];
        updated[existingThreadIndex] = {
          ...updated[existingThreadIndex],
          messages: [...updated[existingThreadIndex].messages, newMessage]
        };
        return updated;
      } else {
        return [...prev, {
          sellerId,
          messages: [newMessage]
        }];
      }
    });
  };

  const handleToggleFavorite = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p));
  };

  const handleUpdateCart = (newCartItems: CartItem[]) => {
    setCart(newCartItems);
  };

  const onAddToCart = (product: Product, isWholesale: boolean, quantity: number) => {
    setCart(prev => {
      // Find item with same ID AND same pricing type (retail/wholesale)
      const existingItemIndex = prev.findIndex(item => item.id === product.id && item.isWholesale === isWholesale && item.selectedSellerId === product.sellerId);
      
      if (existingItemIndex > -1) {
        const updatedCart = [...prev];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      }
      
      const newItem: CartItem = {
        ...product,
        quantity,
        isWholesale,
        selectedSellerId: product.sellerId
      };
      return [...prev, newItem];
    });
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <nav className={`border-b px-4 py-2 sticky top-0 z-[100] shadow-sm flex items-center justify-between backdrop-blur-md transition-colors duration-300 ${theme === 'dark' ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-gray-200'}`}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setMode('app'); setView('home'); }}>
            <div className="bg-yellow-400 p-1.5 rounded-lg">
              <Layout size={18} className="text-black" />
            </div>
            <span className={`font-black text-base hidden sm:block tracking-tighter uppercase ${theme === 'dark' ? 'text-white' : 'text-black'}`}>StroyExpress</span>
          </div>
          <div className={`hidden md:flex p-1 rounded-xl transition-colors duration-300 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-gray-100'}`}>
            <button onClick={() => setMode('app')} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${mode === 'app' ? (theme === 'dark' ? 'bg-zinc-700 text-white shadow-sm' : 'bg-white shadow-sm text-black') : 'text-gray-500 hover:text-gray-400'}`}>
              <AppWindow size={14} /> {t.appMode.toUpperCase()}
            </button>
            <button onClick={() => setMode('architect')} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${mode === 'architect' ? (theme === 'dark' ? 'bg-zinc-700 text-white shadow-sm' : 'bg-white shadow-sm text-black') : 'text-gray-500 hover:text-gray-400'}`}>
              <Database size={14} /> {t.schemaMode.toUpperCase()}
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className={`p-2 rounded-xl transition-all active:scale-90 ${theme === 'dark' ? 'bg-zinc-800 text-yellow-400' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <div className={`flex p-0.5 rounded-xl border transition-colors duration-300 overflow-hidden ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-gray-100 border-gray-200'}`}>
            <button onClick={() => setLang('ru')} className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${lang === 'ru' ? (theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white') : 'text-gray-500 hover:bg-zinc-700 hover:text-white'}`}>RU</button>
            <button onClick={() => setLang('uz')} className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${lang === 'uz' ? (theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white') : 'text-gray-500 hover:bg-zinc-700 hover:text-white'}`}>UZ</button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {mode === 'app' ? (
          <div className="w-full max-w-7xl mx-auto py-6 px-4 md:px-8 lg:px-12">
             <div className="mb-6 text-center">
                <h2 className={`text-2xl md:text-3xl lg:text-4xl font-black mb-2 tracking-tight transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>StroyExpress</h2>
                <p className="text-gray-500 text-[10px] md:text-xs font-bold leading-relaxed uppercase tracking-widest">
                  {lang === 'ru' ? 'Твой надежный склад материалов' : 'Sizning ishonchli materiallar omboringiz'}
                </p>
             </div>
             <MarketplaceView 
               lang={lang} 
               setLang={setLang}
               products={products}
               cart={cart}
               view={view}
               setView={setView}
               theme={theme}
               setTheme={setTheme}
               categoryFilter={categoryFilter}
               setCategoryFilter={setCategoryFilter}
               onToggleFavorite={handleToggleFavorite}
               onUpdateCart={handleUpdateCart}
               onAddToCart={onAddToCart}
               chats={chats}
               onSendMessage={handleSendMessage}
               activeSellerChatId={activeSellerChatId}
               setActiveSellerChatId={setActiveSellerChatId}
               userProfile={userProfile}
               onUpdateProfile={setUserProfile}
             />
          </div>
        ) : (
          <ArchitectView />
        )}
      </main>

      <footer className={`border-t py-12 text-center transition-colors duration-300 ${theme === 'dark' ? 'bg-zinc-950 border-zinc-900 text-zinc-600' : 'bg-white border-gray-100 text-gray-400'}`}>
        <p className="text-[9px] font-black uppercase tracking-[0.2em]">StroyExpress Systems Architecture 2024</p>
      </footer>
    </div>
  );
};

export default App;
