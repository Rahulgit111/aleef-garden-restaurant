import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory, DietaryTag } from '../types';
import { Search, Plus, Check, Ban, Sparkles, Flame, Leaf, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface MenuSectionProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  cartItemIds: Record<string, number>;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  items,
  onAddToCart,
  cartItemIds,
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
      // Category match
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // Veg only toggle
      if (vegOnlyFilter && !item.isVeg) {
        return false;
      }
      // Dietary tag match
      if (selectedDietaryTag !== 'All') {
        if (!item.dietaryTags || !item.dietaryTags.includes(selectedDietaryTag)) {
          return false;
        }
      }
      // Search match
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

  return (
    <section id="menu" className="py-20 bg-white border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2E8] text-[#245C3B] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Culinary Delights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-[#242424] mb-3">
            Our Delicious Food Menu
          </h2>
          <p className="text-sm sm:text-base text-[#777777]">
            From slow-cooked dum biryanis and authentic charcoal Arabian grills to Indo-Chinese and tandoori classics.
          </p>
        </motion.div>

        {/* Search Bar & Veg-Only Toggle Controls */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#fbfdfa] p-4 rounded-2xl border border-neutral-200"
        >
          {/* Search Input */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search dishes, biryani, starters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#3D8153] focus:border-transparent bg-white"
              aria-label="Search food menu"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Veg Only Toggle Button */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-semibold text-neutral-700 select-none">
              <input
                type="checkbox"
                checked={vegOnlyFilter}
                onChange={(e) => setVegOnlyFilter(e.target.checked)}
                className="sr-only"
              />
              <span
                className={`w-9 h-5 rounded-full transition-colors relative flex items-center p-0.5 ${
                  vegOnlyFilter ? 'bg-emerald-600' : 'bg-neutral-300'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                    vegOnlyFilter ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 border-2 border-emerald-600 rounded-xs flex items-center justify-center p-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                </span>
                Pure Veg Dishes Only
              </span>
            </label>
          </div>
        </motion.div>

        {/* Category Scrollable Navigation Pills / Segmented Controls */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 shrink-0 ${
                selectedCategory === category
                  ? 'bg-[#245C3B] text-white shadow-md shadow-emerald-900/20'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Dietary Preference Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center gap-2 mb-8 bg-[#f8faf7] p-3 rounded-xl border border-neutral-200/80"
        >
          <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mr-1">
            Dietary Filters:
          </span>

          <button
            onClick={() => setSelectedDietaryTag('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              selectedDietaryTag === 'All'
                ? 'bg-neutral-800 text-white shadow-xs'
                : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <span>All Preferences</span>
          </button>

          {dietaryTagsList.map(({ tag, label, icon: Icon, colorClass }) => {
            const isSelected = selectedDietaryTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedDietaryTag(isSelected ? 'All' : tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 border ${
                  isSelected
                    ? tag === 'Spicy'
                      ? 'bg-red-600 text-white border-red-600 shadow-sm'
                      : tag === "Chef's Choice"
                      ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                      : 'bg-[#245C3B] text-white border-[#245C3B] shadow-sm'
                    : tag === 'Spicy'
                    ? 'bg-red-50/70 text-red-700 border-red-200/80 hover:bg-red-100'
                    : tag === "Chef's Choice"
                    ? 'bg-amber-50/70 text-amber-800 border-amber-200/80 hover:bg-amber-100'
                    : 'bg-emerald-50/70 text-emerald-800 border-emerald-200/80 hover:bg-emerald-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : colorClass}`} />
                <span>{label}</span>
              </button>
            );
          })}

          {selectedDietaryTag !== 'All' && (
            <button
              onClick={() => setSelectedDietaryTag('All')}
              className="text-xs text-neutral-500 hover:text-neutral-800 underline ml-2 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              <span>Clear Filter</span>
            </button>
          )}
        </motion.div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-neutral-50 rounded-2xl border border-dashed border-neutral-200">
            <p className="text-base font-semibold text-neutral-700">No dishes found matching your criteria</p>
            <p className="text-xs text-neutral-500 mt-1">Try clearing your search query or selecting a different category or dietary filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setVegOnlyFilter(false);
                setSelectedDietaryTag('All');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#245C3B] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const inCartCount = cartItemIds[item.id] || 0;

              return (
                <div
                  key={item.id}
                  className={`group relative bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                    item.isSoldOut
                      ? 'border-neutral-200 bg-neutral-50/70 shadow-none'
                      : 'border-neutral-200/80 hover:border-[#3D8153]/40 hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {/* Top Image Container */}
                  <div className="relative h-48 w-full overflow-hidden bg-neutral-100">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        item.isSoldOut
                          ? 'grayscale contrast-75 opacity-60'
                          : 'group-hover:scale-105'
                      }`}
                      referrerPolicy="no-referrer"
                    />

                    {/* Category Label */}
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[#245C3B] text-[10px] font-bold px-2 py-0.5 rounded shadow-xs uppercase tracking-wider">
                      {item.category}
                    </span>

                    {/* Bestseller badge if applicable */}
                    {item.isBestseller && !item.isSoldOut && (
                      <span className="absolute top-3 right-3 bg-[#C83B3B] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs tracking-wider uppercase">
                        Bestseller
                      </span>
                    )}

                    {/* CRITICAL SOLD OUT VISUAL OVERLAY */}
                    {item.isSoldOut && (
                      <div className="absolute inset-0 bg-neutral-900/50 backdrop-blur-xs flex items-center justify-center p-2">
                        <div className="bg-[#C83B3B] text-white text-xs font-black tracking-widest px-3 py-1.5 rounded-lg shadow-lg uppercase flex items-center gap-1.5">
                          <Ban className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>SOLD OUT</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Veg / Non-Veg Indicator */}
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`inline-flex items-center justify-center w-4 h-4 border-2 rounded-xs shrink-0 ${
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
                        <span className="text-[11px] font-medium text-neutral-500">
                          {item.isVeg ? 'Pure Veg' : 'Non-Veg'}
                        </span>
                      </div>

                      {/* Item Name */}
                      <h3
                        className={`text-base font-bold mb-1.5 line-clamp-1 ${
                          item.isSoldOut ? 'text-neutral-500' : 'text-[#242424]'
                        }`}
                        title={item.name}
                      >
                        {item.name}
                      </h3>

                      {/* Visual Filter Badges: Spicy, Chef's Choice, Gluten-Free */}
                      {item.dietaryTags && item.dietaryTags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                          {item.dietaryTags.map((tag) => {
                            if (tag === 'Spicy') {
                              return (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedDietaryTag(selectedDietaryTag === 'Spicy' ? 'All' : 'Spicy');
                                  }}
                                  title="Filter: Spicy"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-50 text-red-700 border border-red-200/80 hover:bg-red-100 transition-colors cursor-pointer"
                                >
                                  <Flame className="w-3 h-3 text-red-600 shrink-0" />
                                  <span>Spicy</span>
                                </button>
                              );
                            }
                            if (tag === "Chef's Choice") {
                              return (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedDietaryTag(selectedDietaryTag === "Chef's Choice" ? 'All' : "Chef's Choice");
                                  }}
                                  title="Filter: Chef's Choice"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80 hover:bg-amber-100 transition-colors cursor-pointer"
                                >
                                  <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
                                  <span>Chef's Choice</span>
                                </button>
                              );
                            }
                            if (tag === 'Gluten-Free') {
                              return (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedDietaryTag(selectedDietaryTag === 'Gluten-Free' ? 'All' : 'Gluten-Free');
                                  }}
                                  title="Filter: Gluten-Free"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200/80 hover:bg-emerald-100 transition-colors cursor-pointer"
                                >
                                  <Leaf className="w-3 h-3 text-emerald-600 shrink-0" />
                                  <span>Gluten-Free</span>
                                </button>
                              );
                            }
                            return null;
                          })}
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-xs text-[#777777] line-clamp-2 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>

                    {/* Price & Add to Cart Controls */}
                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-neutral-400 block font-medium">Price</span>
                        <span className="text-lg font-extrabold text-[#245C3B] font-mono tabular-nums">
                          ₹{item.price}
                        </span>
                      </div>

                      {/* SOLD OUT vs AVAILABLE BUTTON */}
                      {item.isSoldOut ? (
                        <button
                          disabled
                          className="px-3 py-2 rounded-xl bg-neutral-200 text-neutral-400 text-xs font-semibold cursor-not-allowed flex items-center gap-1.5"
                          title="This item is currently sold out"
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>Currently Unavailable</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => onAddToCart(item)}
                          className="px-3.5 py-2 rounded-xl bg-[#245C3B] hover:bg-[#1c482e] text-white text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 shadow-sm active:scale-95"
                          aria-label={`Add ${item.name} to cart`}
                        >
                          {inCartCount > 0 ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-300" />
                              <span>Added ({inCartCount})</span>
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
    </section>
  );
};
