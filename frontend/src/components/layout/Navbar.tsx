import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { BookOpen, ShoppingCart, LogOut, Menu, X, Shield, Clock, Tag, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="w-full px-6 sm:px-12 lg:px-20">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-lg shadow-sm shadow-indigo-200 group-hover:scale-105 transition-transform">
              🎓
            </div>
            <div>
              <span className="font-black text-xl text-slate-900 tracking-tight block leading-tight">
                EdTech <span className="text-indigo-600">Store</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block -mt-0.5">
                CBSE Digital Notes
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {!isAdmin ? (
              <>
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/') ? 'text-indigo-600 bg-indigo-50/70' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Curriculum Store
                </Link>

                <Link
                  to="/products"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/products') || location.pathname.startsWith('/products/')
                      ? 'text-indigo-600 bg-indigo-50/70'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  All Products
                </Link>

                {isAuthenticated && (
                  <>
                    <Link
                      to="/library"
                      className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                        isActive('/library') ? 'text-indigo-600 bg-indigo-50/70' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 text-indigo-500" />
                      <span>My Library</span>
                    </Link>

                    <Link
                      to="/orders"
                      className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                        isActive('/orders') ? 'text-indigo-600 bg-indigo-50/70' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>Orders</span>
                    </Link>
                  </>
                )}
              </>
            ) : (
              <>
                <Link
                  to="/admin/curriculum"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                    isActive('/admin/curriculum')
                      ? 'text-purple-700 bg-purple-50'
                      : 'text-purple-600 hover:text-purple-700 hover:bg-purple-50/50'
                  }`}
                >
                  <Shield className="w-4 h-4 text-purple-600" />
                  <span>Curriculum Tree</span>
                </Link>
                <Link
                  to="/admin/products"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                    isActive('/admin/products')
                      ? 'text-purple-700 bg-purple-50'
                      : 'text-purple-600 hover:text-purple-700 hover:bg-purple-50/50'
                  }`}
                >
                  <Tag className="w-4 h-4 text-purple-600" />
                  <span>Products & Pricing</span>
                </Link>
                <Link
                  to="/admin/banners"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                    isActive('/admin/banners')
                      ? 'text-purple-700 bg-purple-50'
                      : 'text-purple-600 hover:text-purple-700 hover:bg-purple-50/50'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>Hero Banners</span>
                </Link>
                <Link
                  to="/products"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/products') || location.pathname.startsWith('/products/')
                      ? 'text-slate-900 bg-slate-100 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Store Catalog Preview
                </Link>
              </>
            )}
          </nav>

          {/* Right Action Icons & Auth */}
          <div className="hidden md:flex items-center space-x-3 shrink-0">
            {!isAdmin && (
              <Link
                to="/cart"
                className="p-2.5 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors relative"
                title="Shopping Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow-xs animate-in zoom-in-50">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>
            )}

            {isAuthenticated && user ? (
              <div className="flex items-center space-x-3 pl-2 border-l border-slate-200">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2.5 p-1.5 pr-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">
                    {user.full_name ? user.full_name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-900 truncate max-w-[120px]">
                      {user.full_name || user.email.split('@')[0]}
                    </span>
                    <span className="block text-[10px] text-slate-400 capitalize">
                      {user.role.toLowerCase()}
                    </span>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 pl-3 pr-1 border-l border-slate-200 shrink-0">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 rounded-xl transition-colors whitespace-nowrap"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-colors whitespace-nowrap"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex md:hidden items-center space-x-2">
            {!isAdmin && (
              <Link to="/cart" className="p-2 text-slate-600 hover:text-indigo-600 relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-indigo-600 text-white rounded-full text-[9px] font-black flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
          {isAuthenticated && user && (
            <div className="flex items-center space-x-3 px-3 py-2.5 mb-2 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm shrink-0">
                {user.full_name ? user.full_name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-slate-900 truncate">
                  {user.full_name || user.email.split('@')[0]}
                </span>
                <span className="block text-[10px] text-slate-500 capitalize">
                  {user.role.toLowerCase()} &bull; {user.email}
                </span>
              </div>
            </div>
          )}

          {!isAdmin ? (
            <>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive('/') ? 'text-indigo-600 bg-indigo-50' : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                Curriculum Store
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive('/products') || location.pathname.startsWith('/products/')
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                All Products
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/library"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive('/library') ? 'text-indigo-600 bg-indigo-50' : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    My Library
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive('/orders') ? 'text-indigo-600 bg-indigo-50' : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    Order History
                  </Link>
                </>
              )}
            </>
          ) : (
            <>
              <Link
                to="/admin/curriculum"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive('/admin/curriculum')
                    ? 'text-purple-700 bg-purple-100/80'
                    : 'text-purple-700 bg-purple-50/70 hover:bg-purple-50'
                }`}
              >
                Curriculum Tree
              </Link>
              <Link
                to="/admin/products"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive('/admin/products')
                    ? 'text-purple-700 bg-purple-100/80'
                    : 'text-purple-700 bg-purple-50/70 hover:bg-purple-50'
                }`}
              >
                Products &amp; Pricing
              </Link>
              <Link
                to="/admin/banners"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive('/admin/banners')
                    ? 'text-purple-700 bg-purple-100/80'
                    : 'text-purple-700 bg-purple-50/70 hover:bg-purple-50'
                }`}
              >
                Hero Banners
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive('/products') || location.pathname.startsWith('/products/')
                    ? 'text-slate-900 bg-slate-100'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                Store Catalog Preview
              </Link>
            </>
          )}

          {isAuthenticated && (
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              My Profile
            </Link>
          )}

          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            {isAuthenticated ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50"
              >
                Sign out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2 text-sm font-semibold text-slate-700 border border-slate-200 rounded-xl"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2 text-sm font-semibold text-white bg-indigo-600 rounded-xl"
                >
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
