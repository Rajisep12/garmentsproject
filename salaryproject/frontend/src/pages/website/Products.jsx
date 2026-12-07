import React, { useState, useMemo } from "react";
import {
  FaSearch,
  FaFilter,
  FaWhatsapp,
  FaShoppingBag,
  FaTshirt,
  FaLayerGroup,
  FaCheckCircle,
} from "react-icons/fa";
import { PRODUCTS, COMPANY_DETAILS } from "../../data/productsData";
import ProductCard from "../../components/website/ProductCard";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGsm, setSelectedGsm] = useState("All");

  const categories = [
    "All",
    "T-Shirts",
    "Polos",
    "Hoodies & Sweatshirts",
    "Bottoms & Shorts",
    "Sportswear",
  ];

  const gsmFilters = ["All", "160-200 GSM", "220-240 GSM", "240-300 GSM"];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesGsm = true;
      if (selectedGsm === "160-200 GSM") {
        matchesGsm = item.gsmOptions.some((g) => g >= 160 && g <= 200);
      } else if (selectedGsm === "220-240 GSM") {
        matchesGsm = item.gsmOptions.some((g) => g >= 200 && g <= 240);
      } else if (selectedGsm === "240-300 GSM") {
        matchesGsm = item.gsmOptions.some((g) => g >= 240 && g <= 300);
      }

      return matchesCategory && matchesSearch && matchesGsm;
    });
  }, [selectedCategory, searchQuery, selectedGsm]);

  return (
    <div className="space-y-12 py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36050e] border border-rose-700/60 text-rose-200 text-xs font-bold tracking-wider uppercase shadow-sm">
          <span>Factory Production Catalog</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-white">
          Our Garment Manufacturing Collection
        </h1>
        <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed">
          We manufacture {PRODUCTS.length} specialized garment styles from raw fabric in our Tirupur facility. Every product can be customized in your required GSM, pantone shades, private neck labels, and custom prints.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#34050d] border border-rose-900/80 shadow-2xl space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Box */}
          <div className="md:col-span-6 relative">
            <FaSearch className="absolute left-3.5 top-3.5 text-rose-400/60 text-sm" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search garments (e.g. oversize, hoodie, polo, track pant, GSM)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1c0205] border border-rose-900/80 text-xs sm:text-sm text-white placeholder-rose-300/40 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </div>

          {/* GSM Filter */}
          <div className="md:col-span-6 flex items-center gap-2 justify-start md:justify-end flex-wrap">
            <span className="text-xs text-rose-200 font-semibold flex items-center gap-1">
              <FaLayerGroup className="text-rose-400" /> Fabric GSM:
            </span>
            {gsmFilters.map((gsm) => (
              <button
                key={gsm}
                onClick={() => setSelectedGsm(gsm)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  selectedGsm === gsm
                    ? "bg-gradient-to-r from-red-700 to-rose-700 text-white border-rose-400 shadow-md"
                    : "bg-[#200205] text-rose-200 border-rose-900/80 hover:border-rose-500/70"
                }`}
              >
                {gsm}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-rose-900/60 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-red-700 to-rose-700 text-white border-rose-400 shadow-md shadow-red-950/50"
                  : "bg-[#200205] text-rose-200 border-rose-900/80 hover:bg-[#38060f] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#34050d] rounded-2xl border border-rose-900/80 p-8 space-y-4 shadow-xl">
          <FaTshirt className="text-4xl text-rose-400 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Garments Found</h3>
          <p className="text-xs text-rose-300/80 max-w-sm mx-auto">
            We couldn't find any products matching your search criteria. Try selecting another category or clearing your search.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
              setSelectedGsm("All");
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-xs shadow-md shadow-red-600/30"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Production & Customization Notes Guide */}
      <div className="p-8 rounded-2xl bg-[#34050d] border border-rose-900/80 shadow-2xl space-y-6">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white font-serif">
            Hayati Garments Bulk Manufacturing Policy
          </h3>
          <p className="text-xs text-rose-300/70">
            Transparent, factory-direct manufacturing terms for domestic apparel brands and exporters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="p-4 rounded-xl bg-[#200205] border border-rose-900/80 space-y-2">
            <span className="font-bold text-rose-300 block text-sm">Flexible Order Quantities</span>
            <p className="text-rose-200/80 leading-relaxed">
              Flexible order sizes starting from small trial batches per color/style, making it easy for direct-to-consumer (D2C) brands to test new drops.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#200205] border border-rose-900/80 space-y-2">
            <span className="font-bold text-rose-300 block text-sm">Sample Development</span>
            <p className="text-rose-200/80 leading-relaxed">
              We provide pre-production samples (PPS) with your custom measurements and branding before committing to bulk cutting.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#200205] border border-rose-900/80 space-y-2">
            <span className="font-bold text-rose-300 block text-sm">Fabric Customization</span>
            <p className="text-rose-200/80 leading-relaxed">
              Choose your exact GSM (160 to 400 GSM), knit type (single jersey, pique, terry, fleece), and custom pantone reactive dyeing.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#200205] border border-rose-900/80 space-y-2">
            <span className="font-bold text-rose-300 block text-sm">Nationwide Dispatch</span>
            <p className="text-rose-200/80 leading-relaxed">
              Fast logistics dispatch from Tirupur to Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, and international sea/air ports.
            </p>
          </div>
        </div>

        <div className="pt-2 text-center sm:text-left sm:flex sm:items-center sm:justify-between border-t border-rose-900/60 gap-4">
          <p className="text-xs text-rose-300/70">
            Need custom patterns or specific tech pack development?
          </p>
          <a
            href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=Hello%20Hayati%20Garments,%20I%20have%20a%20custom%20tech%20pack%20for%20manufacturing.`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors mt-2 sm:mt-0"
          >
            <FaWhatsapp className="text-sm text-emerald-400" />
            <span>Send Tech Pack on WhatsApp: {COMPANY_DETAILS.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Products;
