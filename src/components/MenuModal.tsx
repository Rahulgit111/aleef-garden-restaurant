import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory, DietaryTag } from '../types';
import { Search, Plus, Check, Ban, Sparkles, Flame, Leaf, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  cartItemIds: Record<string, number>;
  onOpenCart?: () => void;
  cartCount?: number;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  onClose,
  items,
  onAddToCart,
  cartItemIds,
  onOpenCart,
  cartCount = 0,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnlyFilter, setVegOnlyFilter] = useState(false);
  const [selectedDietaryTag, setSelectedDietaryTag] = useState<DietaryTag | 'All'>('All');

  const categories: MenuCategory[] = [
    'All',
    'Biryani',
    'Starters',
    'Arabian Special',
    'Tandoori & Grill',
    'Chinese',
    'South Indian',
    'Main Course',
    'Fried Rice & Noodles',
    'Beverages',
    'Desserts',
  ];

  const dietaryTagsList: { tag: DietaryTag; label: string; icon: typeof Flame; colorClass: string }[] = [
    { tag: 'Spicy', label: 'Spicy', icon: Flame, colorClass: 'text-red-600' },
    { tag: "Chef's Choice", label: "Chef's Choice", icon: Sparkles, colorClass: 'text-amber-600' },
    { tag: 'Gluten-Free', label: 'Gluten-Free', icon: Leaf, colorClass: 'text-emerald-600' },
  ];

  // Filter items based on category, search query, veg filter, and dietary tag
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (vegOnlyFilter && !item.isVeg) {
        return false;
      }
      if (selectedDietaryTag !== 'All') {
        if (!item.dietaryTags || !item.dietaryTags.includes(selectedDietaryTag)) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const nameMatch = item.name.toLowerCase().includes(query);
        const descMatch = item.description.toLowerCase().includes(query);
        const catMatch = item.category.toLowerCase().includes(query);
        const tagMatch = item.dietaryTags?.some((t) => t.toLowerCase().includes(query));
        if (!nameMatch && !descMatch && !catMatch && !tagMatch) {
          return false;
        }
      }
      return true;
    });
  }, [items, selectedCategory, vegOnlyFilter, selectedDietaryTag, searchQuery]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex justify-center items-start p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bg-white w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden my-4 border border-neutral-200 flex flex-col max-h-[92vh]"
        >
          {/* Header */}
          <div className="bg-[#245C3B] text-white px-5 py-4 sm:px-8 sm:py-5 flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-200">
                <Sparkles className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-serif-heading font-bold text-white leading-tight">
                  ALEEF Food Menu
                </h2>
                <p className="text-xs text-emerald-100 hidden sm:block">
                  Dum Biryanis, Arabian Tandoori Grills, Chinese & Starters
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {onOpenCart && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="px-3 sm:px-4 py-2 rounded-xl bg-white text-[#245C3B] hover:bg-emerald-50 text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden sm:inline">View Cart</span>
                  {cartCount > 0 && (
                    <span className="bg-[#C83B3B] text-white text-[11px] px-1.5 py-0.2 rounded-full font-mono">
                      {cartCount}
                    </span>
                  )}
                </button>
              )}

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close food menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Filter Bar Controls (Sticky within modal) */}
          <div className="p-4 sm:p-6 border-b border-neutral-100 bg-neutral-50/80 shrink-0 space-y-3">
            {/* Search & Veg Toggle */}
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-between">
              {/* Search Bar */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search biryani, grill, starters..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm rounded-xl border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#3D8153] focus:border-transparent transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Veg Only Switch & Dietary Filters */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setVegOnlyFilter(!vegOnlyFilter)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    vegOnlyFilter
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-xs'
                      : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 border rounded-xs flex items-center justify-center ${
                      vegOnlyFilter ? 'border-emerald-600' : 'border-neutral-400'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        vegOnlyFilter ? 'bg-emerald-600' : 'bg-transparent'
                      }`}
                    />
                  </span>
                  <span>Pure Veg Only</span>
                </button>

                {/* Dietary Filter Tags */}
                <div className="flex items-center gap-1.5">
                  {dietaryTagsList.map(({ tag, label, icon: Icon, colorClass }) => {
                    const isSelected = selectedDietaryTag === tag;
                    return (
                      <button
                        key={tag}
                        onClick={() => setSelectedDietaryTag(isSelected ? 'All' : tag)}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-all ${
                          isSelected
                            ? 'bg-neutral-900 border-neutral-900 text-white shadow-xs'
                            : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        <Icon className={`w-3 h-3 ${isSelected ? 'text-white' : colorClass}`} />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Category Scrollable Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-[#245C3B] text-white shadow-sm'
                      : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Dishes Grid Content (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-base font-bold text-neutral-700 mb-1">No matching dishes found</p>
                <p className="text-xs text-neutral-400 mb-4">
                  Try clearing your search query or removing dietary filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    setVegOnlyFilter(false);
                    setSelectedDietaryTag('All');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#245C3B] text-white text-xs font-semibold hover:bg-[#1a442b]"
                >
                  Show All Items
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredItems.map((item) => {
                  const inCartQty = cartItemIds[item.id] || 0;
                  const isSoldOut = item.isSoldOut;

                  return (
                    <div
                      key={item.id}
                      className={`group bg-white rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                        isSoldOut
                          ? 'border-neutral-200 bg-neutral-50/70'
                          : 'border-neutral-200 hover:border-[#3D8153]/50 hover:shadow-lg'
                      }`}
                    >
                      {/* Image Header with Sold Out Styling */}
                      <div className="relative h-44 w-full overflow-hidden bg-neutral-100">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className={`w-full h-full object-cover transition-all duration-300 ${
                            isSoldOut
                              ? 'grayscale contrast-75 opacity-70'
                              : 'group-hover:scale-105'
                          }`}
                          referrerPolicy="no-referrer"
                        />

                        {/* Sold Out Grey/Red Overlay */}
                        {isSoldOut && (
                          <div className="absolute inset-0 bg-neutral-900/50 backdrop-blur-xs flex items-center justify-center p-3">
                            <div className="bg-[#C83B3B] text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                              <Ban className="w-3.5 h-3.5" />
                              <span>Sold Out</span>
                            </div>
                          </div>
                        )}

                        {/* Top Kicker Pills */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 bg-white/95 backdrop-blur-xs border rounded-xs shadow-xs ${
                              item.isVeg ? 'border-emerald-600' : 'border-red-600'
                            }`}
                            title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                              }`}
                            />
                          </span>

                          <div className="flex items-center gap-1">
                            {item.isBestseller && !isSoldOut && (
                              <span className="bg-[#245C3B] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                                Bestseller
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Dietary Tags on Image */}
                        {item.dietaryTags && item.dietaryTags.length > 0 && !isSoldOut && (
                          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
                            {item.dietaryTags.map((tag) => (
                              <span
                                key={tag}
                                className="bg-white/90 backdrop-blur-xs text-neutral-800 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1"
                              >
                                {tag === 'Spicy' && <Flame className="w-2.5 h-2.5 text-red-600" />}
                                {tag === "Chef's Choice" && <Sparkles className="w-2.5 h-2.5 text-amber-600" />}
                                {tag === 'Gluten-Free' && <Leaf className="w-2.5 h-2.5 text-emerald-600" />}
                                <span>{tag}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Content & Action */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-2 mb-1">
                            <span className="text-[10px] uppercase font-bold text-[#3D8153] tracking-wider">
                              {item.category}
                            </span>
                            <span
                              className={`text-base font-extrabold font-mono tabular-nums ${
                                isSoldOut ? 'text-neutral-400' : 'text-[#245C3B]'
                              }`}
                            >
                              ₹{item.price}
                            </span>
                          </div>

                          <h3
                            className={`font-serif-heading font-bold text-sm mb-1.5 ${
                              isSoldOut ? 'text-neutral-500' : 'text-[#242424]'
                            }`}
                          >
                            {item.name}
                          </h3>

                          <p className="text-xs text-[#777777] line-clamp-2 leading-relaxed mb-4">
                            {item.description}
                          </p>
                        </div>

                        {/* Action Button */}
                        <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                          {isSoldOut ? (
                            <div className="w-full py-2 rounded-xl bg-neutral-200 text-neutral-500 text-xs font-bold text-center flex items-center justify-center gap-1.5 cursor-not-allowed">
                              <Ban className="w-3.5 h-3.5" />
                              <span>Currently Unavailable</span>
                            </div>
                          ) : (
                            <button
                              onClick={() => onAddToCart(item)}
                              className="w-full py-2 px-3 rounded-xl bg-[#245C3B] hover:bg-[#1a442b] active:scale-98 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2"
                            >
                              {inCartQty > 0 ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added ({inCartQty}) · Add More</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Add to Cart</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-5 py-3 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs text-neutral-500 shrink-0">
            <span>Showing {filteredItems.length} delicious dishes</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-neutral-300 text-neutral-700 hover:bg-neutral-200 font-semibold transition-colors"
            >
              Done Browsing
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
