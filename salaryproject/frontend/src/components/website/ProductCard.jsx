import React, { useState } from "react";
import {
  FaShoppingBag,
  FaWhatsapp,
  FaEye,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import { COMPANY_DETAILS } from "../../data/productsData";
import ProductModal from "./ProductModal";

const ProductCard = ({ product }) => {
  const { addToCart, setIsCartOpen } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, {
      size: product.sizes[1] || product.sizes[0],
      color: product.colors[0].name,
      gsm: product.defaultGsm,
      quantity: 10,
    });
    setIsCartOpen(true);
  };

  const handleQuickWhatsApp = (e) => {
    e.stopPropagation();
    const msg = `*PRODUCT INQUIRY - HAYATI GARMENTS*\n------------------------------------\n*Product:* ${product.name} (${product.category})\n*Fabric:* ${product.fabric}\n*Default GSM:* ${product.defaultGsm} GSM\n------------------------------------\nPlease send pricing, fabric swatches and delivery lead time.`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=${encoded}`, "_blank");
  };

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className="group relative bg-[#34050d] hover:bg-[#3e0711] rounded-2xl border border-rose-900/60 hover:border-rose-500/70 p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
      >
        <div>
          {/* Image Container */}
          <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#220206] border border-rose-950 group-hover:border-rose-800/80 transition-colors">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />

            {/* Badges */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start">
              {product.badge && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Quick Action Overlay */}
            <div className="absolute inset-0 bg-red-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="p-2.5 rounded-xl bg-white hover:bg-rose-100 text-red-950 text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                title="View & Customize"
              >
                <FaEye /> Customize
              </button>
              <button
                type="button"
                onClick={handleQuickWhatsApp}
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                title="WhatsApp Inquiry"
              >
                <FaWhatsapp className="text-sm" /> Inquire
              </button>
            </div>
          </div>

          {/* Garment Details */}
          <div className="mt-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
                {product.category}
              </span>
              <span className="text-[10px] text-rose-200 bg-[#480813] px-2 py-0.5 rounded border border-rose-800/60 font-semibold">
                {product.gsmOptions?.length > 1
                  ? `${product.gsmOptions[0]}-${product.gsmOptions[product.gsmOptions.length - 1]} GSM`
                  : `${product.defaultGsm} GSM`}
              </span>
            </div>

            <h3 className="font-bold text-base text-white group-hover:text-rose-200 transition-colors line-clamp-1">
              {product.name}
            </h3>

            <p className="text-xs text-rose-200/70 line-clamp-2 leading-relaxed">
              {product.subtitle} • {product.fabric}
            </p>

            {/* Available Colors preview */}
            <div className="pt-1 flex items-center gap-1.5">
              <span className="text-[10px] text-rose-300/60">Colors:</span>
              <div className="flex items-center gap-1">
                {product.colors.slice(0, 5).map((c, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-full border border-rose-800/80 shadow-xs inline-block"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
                {product.colors.length > 5 && (
                  <span className="text-[9px] text-rose-300/50">+{product.colors.length - 5}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Card Footer: Price & Add to Cart */}
        <div className="mt-4 pt-3 border-t border-rose-900/60 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-rose-300/60 block font-medium">Factory Est.</span>
            <span className="text-base font-black text-white">
              ₹{product.estimatedPrice}
              <span className="text-[11px] font-normal text-rose-300/70">/pc</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="px-3 py-1.5 rounded-lg bg-[#450711] hover:bg-gradient-to-r hover:from-red-600 hover:to-rose-600 text-rose-100 hover:text-white border border-rose-800/70 hover:border-rose-500 text-xs font-bold transition-all flex items-center gap-1 shadow-xs"
              title="Add to cart"
            >
              <FaShoppingBag className="text-xs" />
              <span>Add</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="p-1.5 rounded-lg bg-[#280308] text-rose-200 hover:text-white border border-rose-900/80 hover:border-rose-500/60 transition-colors"
              title="Customize Options"
            >
              <FaArrowRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <ProductModal product={product} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
};

export default ProductCard;
