
import React, { useState, useEffect, useMemo } from 'react';
import { Product, Language, Review, Seller } from '../types';
import { TRANSLATIONS, MOCK_SELLERS, MOCK_REVIEWS } from '../constants';
import { X, Star, Minus, Plus, MessageCircle, ShieldCheck, ShoppingCart, Package, ArrowUpCircle, ChevronRight, Store, MapPin, Truck, CornerDownRight, Send } from 'lucide-react';
import { Theme } from '../App';

interface Props {
  product: Product;
  lang: Language;
  theme: Theme;
  onClose: () => void;
  onAddToCart: (p: Product, isWholesale: boolean, qty: number) => void;
  onAskSeller?: (sellerId: string) => void;
}

const ProductModal: React.FC<Props> = ({ product, lang, theme, onClose, onAddToCart, onAskSeller }) => {
  const [activeOffer, setActiveOffer] = useState({
    sellerId: product.sellerId,
    priceRetail: product.priceRetail,
    priceWholesale: product.priceWholesale,
    stock: product.stock,
    wholesaleMinQty: product.wholesaleMinQty
  });
  
  const [qty, setQty] = useState(1);
  const [isWholesale, setIsWholesale] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'sellers' | 'reviews'>('specs');
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const t = TRANSLATIONS[lang];

  const seller = useMemo(() => MOCK_SELLERS.find(s => s.id === activeOffer.sellerId) || MOCK_SELLERS[0], [activeOffer.sellerId]);

  const { lots, remainder, nextLotAdd, progressPercent } = useMemo(() => {
    const fullLots = Math.floor(qty / activeOffer.wholesaleMinQty);
    const rem = qty % activeOffer.wholesaleMinQty;
    const add = rem === 0 ? 0 : activeOffer.wholesaleMinQty - rem;
    const progress = (rem / activeOffer.wholesaleMinQty) * 100;
    return { lots: fullLots, remainder: rem, nextLotAdd: add, progressPercent: progress };
  }, [qty, activeOffer.wholesaleMinQty]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = originalOverflow || 'auto'; };
  }, []);

  const handleQtyChange = (delta: number) => {
    const newQty = Math.max(0, Math.min(qty + delta, activeOffer.stock));
    setQty(newQty);
    setIsWholesale(newQty >= activeOffer.wholesaleMinQty);
  };

  const handleManualQtyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val)) {
      const clamped = Math.max(0, Math.min(val, activeOffer.stock));
      setQty(clamped);
      setIsWholesale(clamped >= activeOffer.wholesaleMinQty);
    } else if (e.target.value === '') {
      setQty(0);
    }
  };

  const fillToNextLot = () => {
    if (nextLotAdd > 0) {
      const newQty = Math.min(qty + nextLotAdd, activeOffer.stock);
      setQty(newQty);
      setIsWholesale(newQty >= activeOffer.wholesaleMinQty);
    }
  };

  const onAddClick = () => {
    if (qty > 0) {
      const selectedProduct = {
        ...product,
        sellerId: activeOffer.sellerId,
        priceRetail: activeOffer.priceRetail,
        priceWholesale: activeOffer.priceWholesale,
        wholesaleMinQty: activeOffer.wholesaleMinQty
      };
      onAddToCart(selectedProduct, isWholesale, qty);
      onClose();
    }
  };

  const handlePostResponse = (reviewId: string) => {
    const draft = replyDrafts[reviewId];
    if (!draft?.trim()) return;

    setReviews(prev => prev.map(r => r.id === reviewId ? {
      ...r,
      sellerResponse: {
        text: draft,
        date: new Date().toLocaleDateString()
      }
    } : r));

    setReplyDrafts(prev => {
      const next = { ...prev };
      delete next[reviewId];
      return next;
    });
  };

  const handleDraftChange = (reviewId: string, val: string) => {
    setReplyDrafts(prev => ({ ...prev, [reviewId]: val }));
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300 p-0 sm:p-4">
      <div className="absolute inset-0" onClick={onClose}></div>
      
      <div className={`w-full max-w-4xl max-h-[95vh] rounded-t-[40px] sm:rounded-[40px] overflow-hidden flex flex-col shadow-2xl relative z-10 animate-in slide-in-from-bottom-10 transition-colors duration-300 ${theme === 'dark' ? 'bg-zinc-900 text-white' : 'bg-white text-gray-900'}`}>
        
        <button onClick={onClose} className={`absolute top-4 right-4 z-[210] p-2 backdrop-blur-sm rounded-full shadow transition-all active:scale-90 ${theme === 'dark' ? 'bg-zinc-800 text-white hover:bg-zinc-700' : 'bg-gray-100/80 text-black hover:bg-white'}`}>
          <X size={20} />
        </button>

        <div className="overflow-y-auto flex-1 scrollbar-hide">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            <div className="lg:col-span-5 relative aspect-square lg:aspect-auto lg:h-[600px] bg-gray-50 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
              <img src={product.image} className="w-full h-full object-cover" alt={product.name[lang]} />
              <div className="absolute bottom-6 left-6 right-6">
                 <div className="backdrop-blur-xl bg-white/20 dark:bg-black/20 p-4 rounded-[24px] border border-white/20">
                    <div className="flex items-center gap-3">
                       <img src={seller.logo} className="w-10 h-10 rounded-xl object-cover border-2 border-white/50" />
                       <div className="flex-1">
                          <h4 className="text-[11px] font-black uppercase text-white tracking-tighter">{seller.name}</h4>
                          <div className="flex items-center gap-1.5 text-[9px] text-white/70 font-bold uppercase">
                             <MapPin size={10} /> {seller.location[lang]}
                          </div>
                       </div>
                       <button onClick={() => onAskSeller?.(seller.id)} className="bg-yellow-400 text-black p-2.5 rounded-xl active:scale-90 transition-all shadow-lg">
                          <MessageCircle size={18} />
                       </button>
                    </div>
                 </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 lg:p-10 flex flex-col">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-lg tracking-[0.15em] ${theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white'}`}>{product.category}</span>
                  {seller.isVerified && (
                    <span className="text-[8px] font-black uppercase bg-green-500 text-white px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <ShieldCheck size={10} /> VERIFIED SELLER
                    </span>
                  )}
                </div>
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 leading-tight">{product.name[lang]}</h2>
                <div className="flex items-center gap-4">
                  <div className="flex text-yellow-400 items-center gap-1">
                    <Star size={16} fill="currentColor" />
                    <span className="font-black text-lg">{product.rating}</span>
                  </div>
                  <div className="h-4 w-[1px] bg-gray-200 dark:bg-zinc-800" />
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{product.totalReviews} {t.reviews}</span>
                  <div className="h-4 w-[1px] bg-gray-200 dark:bg-zinc-800" />
                  <span className="text-[11px] font-bold text-green-500 uppercase tracking-widest">{product.soldLastMonth} {t.soldMonthly}</span>
                </div>
              </div>

              <div className="flex gap-8 border-b dark:border-zinc-800 mb-8 overflow-x-auto no-scrollbar">
                {[
                  { id: 'specs', label: t.allSpecs },
                  { id: 'sellers', label: t.otherSellers },
                  { id: 'reviews', label: t.reviews }
                ].map(tab => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-4 text-[11px] font-black uppercase tracking-widest transition-all relative whitespace-nowrap ${activeTab === tab.id ? (theme === 'dark' ? 'text-white' : 'text-black') : 'text-gray-400'}`}
                  >
                    {tab.label}
                    {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 rounded-full animate-in fade-in" />}
                  </button>
                ))}
              </div>

              <div className="flex-1">
                {activeTab === 'specs' && (
                  <div className="space-y-6 animate-in slide-in-from-bottom-2">
                    <div className="grid grid-cols-2 gap-4">
                       <div className={`p-4 rounded-3xl border ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-gray-50 border-gray-100'}`}>
                          <Truck size={18} className="text-blue-500 mb-2" />
                          <div className="text-[8px] font-black uppercase text-gray-400">{t.deliveryTime}</div>
                          <div className="text-xs font-bold">{seller.deliveryTime[lang]}</div>
                       </div>
                       <div className={`p-4 rounded-3xl border ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-gray-50 border-gray-100'}`}>
                          <Package size={18} className="text-yellow-500 mb-2" />
                          <div className="text-[8px] font-black uppercase text-gray-400">{t.leftInStock}</div>
                          <div className="text-xs font-bold">{activeOffer.stock} {t.unitsShort}</div>
                       </div>
                    </div>
                    
                    <div className={`p-5 rounded-[32px] border transition-all ${theme === 'dark' ? 'bg-zinc-800/40 border-zinc-700' : 'bg-white border-gray-100 shadow-sm'}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Package size={16} className="text-yellow-500" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">LOTS & BATCHES</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className={`p-3 rounded-2xl flex items-center gap-3 ${theme === 'dark' ? 'bg-zinc-900' : 'bg-gray-50'}`}>
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${lots > 0 ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' : 'bg-gray-200 dark:bg-zinc-800 text-gray-400'}`}>
                            {lots}
                          </div>
                          <div className="flex flex-col leading-none">
                            <span className="text-[10px] font-black uppercase">{t.wholesaleLots}</span>
                            <span className="text-[7px] font-bold text-gray-400 uppercase mt-1">Batches</span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-2xl flex items-center gap-3 ${theme === 'dark' ? 'bg-zinc-900' : 'bg-gray-50'}`}>
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${remainder > 0 ? (theme === 'dark' ? 'bg-zinc-700 text-white' : 'bg-white text-black shadow-sm') : 'bg-gray-200 dark:bg-zinc-800 text-gray-400'}`}>
                            {remainder}
                          </div>
                          <div className="flex flex-col leading-none">
                            <span className="text-[10px] font-black uppercase">{t.remainder}</span>
                            <span className="text-[7px] font-bold text-gray-400 uppercase mt-1">Loose units</span>
                          </div>
                        </div>
                      </div>

                      {nextLotAdd > 0 && qty > 0 && (
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-dashed border-inherit">
                          <div className="flex-1">
                            <div className="flex justify-between text-[8px] font-black uppercase text-gray-400 mb-1.5 px-1">
                              <span>Next Batch Progress</span>
                              <span className="text-yellow-500">{Math.round(progressPercent)}%</span>
                            </div>
                            <div className={`h-2 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-zinc-900' : 'bg-gray-100'}`}>
                              <div className="h-full bg-yellow-400 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                            </div>
                          </div>
                          <button onClick={fillToNextLot} className="bg-yellow-400 text-black px-3 py-2 rounded-xl text-[9px] font-black uppercase flex items-center gap-1 active:scale-95 transition-all">
                             <ArrowUpCircle size={12} /> +{nextLotAdd}
                          </button>
                        </div>
                      )}
                    </div>

                    <div className={`p-5 rounded-[32px] transition-colors ${theme === 'dark' ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <button onClick={() => handleQtyChange(-1)} className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm active:scale-90 transition-all ${theme === 'dark' ? 'bg-zinc-700 text-white' : 'bg-white text-black'}`}>
                                <Minus size={18} />
                             </button>
                             <input 
                               type="number" 
                               value={qty} 
                               onChange={handleManualQtyChange}
                               className="w-12 text-center text-xl font-black bg-transparent border-none outline-none"
                             />
                             <button onClick={() => handleQtyChange(1)} className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm active:scale-90 transition-all ${theme === 'dark' ? 'bg-zinc-700 text-white' : 'bg-white text-black'}`}>
                                <Plus size={18} />
                             </button>
                          </div>
                          <div className="text-right">
                             <div className="text-2xl font-black flex items-baseline gap-1 justify-end">
                                {Math.round((isWholesale ? activeOffer.priceWholesale : activeOffer.priceRetail) * qty).toLocaleString()}
                                <span className="text-xs font-bold opacity-50">UZS</span>
                             </div>
                             <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{t.total}</div>
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sellers' && (
                  <div className="space-y-3 animate-in fade-in">
                    <div className="border-2 border-yellow-400 p-4 rounded-[28px] relative overflow-hidden bg-yellow-400/5">
                       <div className="absolute top-0 right-0 bg-yellow-400 text-black px-3 py-1 text-[8px] font-black uppercase">Selected</div>
                       <div className="flex items-center gap-4">
                          <img src={seller.logo} className="w-12 h-12 rounded-xl object-cover" />
                          <div className="flex-1">
                             <div className="font-black text-xs uppercase">{seller.name}</div>
                             <div className="flex items-center gap-1.5">
                                <Star size={10} className="text-yellow-400" fill="currentColor" />
                                <span className="text-[10px] font-bold">{seller.rating}</span>
                             </div>
                          </div>
                          <div className="text-right">
                             <div className="text-sm font-black">{activeOffer.priceRetail.toLocaleString()} <span className="text-[9px]">UZS</span></div>
                             <div className="text-[8px] font-bold text-gray-400 uppercase">Retail Price</div>
                          </div>
                       </div>
                    </div>
                    {product.otherOffers?.map(offer => {
                      const otherSeller = MOCK_SELLERS.find(s => s.id === offer.sellerId)!;
                      return (
                        <div 
                          key={offer.sellerId}
                          onClick={() => {
                             setActiveOffer(offer);
                             setQty(1);
                             setIsWholesale(false);
                          }}
                          className={`p-4 rounded-[28px] border cursor-pointer transition-all hover:border-yellow-400 group ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-100 shadow-sm'}`}
                        >
                          <div className="flex items-center gap-4">
                             <img src={otherSeller.logo} className="w-10 h-10 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                             <div className="flex-1">
                                <div className="font-bold text-xs uppercase">{otherSeller.name}</div>
                                <div className="text-[9px] text-gray-400 font-medium">Delivery: {otherSeller.deliveryTime[lang]}</div>
                             </div>
                             <div className="text-right">
                                <div className="text-sm font-black">{offer.priceRetail.toLocaleString()} <span className="text-[9px]">UZS</span></div>
                                <div className="text-[10px] text-yellow-500 font-bold">Wholesale: {offer.priceWholesale.toLocaleString()}</div>
                             </div>
                             <ChevronRight size={16} className="text-gray-300 group-hover:text-yellow-400" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6 animate-in fade-in">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{t.productReviews}</h3>
                    {reviews.filter(r => r.targetId === product.slug).length === 0 ? (
                      <div className="p-10 text-center opacity-30">
                        <Star size={32} className="mx-auto mb-2" />
                        <p className="text-[10px] font-black uppercase">No reviews yet</p>
                      </div>
                    ) : (
                      reviews.filter(r => r.targetId === product.slug).map(review => (
                        <div key={review.id} className="space-y-3">
                          <div className={`p-6 rounded-[28px] ${theme === 'dark' ? 'bg-zinc-800' : 'bg-gray-50'}`}>
                            <div className="flex justify-between items-start mb-3">
                               <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center font-black text-xs text-black uppercase">
                                     {review.userName[0]}
                                  </div>
                                  <div>
                                     <div className="text-xs font-black uppercase tracking-tight">{review.userName}</div>
                                     <div className="text-[8px] font-bold text-gray-400 uppercase">{review.date}</div>
                                  </div>
                               </div>
                               <div className="flex text-yellow-400">
                                  {[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i < review.rating ? "currentColor" : "none"} />)}
                               </div>
                            </div>
                            <p className="text-[12px] leading-relaxed font-medium mb-4">{review.comment}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                               <div className="text-[9px]"><span className="font-black uppercase text-green-500 mr-1">{t.pros}:</span> {review.pros}</div>
                               <div className="text-[9px]"><span className="font-black uppercase text-red-500 mr-1">{t.cons}:</span> {review.cons}</div>
                            </div>
                          </div>
                          
                          {review.sellerResponse ? (
                            <div className={`ml-8 p-5 rounded-[24px] border-l-4 border-yellow-400 relative animate-in slide-in-from-left-2 ${theme === 'dark' ? 'bg-zinc-800/40 border-l-yellow-400/50' : 'bg-yellow-50/30 border-l-yellow-400'}`}>
                              <div className="flex items-center gap-2 mb-2">
                                <CornerDownRight size={14} className="text-yellow-500" />
                                <span className="text-[9px] font-black uppercase text-yellow-600 tracking-widest">{t.sellerAnswer}</span>
                              </div>
                              <p className="text-[11px] font-bold italic leading-relaxed opacity-80">{review.sellerResponse.text}</p>
                              <div className="text-[8px] font-bold text-gray-400 uppercase mt-2 text-right">{review.sellerResponse.date}</div>
                            </div>
                          ) : (
                            <div className="ml-8 p-4 rounded-[28px] border border-dashed border-gray-300 dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-900/50">
                              <div className="flex items-center gap-3">
                                <textarea
                                  value={replyDrafts[review.id] || ''}
                                  onChange={(e) => handleDraftChange(review.id, e.target.value)}
                                  placeholder={t.writeResponsePlaceholder}
                                  className="flex-1 bg-transparent text-[11px] font-bold outline-none resize-none min-h-[40px] py-2"
                                />
                                <button 
                                  onClick={() => handlePostResponse(review.id)}
                                  disabled={!replyDrafts[review.id]?.trim()}
                                  className="bg-yellow-400 text-black p-2 rounded-xl shadow-lg active:scale-90 transition-all disabled:opacity-30"
                                >
                                  <Send size={16} />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-4">
                 <button 
                   onClick={() => onAskSeller?.(seller.id)}
                   className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.1em] text-[10px] flex items-center justify-center gap-3 transition-all ${theme === 'dark' ? 'bg-zinc-800 text-white' : 'bg-gray-100 text-black'}`}
                 >
                   <MessageCircle size={16} />
                   {t.askSeller}
                 </button>
                 
                 <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => { setIsWholesale(false); setQty(1); }}
                      className={`p-4 rounded-2xl border-2 transition-all text-left relative overflow-hidden group ${!isWholesale ? 'border-black bg-black text-white' : (theme === 'dark' ? 'border-zinc-800 bg-zinc-800 text-zinc-500' : 'border-gray-200 bg-white text-gray-400')}`}
                    >
                       <div className="text-[8px] font-black uppercase tracking-widest mb-1">{t.retail}</div>
                       <div className="font-black text-sm">{activeOffer.priceRetail.toLocaleString()} <span className="text-[10px] opacity-60">UZS</span></div>
                    </button>
                    <button 
                      onClick={() => { setIsWholesale(true); setQty(activeOffer.wholesaleMinQty); }}
                      className={`p-4 rounded-2xl border-2 transition-all text-left relative overflow-hidden group ${isWholesale ? 'border-yellow-400 bg-yellow-400 text-black' : (theme === 'dark' ? 'border-zinc-800 bg-zinc-800 text-zinc-500' : 'border-gray-200 bg-white text-gray-400')}`}
                    >
                       <div className="text-[8px] font-black uppercase tracking-widest mb-1">{t.wholesale} ({activeOffer.wholesaleMinQty}+)</div>
                       <div className="font-black text-sm">{activeOffer.priceWholesale.toLocaleString()} <span className="text-[10px] opacity-60">UZS</span></div>
                    </button>
                 </div>

                 <button 
                   onClick={onAddClick}
                   disabled={qty === 0}
                   className="w-full py-5 bg-yellow-400 text-black rounded-[20px] font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 hover:bg-yellow-500 disabled:opacity-50"
                 >
                   <ShoppingCart size={18} />
                   {t.addToCart}
                 </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
