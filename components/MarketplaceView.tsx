
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Language, Product, CartItem, Seller, ChatThread, Message, UserProfile, Address } from '../types';
import { TRANSLATIONS, MOCK_SELLERS } from '../constants';
import { ShoppingCart, Search, User, Home, Heart, Star, LayoutGrid, Hammer, Plug, PaintBucket, BrickWall, ArrowLeft, ChevronRight, Plus, Moon, Sun, Droplets, History, X, Globe, MessageSquare, Send, CornerDownRight, Trash2, MapPin, CreditCard, Save } from 'lucide-react';
import ProductModal from './ProductModal';
import { ViewState, Theme } from '../App';

interface Props {
  lang: Language;
  setLang: (l: Language) => void;
  products: Product[];
  cart: CartItem[];
  view: ViewState;
  setView: (v: ViewState) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  categoryFilter: string | null;
  setCategoryFilter: (c: string | null) => void;
  onToggleFavorite: (id: string) => void;
  onUpdateCart: (cart: CartItem[]) => void;
  onAddToCart?: (product: Product, isWholesale: boolean, quantity: number) => void;
  chats: ChatThread[];
  onSendMessage: (sellerId: string, text: string) => void;
  activeSellerChatId: string | null;
  setActiveSellerChatId: (id: string | null) => void;
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

const MarketplaceView: React.FC<Props> = ({ 
  lang, setLang, products, cart, view, setView, theme, setTheme,
  categoryFilter, setCategoryFilter, onToggleFavorite, onUpdateCart, onAddToCart,
  chats, onSendMessage, activeSellerChatId, setActiveSellerChatId,
  userProfile, onUpdateProfile
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [newMessageText, setNewMessageText] = useState('');
  
  // Profile edit states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(userProfile.name);
  const [editPhone, setEditPhone] = useState(userProfile.phone);

  const searchRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  // Fix: Added effect to auto-scroll chat to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats, activeSellerChatId]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesCategory = categoryFilter ? p.category === categoryFilter : true;
      const term = activeSearch || searchQuery;
      const matchesSearch = p.name[lang].toLowerCase().includes(term.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (result.length > 5 && !activeSearch) {
      const groups: Record<string, Product[]> = {};
      result.forEach(p => {
        if (!groups[p.slug]) groups[p.slug] = [];
        groups[p.slug].push(p);
      });

      const interleaved: Product[] = [];
      const keys = Object.keys(groups);
      let maxLen = Math.max(...keys.map(k => groups[k].length));

      for (let i = 0; i < maxLen; i++) {
        keys.forEach(k => {
          if (groups[k][i]) interleaved.push(groups[k][i]);
        });
      }
      return interleaved;
    }
    return result;
  }, [products, categoryFilter, activeSearch, searchQuery, lang]);

  const suggestions = useMemo(() => {
    if (searchQuery.length < 2) return [];
    const uniqueSlugs = new Set<string>();
    const result: Product[] = [];
    for (const p of products) {
      if (p.name[lang].toLowerCase().includes(searchQuery.toLowerCase())) {
        if (!uniqueSlugs.has(p.slug)) {
          uniqueSlugs.add(p.slug);
          result.push(p);
        }
      }
      if (result.length >= 8) break;
    }
    return result;
  }, [products, searchQuery, lang]);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const price = item.isWholesale ? item.priceWholesale : item.priceRetail;
      return acc + (price * item.quantity);
    }, 0);
  }, [cart]);

  // Fix: Implemented clearSearch to reset search states
  const clearSearch = () => {
    setSearchQuery('');
    setActiveSearch('');
    setShowSuggestions(false);
  };

  // Fix: Implemented handleSelectSuggestion to update search from suggestions
  const handleSelectSuggestion = (term: string) => {
    setSearchQuery(term);
    setActiveSearch(term);
    setShowSuggestions(false);
  };

  // Fix: Implemented handleSendMessage for chat functionality
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeSellerChatId && newMessageText.trim()) {
      onSendMessage(activeSellerChatId, newMessageText.trim());
      setNewMessageText('');
    }
  };

  const updateCartQty = (id: string, isWholesale: boolean, delta: number) => {
    const newCart = cart.map(item => {
      if (item.id === id && item.isWholesale === isWholesale) {
        const newQty = Math.max(0, item.quantity + delta);
        // Recalculate if it's still wholesale or retail based on new qty
        const isNowWholesale = newQty >= item.wholesaleMinQty;
        return { ...item, quantity: newQty, isWholesale: isNowWholesale };
      }
      return item;
    }).filter(item => item.quantity > 0);
    onUpdateCart(newCart);
  };

  const removeFromCart = (id: string, isWholesale: boolean) => {
    onUpdateCart(cart.filter(item => !(item.id === id && item.isWholesale === isWholesale)));
  };

  const handleSaveProfile = () => {
    onUpdateProfile({ ...userProfile, name: editName, phone: editPhone });
    setIsEditingProfile(false);
  };

  // Fix: Implemented renderProductCard to display individual product items
  const renderProductCard = (product: Product) => {
    return (
      <div 
        key={product.id}
        onClick={() => setSelectedProduct(product)}
        className={`group relative rounded-[32px] border transition-all cursor-pointer overflow-hidden ${
          theme === 'dark' ? 'bg-zinc-900 border-zinc-800 hover:border-yellow-400' : 'bg-white border-gray-100 hover:border-yellow-400 shadow-sm'
        }`}
      >
        <div className="aspect-square overflow-hidden bg-gray-50 dark:bg-zinc-800">
          <img 
            src={product.image} 
            alt={product.name[lang]} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <button 
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(product.id); }}
            className={`absolute top-4 right-4 p-2.5 rounded-2xl backdrop-blur-md transition-all active:scale-75 ${
              product.isFavorite ? 'bg-red-500 text-white' : 'bg-white/50 text-black dark:bg-black/50 dark:text-white'
            }`}
          >
            <Heart size={16} fill={product.isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            <Star size={10} className="text-yellow-400" fill="currentColor" />
            <span className="text-[10px] font-black">{product.rating.toFixed(1)}</span>
            <span className="text-[10px] text-gray-400 font-bold ml-1">({product.totalReviews})</span>
          </div>
          <h3 className="text-[12px] font-bold line-clamp-2 mb-3 h-8">{product.name[lang]}</h3>
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-black">{product.priceRetail.toLocaleString()}</span>
              <span className="text-[9px] font-bold text-gray-400">UZS</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-yellow-500 font-black">{t.wholesale}: {product.priceWholesale.toLocaleString()}</span>
              <div className="w-8 h-8 rounded-xl bg-yellow-400 text-black flex items-center justify-center active:scale-90 transition-all">
                <Plus size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderHome = () => (
    <div className="animate-in fade-in slide-in-from-bottom-2">
      <div className="relative mb-10" ref={searchRef}>
        <div className={`flex items-center gap-4 w-full py-4 px-6 rounded-[32px] border transition-all duration-300 ${
          theme === 'dark' ? 'bg-zinc-900 border-zinc-800 focus-within:ring-2 focus-within:ring-yellow-400/20' : 'bg-white border-gray-100 shadow-2xl shadow-black/5 focus-within:ring-2 focus-within:ring-yellow-400/20'
        }`}>
          <Search className="text-gray-400" size={20} />
          <input 
            type="text"
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm font-bold outline-none border-none placeholder:text-gray-400"
            value={searchQuery}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveSearch('');
              setShowSuggestions(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setActiveSearch(searchQuery);
                setShowSuggestions(false);
              }
            }}
          />
          {searchQuery && (
            <button onClick={clearSearch} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800">
              <X size={16} className="text-gray-400" />
            </button>
          )}
        </div>

        {showSuggestions && (
          <div className={`absolute top-full left-0 w-full mt-3 rounded-[32px] border z-[250] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 ${
            theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100'
          }`}>
            {suggestions.length > 0 ? (
              <div className="py-2">
                <div className="px-6 py-3 border-b dark:border-zinc-800 flex items-center justify-between">
                   <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">{t.popularRequests}</span>
                </div>
                {suggestions.map((p, idx) => (
                  <div 
                    key={idx}
                    onClick={() => handleSelectSuggestion(p.name[lang])}
                    className={`flex items-center gap-4 px-6 py-4 cursor-pointer transition-colors ${
                      theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-xl">
                       <Search size={16} className="text-gray-400" />
                    </div>
                    <div className="flex-1">
                       <div className="text-[13px] font-bold">{p.name[lang]}</div>
                       <div className="text-[9px] font-black uppercase text-yellow-500 tracking-tighter">
                          {p.category} • {products.filter(item => item.slug === p.slug).length} {t.variantsFound}
                       </div>
                    </div>
                    <ChevronRight size={14} className="text-gray-300" />
                  </div>
                ))}
              </div>
            ) : searchQuery.length >= 2 ? (
              <div className="p-12 text-center">
                 <Search size={40} className="mx-auto text-gray-200 dark:text-zinc-800 mb-4" />
                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{t.noResults}</p>
              </div>
            ) : (
              <div className="p-6 space-y-3">
                 <div className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2">{t.popularRequests}</div>
                 {['Knauf', 'Makita', 'Cement', 'Grohe', 'Ariston'].map((tag, idx) => (
                   <button 
                    key={idx} 
                    onClick={() => handleSelectSuggestion(tag)}
                    className={`flex items-center gap-3 w-full p-3 rounded-2xl border transition-all text-left group ${
                      theme === 'dark' ? 'bg-zinc-800 border-zinc-700 hover:border-yellow-400' : 'bg-gray-50 border-gray-100 hover:border-yellow-400'
                    }`}
                   >
                     <History size={14} className="text-gray-400" />
                     <span className="text-[12px] font-bold">{tag}</span>
                   </button>
                 ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-3 mb-12 overflow-x-auto pb-4 no-scrollbar">
        {[
          { id: 'materials', icon: BrickWall, label: t.materials },
          { id: 'tools', icon: Hammer, label: t.tools },
          { id: 'electrical', icon: Plug, label: t.electrical },
          { id: 'finishing', icon: PaintBucket, label: t.finishing },
          { id: 'plumbing', icon: Droplets, label: t.plumbing }
        ].map(cat => (
          <button 
            key={cat.id}
            onClick={() => { setCategoryFilter(categoryFilter === cat.id ? null : cat.id); setActiveSearch(''); }}
            className={`flex items-center gap-3 px-6 py-4 rounded-[28px] border-2 transition-all whitespace-nowrap text-[12px] font-black uppercase tracking-tight ${
              categoryFilter === cat.id 
                ? 'bg-yellow-400 border-yellow-400 text-black shadow-xl shadow-yellow-400/20' 
                : (theme === 'dark' ? 'bg-zinc-900 border-zinc-800 text-gray-400' : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200')
            }`}
          >
            <cat.icon size={18} />
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredProducts.map(product => renderProductCard(product))}
      </div>
    </div>
  );

  const renderCart = () => (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 space-y-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-black uppercase tracking-tighter">{t.yourOrder}</h2>
        <span className="px-4 py-1.5 bg-yellow-400 text-black rounded-full text-[10px] font-black uppercase tracking-widest">{cart.length} {t.itemsCount}</span>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20">
           <ShoppingCart size={64} className="mx-auto mb-6 text-gray-200 dark:text-zinc-800" />
           <p className="font-black uppercase text-[12px] tracking-[0.2em] text-gray-400 mb-6">{t.emptyCart}</p>
           <button onClick={() => setView('home')} className="px-8 py-4 bg-yellow-400 text-black rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all">
              {t.continueShopping}
           </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           <div className="lg:col-span-7 space-y-4">
              {cart.map((item, idx) => {
                const seller = MOCK_SELLERS.find(s => s.id === item.selectedSellerId);
                const itemPrice = item.isWholesale ? item.priceWholesale : item.priceRetail;
                return (
                  <div key={`${item.id}-${item.isWholesale}`} className={`p-4 rounded-[32px] border flex gap-4 transition-all ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-sm'}`}>
                    <img src={item.image} className="w-20 h-20 rounded-2xl object-cover bg-gray-50" />
                    <div className="flex-1 min-w-0">
                       <div className="flex items-center gap-1.5 mb-1">
                          <img src={seller?.logo} className="w-4 h-4 rounded-full" />
                          <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">{seller?.name}</span>
                       </div>
                       <h3 className="text-xs font-bold truncate mb-1">{item.name[lang]}</h3>
                       <div className="flex items-center gap-2 mb-2">
                          <span className={`text-[10px] font-black ${item.isWholesale ? 'text-yellow-500' : 'text-gray-400'}`}>
                             {item.isWholesale ? t.wholesale : t.retail}
                          </span>
                          <span className="text-[10px] font-black">{itemPrice.toLocaleString()} UZS</span>
                       </div>
                       <div className="flex items-center justify-between">
                          <div className={`flex items-center gap-3 p-1 rounded-xl ${theme === 'dark' ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                             <button onClick={() => updateCartQty(item.id, item.isWholesale, -1)} className="p-1.5 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                             <span className="text-xs font-black min-w-[20px] text-center">{item.quantity}</span>
                             <button onClick={() => updateCartQty(item.id, item.isWholesale, 1)} className="p-1.5 hover:text-yellow-500 transition-colors"><Plus size={14} /></button>
                          </div>
                          <div className="text-xs font-black">{(itemPrice * item.quantity).toLocaleString()} UZS</div>
                       </div>
                    </div>
                  </div>
                );
              })}
           </div>

           <div className="lg:col-span-5 space-y-6">
              <div className={`p-6 rounded-[32px] border ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-xl'}`}>
                 <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">{t.deliveryAddress}</h3>
                 <div className="space-y-4">
                    {userProfile.addresses.map(addr => (
                      <div key={addr.id} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${addr.isDefault ? 'border-yellow-400 bg-yellow-400/5' : 'border-transparent bg-gray-50 dark:bg-zinc-800'}`}>
                         <div className="flex items-center gap-2 mb-1">
                            <MapPin size={14} className="text-yellow-500" />
                            <span className="text-xs font-black uppercase">{addr.label}</span>
                         </div>
                         <p className="text-[10px] text-gray-400 font-bold">{addr.fullAddress}</p>
                      </div>
                    ))}
                    <button className="w-full py-3 border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:border-yellow-400 hover:text-yellow-400 transition-all">
                       + {t.addAddress}
                    </button>
                 </div>
              </div>

              <div className={`p-6 rounded-[32px] border ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-100 shadow-2xl'}`}>
                 <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-[10px] font-black uppercase text-gray-400">
                       <span>{t.total}</span>
                       <span>{cartTotal.toLocaleString()} UZS</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-black uppercase text-green-500">
                       <span>Доставка</span>
                       <span>Бесплатно</span>
                    </div>
                    <div className="h-[1px] bg-gray-100 dark:bg-zinc-800 my-2" />
                    <div className="flex justify-between items-baseline">
                       <span className="text-xs font-black uppercase">{t.grandTotal}</span>
                       <span className="text-2xl font-black">{cartTotal.toLocaleString()} <span className="text-sm">UZS</span></span>
                    </div>
                 </div>

                 <button className="w-full py-5 bg-yellow-400 text-black rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3">
                    <CreditCard size={18} />
                    {t.checkout}
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 space-y-6">
      <div className={`p-8 rounded-[40px] border relative overflow-hidden ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-xl'}`}>
         <div className="flex flex-col items-center text-center mb-8">
            <div className="relative mb-4 group">
               <img src={userProfile.avatar} className="w-24 h-24 rounded-[32px] object-cover border-4 border-yellow-400" />
               <div className="absolute inset-0 bg-black/40 rounded-[32px] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                  <Plus className="text-white" />
               </div>
            </div>
            {isEditingProfile ? (
              <div className="w-full space-y-3">
                <input 
                  type="text" 
                  value={editName} 
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-zinc-800 p-3 rounded-xl text-center font-black outline-none border-2 border-yellow-400/20 focus:border-yellow-400"
                />
                <input 
                  type="text" 
                  value={editPhone} 
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-zinc-800 p-3 rounded-xl text-center font-black outline-none border-2 border-yellow-400/20 focus:border-yellow-400"
                />
                <button onClick={handleSaveProfile} className="bg-yellow-400 text-black px-6 py-2 rounded-xl font-black uppercase text-[10px] flex items-center gap-2 mx-auto">
                   <Save size={14} /> {t.saveChanges}
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black uppercase tracking-tight">{userProfile.name}</h2>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{userProfile.phone}</p>
                <button onClick={() => setIsEditingProfile(true)} className="mt-4 px-6 py-2 border-2 border-gray-100 dark:border-zinc-800 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-yellow-400 transition-all">{t.editProfile}</button>
              </>
            )}
         </div>

         <div className="grid grid-cols-2 gap-3 mb-8">
            <div onClick={() => setView('fav_list')} className={`p-4 rounded-[28px] border text-center cursor-pointer hover:border-red-400 transition-all ${theme === 'dark' ? 'bg-zinc-800/50 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
               <Heart size={20} className="mx-auto mb-2 text-red-500" />
               <div className="text-[9px] font-black uppercase text-gray-400">{t.favorites}</div>
               <div className="text-xs font-black">{products.filter(p => p.isFavorite).length}</div>
            </div>
            <div className={`p-4 rounded-[28px] border text-center cursor-pointer hover:border-blue-400 transition-all ${theme === 'dark' ? 'bg-zinc-800/50 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
               <History size={20} className="mx-auto mb-2 text-blue-500" />
               <div className="text-[9px] font-black uppercase text-gray-400">{t.history}</div>
               <div className="text-xs font-black">12</div>
            </div>
         </div>

         <div className="space-y-3">
            <button onClick={() => setView('settings')} className="w-full p-5 rounded-3xl flex items-center justify-between group hover:bg-yellow-400 transition-all bg-gray-50 dark:bg-zinc-800">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-center text-gray-400 group-hover:text-yellow-500">
                     <Globe size={18} />
                  </div>
                  <span className="text-xs font-black uppercase group-hover:text-black">{t.settings}</span>
               </div>
               <ChevronRight size={18} className="text-gray-300 group-hover:text-black" />
            </button>
            <button className="w-full p-5 rounded-3xl flex items-center justify-between group hover:bg-red-500 transition-all bg-gray-50 dark:bg-zinc-800">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-center text-gray-400 group-hover:text-red-500">
                     <History size={18} />
                  </div>
                  <span className="text-xs font-black uppercase group-hover:text-white">{t.logout}</span>
               </div>
               <ChevronRight size={18} className="text-gray-300 group-hover:text-white" />
            </button>
         </div>
      </div>
    </div>
  );

  const renderChat = () => {
    const activeChat = chats.find(c => c.sellerId === activeSellerChatId);
    const seller = MOCK_SELLERS.find(s => s.id === activeSellerChatId);

    return (
      <div className="h-[calc(100vh-180px)] max-w-5xl mx-auto flex flex-col md:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4">
        <div className={`w-full md:w-80 rounded-[32px] overflow-hidden border flex flex-col ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className="p-6 border-b dark:border-zinc-800">
             <h2 className="text-xl font-black uppercase tracking-tight">{t.messages}</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
             {chats.length === 0 ? (
               <div className="p-10 text-center">
                  <MessageSquare size={32} className="mx-auto mb-4 text-gray-300" />
                  <p className="text-[10px] font-black uppercase text-gray-400 leading-relaxed">{t.noMessages}</p>
               </div>
             ) : (
               chats.map(chat => {
                 const s = MOCK_SELLERS.find(ms => ms.id === chat.sellerId);
                 const lastMsg = chat.messages[chat.messages.length - 1];
                 return (
                   <button 
                    key={chat.sellerId}
                    onClick={() => setActiveSellerChatId(chat.sellerId)}
                    className={`w-full p-4 rounded-3xl flex items-center gap-3 transition-all ${activeSellerChatId === chat.sellerId ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/10' : (theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-gray-50')}`}
                   >
                     <img src={s?.logo} className="w-10 h-10 rounded-xl object-cover" />
                     <div className="flex-1 text-left overflow-hidden">
                        <div className="font-black text-xs uppercase truncate">{s?.name}</div>
                        <div className={`text-[10px] truncate ${activeSellerChatId === chat.sellerId ? 'text-black/60' : 'text-gray-400'}`}>
                           {lastMsg?.text}
                        </div>
                     </div>
                   </button>
                 );
               })
             )}
          </div>
        </div>

        <div className={`flex-1 rounded-[32px] border overflow-hidden flex flex-col ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-xl'}`}>
          {activeSellerChatId && seller ? (
            <>
              <div className="p-4 border-b dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <img src={seller.logo} className="w-10 h-10 rounded-xl object-cover" />
                   <div>
                      <div className="font-black text-xs uppercase">{seller.name}</div>
                      <div className="flex items-center gap-1">
                         <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                         <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">{t.supportOnline}</span>
                      </div>
                   </div>
                </div>
                <button onClick={() => setActiveSellerChatId(null)} className="md:hidden p-2">
                   <ArrowLeft size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                 {activeChat?.messages.map(msg => (
                   <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] px-5 py-3 rounded-[24px] ${msg.senderId === 'me' ? 'bg-black text-white rounded-tr-none' : (theme === 'dark' ? 'bg-zinc-800 text-gray-200 rounded-tl-none' : 'bg-gray-100 text-black rounded-tl-none')}`}>
                         <p className="text-[13px] font-medium leading-relaxed">{msg.text}</p>
                         <div className="text-[8px] opacity-40 font-bold uppercase tracking-widest mt-1 text-right">{msg.timestamp}</div>
                      </div>
                   </div>
                 ))}
                 <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="p-4 border-t dark:border-zinc-800 flex items-center gap-3">
                 <input 
                   type="text" 
                   value={newMessageText}
                   onChange={(e) => setNewMessageText(e.target.value)}
                   placeholder={t.writeMessage}
                   className="flex-1 bg-transparent py-3 px-4 outline-none font-bold text-sm"
                 />
                 <button className="bg-yellow-400 text-black p-3 rounded-2xl active:scale-90 transition-all shadow-lg shadow-yellow-400/20">
                    <Send size={18} />
                 </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
               <div className="w-20 h-20 rounded-full bg-yellow-400/10 flex items-center justify-center mb-6">
                  <MessageSquare size={32} className="text-yellow-500" />
               </div>
               <h3 className="text-xl font-black uppercase tracking-tight mb-2">Ваш мессенджер</h3>
               <p className="text-gray-400 text-xs font-bold uppercase tracking-widest max-w-xs">{t.noMessages}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="pb-32 px-1">
      {view === 'home' && renderHome()}
      {view === 'chat' && renderChat()}
      {view === 'cart' && renderCart()}
      {view === 'profile' && renderProfile()}
      
      {view === 'settings' && (
        <div className="max-w-xl mx-auto space-y-6 animate-in fade-in">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setView('profile')} className="p-2 rounded-xl bg-gray-100 dark:bg-zinc-800">
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-2xl font-black uppercase tracking-tight">{t.settings}</h2>
          </div>
          <div className="space-y-4">
            <div className={`p-6 rounded-[32px] border transition-all ${theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-sm'}`}>
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">{lang === 'ru' ? 'Интерфейс' : 'Interfeys'}</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${theme === 'dark' ? 'bg-zinc-800 text-yellow-400' : 'bg-gray-50 text-gray-400'}`}>
                      {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                    </div>
                    <span className="font-bold text-sm">{theme === 'dark' ? 'Темная тема' : 'Светлая тема'}</span>
                  </div>
                  <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className={`w-12 h-6 rounded-full relative transition-all ${theme === 'dark' ? 'bg-yellow-400' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${theme === 'dark' ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${theme === 'dark' ? 'bg-zinc-800 text-blue-400' : 'bg-gray-50 text-gray-400'}`}>
                      <Globe size={18} />
                    </div>
                    <span className="font-bold text-sm">{lang === 'ru' ? 'Русский язык' : 'O\'zbek tili'}</span>
                  </div>
                  <div className="flex bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                    <button onClick={() => setLang('ru')} className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'ru' ? 'bg-yellow-400 text-black shadow-sm' : 'text-gray-400'}`}>RU</button>
                    <button onClick={() => setLang('uz')} className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'uz' ? 'bg-yellow-400 text-black shadow-sm' : 'text-gray-400'}`}>UZ</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          lang={lang} 
          theme={theme}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p, isW, q) => {
            if (onAddToCart) onAddToCart(p, isW, q);
          }}
          onAskSeller={(sellerId) => {
            setActiveSellerChatId(sellerId);
            setView('chat');
            setSelectedProduct(null);
          }}
        />
      )}
      
      {/* Mobile Nav */}
      <nav className={`fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md p-4 rounded-[36px] flex items-center justify-around z-[150] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] backdrop-blur-3xl border transition-all duration-300 ${
        theme === 'dark' ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/95 border-gray-100'
      }`}>
        {[
          { id: 'home', icon: Home },
          { id: 'chat', icon: MessageSquare },
          { id: 'cart', icon: ShoppingCart, badge: cart.length },
          { id: 'profile', icon: User }
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setView(item.id as ViewState)}
            className={`relative p-4 rounded-2xl transition-all active:scale-75 ${
              (view === item.id)
                ? 'bg-yellow-400 text-black shadow-xl shadow-yellow-400/20' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon size={22} />
            {item.badge ? (
              <span className="absolute top-2 right-2 bg-red-500 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white dark:border-zinc-900">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default MarketplaceView;
