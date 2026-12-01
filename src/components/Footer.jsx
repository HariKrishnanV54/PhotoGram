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
              Photo<span className="text-blue-600">Gram</span>
            </span>
          </Link>
          <p className="text-xs text-slate-500 mt-3 leading-relaxed">
            Curated photography gallery with free 1080p wallpapers and unlimited 4K Pro downloads.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
            Explore
          </h6>
          <ul className="space-y-2 text-xs text-slate-500">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Explore Gallery
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-blue-600 transition-colors">
                Saved Pics
              </Link>
            </li>
            <li>
              <Link to="/subscribe" className="hover:text-blue-600 transition-colors">
                4K Pro Subscription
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
            <li>& More...</li>
          </ul>
        </div>

        {/* Studio & Social */}
        <div>
          <h6 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
            Creator Studio
          </h6>
          <p className="text-xs text-slate-500 mb-3">
            Upload new photography and organize custom gallery categories.
          </p>
          <Link
            to="/manage"
            className="inline-block mb-3 text-xs font-semibold text-blue-600 hover:underline"
          >
            Upload Pic →
          </Link>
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
        <p>© 2026 PhotoGram. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>Free 1080p Downloads</span>
          <span>•</span>
          <span>4K Pro Unlimited Access</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;