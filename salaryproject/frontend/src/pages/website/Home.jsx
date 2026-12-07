import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
  FaTshirt,
} from "react-icons/fa";
import { PRODUCTS, COMPANY_DETAILS } from "../../data/productsData";
import ProductCard from "../../components/website/ProductCard";
import tshirtsImg from "../../assets/website/tshirts.jpg";
import hoodiesImg from "../../assets/website/hoodies.jpg";
import hayatiBanner from "../../assets/hayati-banner.jpeg";

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "T-Shirts", "Polos", "Hoodies & Sweatshirts", "Bottoms & Shorts", "Sportswear"];

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-16 pb-16">
      {/* OFFICIAL FACTORY BRAND BANNER (HERO / FIRST PANEL) */}
      <section className="relative overflow-hidden pt-6 sm:pt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-red-600/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-rose-700/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#38050f] via-[#2a040a] to-[#1a0104] border-2 border-rose-700/60 shadow-2xl shadow-black/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Banner Media Showcase */}
            <div className="lg:col-span-5 relative p-4 sm:p-6 lg:p-8 flex items-center justify-center">
              <div className="relative group w-full overflow-hidden rounded-2xl border border-rose-600/40 shadow-2xl bg-[#200205]">
                <img
                  src={hayatiBanner}
                  alt="Hayati Garments Official Brand & Factory Banner"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500 max-h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    Hayati Garments Tirupur
                  </span>
                  <span className="text-rose-300">Direct Manufacturer</span>
                </div>
              </div>
            </div>

            {/* Banner Copy & Quick Direct Actions */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#460813] border border-rose-600/60 text-rose-200 text-xs font-bold uppercase tracking-wider shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></span>
                  <span>Direct Factory &bull; Tirupur Textile Hub</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
                  Premium Knitted Garments & Bulk Apparel Manufacturing
                </h1>
                <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed">
                  Welcome to <strong>HAYATI GARMENTS</strong> (Fashion Impex), Tirupur. From raw yarn procurement and high-grade fabric development to precision cut-and-sew, custom DTF & puff printing, computerized embroidery, and export finishing.
                </p>
              </div>

              {/* 3 Quick Highlight Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#200205]/90 border border-rose-900/80">
                  <div className="font-bold text-white text-xs">Direct Factory</div>
                  <div className="text-[11px] text-rose-300/70">No middleman markups</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#200205]/90 border border-rose-900/80">
                  <div className="font-bold text-white text-xs">Flexible Quantities</div>
                  <div className="text-[11px] text-rose-300/70">Trial batches to mass runs</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#200205]/90 border border-rose-900/80">
                  <div className="font-bold text-white text-xs">Custom Branding</div>
                  <div className="text-[11px] text-rose-300/70">Tags, neck labels & polybags</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Hayati Garments, I saw your official banner and would like to get a direct factory quote."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-950/40 hover:-translate-y-0.5 transition-all"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Direct WhatsApp Inquiry</span>
                </a>

                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#4a0814] hover:bg-[#5a0b19] border border-rose-600/70 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <FaTshirt className="text-sm" />
                  <span>Explore Garment Catalog</span>
                  <FaArrowRight className="text-xs" />
                </Link>
              </div>

              {/* Quick stats below hero banner */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-rose-900/60">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">50,000+</div>
                  <div className="text-[11px] text-rose-300/70 font-medium">Monthly Output</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-rose-400">{PRODUCTS.length} Core</div>
                  <div className="text-[11px] text-rose-300/70 font-medium">Product Styles</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">100%</div>
                  <div className="text-[11px] text-rose-300/70 font-medium">In-House Quality</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400">Tirupur</div>
                  <div className="text-[11px] text-rose-300/70 font-medium">Textile Capital</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 uppercase tracking-widest">
              <span>Factory Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-white mt-1">
              Garments We Manufacture
            </h2>
            <p className="text-sm text-rose-200/85 mt-2 max-w-xl">
              From lightweight 160-200 GSM bio-wash cotton tees and 220-240 GSM polos to 240-300 GSM fleece hoodies & track pants, choose your styles and place orders directly.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-bold text-rose-300 hover:text-white transition-colors"
          >
            <span>View All {PRODUCTS.length} Products</span>
            <FaArrowRight />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-red-700 to-rose-700 text-white border-rose-400 shadow-md shadow-red-950/50"
                  : "bg-[#34050d] text-rose-200 border-rose-900/80 hover:bg-[#430712] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* END-TO-END MANUFACTURING PROCESS SECTION */}
      <section className="bg-[#280308] border-y border-rose-900/60 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-rose-400 tracking-widest uppercase">
              Production Workflow
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-white">
              From Yarn Sourcing to Export Dispatch
            </h2>
            <p className="text-sm text-rose-200/80">
              We eliminate middlemen markups. We purchase raw fabric and execute cutting, printing, sewing, and quality testing inside our Karuvampalayam factory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-3 relative group hover:border-rose-500/70 hover:shadow-xl hover:shadow-black/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#200205] border border-rose-800/70 text-rose-300 flex items-center justify-center font-black text-base shadow-xs">
                01
              </div>
              <h3 className="font-bold text-white text-base">Fabric Sourcing</h3>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                Direct procurement of combed cotton, bio-wash single jersey, pique matty, French terry, and fleece fabrics.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-3 relative group hover:border-rose-500/70 hover:shadow-xl hover:shadow-black/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#200205] border border-rose-800/70 text-rose-300 flex items-center justify-center font-black text-base shadow-xs">
                02
              </div>
              <h3 className="font-bold text-white text-base">Pattern & Cutting</h3>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                Precision pattern grading for modern streetwear drop-shoulder and classic fits with zero fabric distortion.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-3 relative group hover:border-rose-500/70 hover:shadow-xl hover:shadow-black/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#200205] border border-rose-800/70 text-rose-300 flex items-center justify-center font-black text-base shadow-xs">
                03
              </div>
              <h3 className="font-bold text-white text-base">High-Tech Stitching</h3>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                Industrial multi-needle, flatlock, overlock, and Kansai sewing lines operated by Tirupur's master tailors.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-3 relative group hover:border-rose-500/70 hover:shadow-xl hover:shadow-black/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#200205] border border-rose-800/70 text-rose-300 flex items-center justify-center font-black text-base shadow-xs">
                04
              </div>
              <h3 className="font-bold text-white text-base">Printing & Embroidery</h3>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                Screen printing, high-density puff print, DTF, sublimation, and multi-color computerized embroidery.
              </p>
            </div>

            {/* Step 5 */}
            <div className="p-6 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-3 relative group hover:border-rose-500/70 hover:shadow-xl hover:shadow-black/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#200205] border border-emerald-700/60 text-emerald-400 flex items-center justify-center font-black text-base shadow-xs">
                05
              </div>
              <h3 className="font-bold text-white text-base">QC & Dispatch</h3>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                100% individual piece check, thread trimming, steam ironing, barcode tagging, polybagging, and dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE HAYATI GARMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-rose-400 tracking-widest uppercase">
              The Tirupur Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-white leading-tight">
              Why Top Fashion Brands & Corporate Buyers Partner With Us
            </h2>
            <p className="text-sm text-rose-200/85 leading-relaxed">
              Located in Sengunthapuram, Karuvampalayam, Hayati Garments stands at the epicenter of India's textile capital. Our direct factory infrastructure gives you the fastest turnaround, flexible order quantities, and genuine factory prices.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#36050e] border border-rose-800/80 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <FaCheckCircle className="text-sm" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Flexible Order Sizes for Emerging & Established Brands</h4>
                  <p className="text-xs text-rose-300/70">
                    Start with small custom production batches or scale seamlessly up to 10,000+ units.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#36050e] border border-rose-800/80 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <FaCheckCircle className="text-sm" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Custom Fabric Development (160 to 400 GSM)</h4>
                  <p className="text-xs text-rose-300/70">
                    Single jersey, loopknit terry, heavy fleece, pique matty, ribs, and 4-way stretch spandex.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#36050e] border border-rose-800/80 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                  <FaCheckCircle className="text-sm" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Complete Private Labeling Solutions</h4>
                  <p className="text-xs text-rose-300/70">
                    Custom woven neck labels, satin wash care tags, hangtags, stickers, and custom polybags.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#34050d] hover:bg-[#430712] text-rose-100 hover:text-white font-bold text-xs border border-rose-900/80 hover:border-rose-500/70 transition-colors shadow-sm"
              >
                <span>Learn More About Our Services</span>
                <FaArrowRight />
              </Link>
            </div>
          </div>

          {/* Visual Showcase collage */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src={tshirtsImg}
                alt="T-shirt production"
                className="w-full h-48 sm:h-64 object-cover rounded-2xl border border-rose-900/80 shadow-lg"
              />
              <div className="p-5 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-1 shadow-sm">
                <span className="text-rose-400 font-black text-xl">100%</span>
                <h4 className="font-bold text-white text-sm">Combed Bio-Washed</h4>
                <p className="text-[11px] text-rose-300/70">Ultra-soft skin touch and zero pilling.</p>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="p-5 rounded-2xl bg-[#34050d] border border-rose-900/80 space-y-1 shadow-sm">
                <span className="text-emerald-400 font-black text-xl">Grade 4+</span>
                <h4 className="font-bold text-white text-sm">Color Fastness</h4>
                <p className="text-[11px] text-rose-300/70">Azo-free reactive dyeing that doesn't bleed.</p>
              </div>
              <img
                src={hoodiesImg}
                alt="Hoodies production"
                className="w-full h-48 sm:h-64 object-cover rounded-2xl border border-rose-900/80 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHATSAPP CTA CALLOUT - Red & Emerald Premium Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#2a060d] via-[#3a0812] to-[#1e0409] border border-red-800/80 p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-rose-200 text-xs font-semibold border border-red-500/30">
            <FaWhatsapp className="text-sm" /> Fast Quotation & Swatches
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-black text-white max-w-3xl mx-auto">
            Ready to Manufacture Your Brand's Next Apparel Collection?
          </h2>

          <p className="text-rose-100/90 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Message us directly on WhatsApp with your design mockups or choose from our {PRODUCTS.length} factory production patterns. Our factory team will send instant fabric swatches and cost estimates.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=Hello%20Hayati%20Garments,%20I%20want%20to%20place%20a%20manufacturing%20order.`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center gap-3 shadow-xl shadow-emerald-950/50 hover:scale-105 transition-all"
            >
              <FaWhatsapp className="text-2xl" />
              <span>Connect on WhatsApp: {COMPANY_DETAILS.phone}</span>
            </a>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-rose-300/30 transition-colors"
            >
              Visit Tirupur Factory
            </Link>
          </div>

          <div className="text-xs text-rose-200/80 pt-2">
            Address: {COMPANY_DETAILS.address}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
