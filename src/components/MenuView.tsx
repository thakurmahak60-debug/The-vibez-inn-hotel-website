import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Flame, Sparkles, Coffee, ChefHat, Heart, Compass } from "lucide-react";
import { MENU_DATA, MenuCategory, MenuSubcategory } from "../data/menuData";

export default function MenuView() {
  const [activeCategory, setActiveCategory] = useState<"all" | "veg" | "non-veg" | "beverages">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPopularOnly, setShowPopularOnly] = useState(false);
  const [activeSubcategory, setActiveSubcategory] = useState<string>("all");

  // Filter categories and items based on search/filters
  const filteredMenu = useMemo(() => {
    return MENU_DATA.map((cat) => {
      // Filter subcategories
      const filteredSubcats = cat.subcategories.map((subcat) => {
        const filteredItems = subcat.items.filter((item) => {
          // Search query matching
          const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());
          
          // Popular filter matching
          const matchesPopular = !showPopularOnly || item.isPopular;

          return matchesSearch && matchesPopular;
        });

        return {
          ...subcat,
          items: filteredItems
        };
      }).filter((subcat) => subcat.items.length > 0);

      return {
        ...cat,
        subcategories: filteredSubcats
      };
    }).filter((cat) => {
      // Category filter matching
      if (activeCategory === "all") return cat.subcategories.length > 0;
      if (activeCategory === "veg" || activeCategory === "non-veg") {
        return cat.id === activeCategory && cat.subcategories.length > 0;
      }
      if (activeCategory === "beverages") {
        return cat.id === "beverages" && cat.subcategories.length > 0;
      }
      return false;
    });
  }, [activeCategory, searchQuery, showPopularOnly]);

  // Extract all available subcategory names based on currently chosen major category for sticky bar
  const subcategoriesList = useMemo(() => {
    const list: string[] = ["all"];
    filteredMenu.forEach((cat) => {
      cat.subcategories.forEach((sub) => {
        if (!list.includes(sub.name)) {
          list.push(sub.name);
        }
      });
    });
    return list;
  }, [filteredMenu]);

  // Auto-reset active subcategory if it disappears from the filtered lists
  useEffect(() => {
    if (!subcategoriesList.includes(activeSubcategory)) {
      setActiveSubcategory("all");
    }
  }, [subcategoriesList, activeSubcategory]);

  const handleSubcategoryClick = (subName: string) => {
    setActiveSubcategory(subName);
    const element = document.getElementById(`subcat-${subName}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#121212] text-[#FAF8F4] pt-24 pb-20 selection:bg-[#C8A96A] selection:text-[#1C1C1C]">
      {/* Dynamic Header banner */}
      <section className="relative py-24 text-center bg-black overflow-hidden border-b border-[#C8A96A]/10">
        {/* Banner Section Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600"
            alt="Kaidikhana fine dining interior"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/40 to-black/60 z-10" />
        </div>
        <div className="relative z-20 max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C8A96A] uppercase block">
            Kaidikhana Culinary Experience
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight">
            Our Fine Dining Menu
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto leading-relaxed">
            Every dish is freshly prepared on order using premium ingredients. We preserve authentic heritage flavors with meticulous hygiene standards in Jabalpur.
          </p>
        </div>
      </section>

      {/* Filter and Sticky Navigation Bar container */}
      <section className="sticky top-[73px] z-30 bg-[#1C1C1C]/90 backdrop-blur-md border-b border-[#FAF8F4]/10 py-4 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          
          {/* Main Selectors + Search */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#121212] border border-white/5 rounded-xl w-full lg:w-auto">
              <button
                onClick={() => { setActiveCategory("all"); setActiveSubcategory("all"); }}
                id="menu-cat-all"
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === "all" ? "bg-[#C8A96A] text-[#121212]" : "text-gray-400 hover:text-white"
                }`}
              >
                All Dishes
              </button>
              <button
                onClick={() => { setActiveCategory("veg"); setActiveSubcategory("all"); }}
                id="menu-cat-veg"
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  activeCategory === "veg" ? "bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30" : "text-gray-400 hover:text-white"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                <span>Veg Menu</span>
              </button>
              <button
                onClick={() => { setActiveCategory("non-veg"); setActiveSubcategory("all"); }}
                id="menu-cat-nonveg"
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  activeCategory === "non-veg" ? "bg-[#ef4444]/15 text-[#ef4444] border border-[#ef4444]/30" : "text-gray-400 hover:text-white"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                <span>Non-Veg</span>
              </button>
              <button
                onClick={() => { setActiveCategory("beverages"); setActiveSubcategory("all"); }}
                id="menu-cat-beverages"
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  activeCategory === "beverages" ? "bg-[#C8A96A] text-[#121212]" : "text-gray-400 hover:text-white"
                }`}
              >
                <Coffee className="h-3 w-3" />
                <span>Beverages</span>
              </button>
            </div>

            {/* Middle Search Bar */}
            <div className="relative w-full lg:w-72">
              <input
                type="text"
                placeholder="Search delicacies (e.g. Paneer, Biryani)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121212] border border-white/10 rounded-xl px-4 py-2.5 pl-10 text-xs text-[#FAF8F4] placeholder-gray-500 focus:outline-none focus:border-[#C8A96A] transition-all"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            </div>

            {/* Popular recommendation Toggle filter */}
            <label className="flex items-center gap-2 text-xs font-medium text-gray-400 cursor-pointer hover:text-white transition-colors self-start lg:self-auto select-none">
              <input
                type="checkbox"
                checked={showPopularOnly}
                onChange={(e) => setShowPopularOnly(e.target.checked)}
                className="rounded border-white/10 text-[#C8A96A] bg-[#121212] focus:ring-0 cursor-pointer h-4 w-4"
              />
              <Flame className={`h-4 w-4 ${showPopularOnly ? "text-orange-500 animate-pulse" : "text-gray-500"}`} />
              <span>Chef's Recommendations</span>
            </label>
          </div>

          {/* Sticky Subcategories Horizontal bar (e.g., Paneer, Dal, Breads...) */}
          {subcategoriesList.length > 2 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 border-t border-white/5 scroll-smooth">
              <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 shrink-0 select-none">Jump to:</span>
              {subcategoriesList.map((subName) => (
                <button
                  key={subName}
                  onClick={() => handleSubcategoryClick(subName)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-wider uppercase shrink-0 transition-all cursor-pointer ${
                    activeSubcategory === subName
                      ? "bg-white text-black font-bold"
                      : "bg-[#121212] text-gray-400 hover:text-white hover:bg-white/5 border border-white/5"
                  }`}
                >
                  {subName === "all" ? "All Sections" : subName}
                </button>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Menu Listing Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <AnimatePresence mode="wait">
          {filteredMenu.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-20 text-center space-y-4 max-w-sm mx-auto"
            >
              <ChefHat className="h-12 w-12 text-gray-600 mx-auto stroke-[1.5]" />
              <h3 className="text-xl font-serif text-white font-medium">No Delicacies Found</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                We couldn't find any menu items matching your selection or search query. Try broadening your keywords.
              </p>
              <button
                onClick={() => { setSearchQuery(""); setShowPopularOnly(false); setActiveCategory("all"); }}
                className="px-5 py-2.5 bg-[#C8A96A]/10 hover:bg-[#C8A96A]/20 text-[#C8A96A] font-semibold text-xs uppercase tracking-wider rounded-lg transition-all border border-[#C8A96A]/20"
              >
                Reset Menu Filters
              </button>
            </motion.div>
          ) : (
            <div className="space-y-16">
              {filteredMenu.map((cat) => (
                <div key={cat.id} className="space-y-12 text-left">
                  {/* Category Title Header */}
                  <div className="flex items-center gap-4">
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#C8A96A] tracking-wider capitalize flex items-center gap-2">
                      {cat.id === "veg" && <span className="h-3 w-3 rounded-full bg-[#22c55e] inline-block mr-2" />}
                      {cat.id === "non-veg" && <span className="h-3 w-3 rounded-full bg-[#ef4444] inline-block mr-2" />}
                      {cat.id === "beverages" && <Coffee className="h-5 w-5 mr-1" />}
                      <span>{cat.name} Collection</span>
                    </h2>
                    <div className="h-[1px] bg-gradient-to-r from-[#C8A96A]/20 to-transparent flex-1" />
                  </div>

                  {/* Category Banner with Section Photo */}
                  <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-[#C8A96A]/20 shadow-xl mb-8 group">
                    <img
                      src={
                        cat.id === "veg"
                          ? "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200"
                          : cat.id === "non-veg"
                          ? "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=1200"
                          : "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=1200"
                      }
                      alt={`${cat.name} banner`}
                      className="w-full h-full object-cover opacity-40 group-hover:scale-102 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 sm:left-8 text-left space-y-2">
                      <span className="text-[10px] font-mono tracking-widest text-[#C8A96A] uppercase font-bold block">
                        {cat.id === "veg" ? "100% Pure Vegetarian" : cat.id === "non-veg" ? "Sizzling Clay-Oven Grills" : "Crafted Elixirs"}
                      </span>
                      <h3 className="text-xl sm:text-3xl font-serif text-white font-semibold">
                        The {cat.name} Section
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-300 font-light max-w-xl leading-relaxed">
                        {cat.id === "veg"
                          ? "Experience our pure vegetarian segment in Jabalpur. Featuring tandoor-baked paneer tikka, slow-simmered rich dals, fresh garden-green starters, and golden buttery Indian breads."
                          : cat.id === "non-veg"
                          ? "Savor premium, fresh Mughlai delicacies. Handcrafted chicken tikkas, aromatic tandoori platters, rich simmered chicken curries, egg collections, and authentic slow-cooked biryanis."
                          : "Indulge in refreshing handcrafted creations. Zesty tandoori-complementing mocktails, rich double-shot cold coffees, local herbal teas, fresh seasonal juices, and decadent milkshakes."}
                      </p>
                    </div>
                  </div>

                  {/* Loop Subcategories */}
                  {cat.subcategories.map((subcategory) => {
                    // Skip if active subcategory filter doesn't match
                    if (activeSubcategory !== "all" && activeSubcategory !== subcategory.name) return null;

                    return (
                      <div
                        key={subcategory.name}
                        id={`subcat-${subcategory.name}`}
                        className="space-y-6 pt-2 scroll-mt-[180px]"
                      >
                        {/* Subcategory Label */}
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400">
                            {subcategory.name}
                          </h3>
                          <span className="text-[10px] font-mono text-gray-600">{subcategory.items.length} Options</span>
                        </div>

                        {/* Grid of items */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {subcategory.items.map((item, idx) => (
                            <motion.div
                              key={item.name}
                              initial={{ opacity: 0, y: 15 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: "-50px" }}
                              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#1C1C1C]/40 hover:bg-[#1C1C1C]/80 border border-white/[0.03] hover:border-[#C8A96A]/20 transition-luxury shadow-xl"
                            >
                              <div className="space-y-2">
                                <div className="flex items-start justify-between gap-4">
                                  <h4 className="text-base font-serif font-medium text-white group-hover:text-[#C8A96A] transition-colors leading-tight">
                                    {item.name}
                                  </h4>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {item.isPopular && (
                                      <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[8px] font-bold uppercase tracking-wider">
                                        <Flame className="h-2 w-2 fill-current" />
                                        <span>Chef Pick</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed font-light">
                                  {item.description}
                                </p>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-4 mt-2 border-t border-white/[0.04] text-[10px] font-mono text-gray-600">
                                <span className="flex items-center gap-1 text-[#C8A96A]/60">
                                  <Sparkles className="h-3 w-3" />
                                  <span>Fresh Prepared</span>
                                </span>
                                <span className="uppercase text-[9px] tracking-widest text-[#FAF8F4]/30">Hotel The Vibez Inn</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Sticky reservation helper floating bar */}
      <section className="mt-24 border-t border-white/5 py-12 text-center bg-[#1C1C1C]/30">
        <div className="max-w-xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl font-serif text-white">Join Us For Dinner Tonight</h3>
          <p className="text-xs text-gray-400 font-light max-w-sm mx-auto leading-relaxed">
            Avoid wait times! Reserve your private table or family cabin. Our reservations team is available at +91 70892 41199.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="tel:+917089241199"
              className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-semibold uppercase tracking-wider transition-all"
            >
              Call Dining Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
