import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
  FaEnvelope,
  FaClock,
  FaIndustry,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { COMPANY_DETAILS, PRODUCTS } from "../../data/productsData";
import logoImg from "../../assets/hayati-logo.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#2a060d] via-[#1e0409] to-[#120205] text-rose-100/90 border-t border-red-950">
      {/* Top Banner / Trust Badges */}
      <div className="border-b border-red-900/50 bg-[#350911]/70 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 text-rose-300 flex items-center justify-center shrink-0">
              <FaIndustry className="text-lg" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Direct Factory Production</h4>
              <p className="text-xs text-rose-200/75 mt-0.5">
                We purchase yarn/fabric & manufacture 100% in-house in Tirupur.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 text-rose-300 flex items-center justify-center shrink-0">
              <FaCheckCircle className="text-lg" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Export Quality Standards</h4>
              <p className="text-xs text-rose-200/75 mt-0.5">
                100% Combed bio-washed cotton, precision stitching & color fastness.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 text-rose-300 flex items-center justify-center shrink-0">
              <FaShieldAlt className="text-lg" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Custom Branding & OEM</h4>
              <p className="text-xs text-rose-200/75 mt-0.5">
                Screen printing, DTF, puff print, embroidery, and private labeling.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center shrink-0">
              <FaWhatsapp className="text-lg" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Instant WhatsApp Orders</h4>
              <p className="text-xs text-rose-200/75 mt-0.5">
                Direct factory support & instant quotes at 9944356661.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white border border-rose-300/60 p-1.5 flex items-center justify-center shadow-md">
                <img src={logoImg} alt="Hayati Garments" className="w-full h-full object-contain filter drop-shadow" />
              </div>
              <div>
                <h3 className="font-serif font-black text-xl text-white tracking-wider">
                  HAYATI GARMENTS
                </h3>
                <p className="text-xs text-rose-300 font-bold tracking-widest uppercase">
                  Fashion Impex • Tirupur
                </p>
              </div>
            </div>

            <p className="text-sm text-rose-200/80 leading-relaxed">
              We are a premier knitwear and woven garment manufacturer based in the textile capital of Tirupur. 
              From fabric sourcing, dyeing, cutting, stitching to custom printing and export packing, we deliver high-performance apparel for leading brands, corporate merchandising, and retail distributors worldwide.
            </p>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=Hello%20Hayati%20Garments,%20I%20would%20like%20to%20place%20an%20order.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-950/40"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp (+91 99443 56661)</span>
              </a>

              <a
                href="https://www.instagram.com/hayati_garments/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:opacity-90 text-white font-semibold text-xs transition-all shadow-lg shadow-red-950/40"
                title="Follow @hayati_garments on Instagram"
              >
                <FaInstagram className="text-base" />
                <span>@hayati_garments</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase border-l-2 border-red-500 pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-rose-200/80">
              <li>
                <Link to="/website" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FaArrowRight className="text-[10px] text-red-400" /> Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FaArrowRight className="text-[10px] text-red-400" /> Products Catalog
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FaArrowRight className="text-[10px] text-red-400" /> Manufacturing Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FaArrowRight className="text-[10px] text-red-400" /> About Hayati Garments
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FaArrowRight className="text-[10px] text-red-400" /> Contact & Factory Visit
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FaArrowRight className="text-[10px] text-red-400" /> Admin / Staff Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Garments Produced */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase border-l-2 border-red-500 pl-2">
              Our Products
            </h4>
            <ul className="space-y-1.5 text-xs text-rose-200/75">
              <li>• Round Neck Half Sleeve</li>
              <li>• Round Neck Full Sleeve</li>
              <li>• Polo T-Shirt Half Sleeve</li>
              <li>• Polo T-Shirt Full Sleeve</li>
              <li>• Crewneck Sweatshirt</li>
              <li>• Oversize Drop Shoulder</li>
              <li>• Hoodie with Zipper</li>
              <li>• Hoodie without Zipper</li>
              <li>• Active Track Pant / Joggers</li>
              <li>• Kids Comfort Pants</li>
              <li>• Combed Cotton Trunks</li>
              <li>• French Terry Shorts</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase border-l-2 border-red-500 pl-2">
              Factory Location
            </h4>
            <div className="space-y-3 text-xs text-rose-200/80">
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-red-400 text-sm mt-0.5 shrink-0" />
                <span className="leading-relaxed text-rose-100">
                  {COMPANY_DETAILS.address}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-emerald-400 text-xs shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phone}`} className="hover:text-white transition-colors">
                  {COMPANY_DETAILS.formattedPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <FaWhatsapp className="text-emerald-400 text-sm shrink-0" />
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300 font-semibold transition-colors"
                >
                  WhatsApp: {COMPANY_DETAILS.phone}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <FaClock className="text-rose-300 text-xs mt-0.5 shrink-0" />
                <span>{COMPANY_DETAILS.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-red-900/40 text-center sm:flex sm:justify-between sm:items-center text-xs text-rose-300/60">
          <p>© {new Date().getFullYear()} HAYATI GARMENTS (Fashion Impex). All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Tirupur, Tamil Nadu, India • Pin: 641604 • Knitwear Manufacturing Hub
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
