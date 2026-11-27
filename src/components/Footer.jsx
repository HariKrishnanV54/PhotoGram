import React from "react";
import { Link } from "react-router-dom";
import {
  FaCameraRetro,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 px-6 py-8 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-6 border-b border-slate-100">
        {/* Brand Column */}
        <div>
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <FaCameraRetro className="text-sm" />
            </div>
            <span>
              Pixel<span className="text-blue-600">Vault</span>
            </span>
          </Link>
          <p className="text-xs text-slate-500 mt-3 leading-relaxed">
            Curated fine-art photography gallery, commercial 4K licenses, and archival museum prints.
          </p>
        </div>

        {/* Store Links */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
            Explore Store
          </h6>
          <ul className="space-y-2 text-xs text-slate-500">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-blue-600 transition-colors">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-blue-600 transition-colors">
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-blue-600 transition-colors">
                Orders & Licenses
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
            Collections
          </h6>
          <ul className="space-y-2 text-xs text-slate-500">
            <li>Automotive & Motorsport</li>
            <li>Nature & Landscapes</li>
            <li>Chiaroscuro Portraits</li>
            <li>Minimalist Architecture</li>
          </ul>
        </div>

        {/* Studio & Social */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
            Studio Admin
          </h6>
          <p className="text-xs text-slate-500 mb-3">
            Manage store listings, pricing, and photographer uploads.
          </p>
          <div className="flex items-center gap-2.5">
            <a
              href="#instagram"
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaInstagram className="text-xs" />
            </a>
            <a
              href="#twitter"
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaXTwitter className="text-xs" />
            </a>
            <a
              href="#linkedin"
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaLinkedinIn className="text-xs" />
            </a>
            <a
              href="#github"
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <FaGithub className="text-xs" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <p>© 2026 PixelVault Photography Store. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>4K Commercial License</span>
          <span>•</span>
          <span>Archival Print Guarantee</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;