import React, { useState } from 'react';
import { Sparkles, Compass, BookOpen, CreditCard, HelpCircle, ShieldCheck, User, Menu, X, LogIn } from 'lucide-react';
import userImage1 from '../assets/user-image-6c791b5455174f8988e6e05a1cc61755-1';

// Pixel Art SVG Icons for navigation
const PixelCompassIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M7 1h2v2H7V1zm5 2h2v2h-2V3zM3 3h2v2H3V3zm10 4h2v2h-2V7zM1 7h2v2H1V7zm10 4h2v2h-2v-2zM3 11h2v2H3v-2zm4 2h2v2H7v-2z" />
  </svg>
);

const PixelSparkleIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M7 0h2v4h4v2H9v4H7V6H3V4h4V0zM3 11h2v2H3v-2zm8 0h2v2h-2v-2z" />
  </svg>
);

const PixelBookIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M1 2h6v12H1V2zm8 0h6v12H9V2zM3 4h2v2H3V4zm0 4h2v2H3V8zm8-4h2v2h-2V4zm0 4h2v2h-2V8z" />
  </svg>
);

const PixelTagIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M1 5l6-4h8v8l-6 6-8-10zM5 4a1 1 0 100-2 1 1 0 000 2z" />
  </svg>
);

const PixelCreditCardIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M1 3h14v10H1V3zm0 2h14v2H1V5zm0 5h14v2H1v-2z" />
  </svg>
);

const PixelHelpIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M5 2h6v2H5V2zm-2 2h2v2H3V4zm8 0h2v2h-2V4zM5 6h2v4H5V6zm4 2h2v4H9V8zm-2 6h2v2H7v-2z" />
  </svg>
);

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  user: any;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

export function Header({ currentView, setCurrentView, user = null, onOpenAuth, onOpenProfile }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'صفحه اصلی', icon: PixelCompassIcon },
    { id: 'studio', label: 'استودیو پرامپت', icon: PixelSparkleIcon },
    { id: 'academy', label: 'آکادمی مایکرو‌لرنینگ', icon: PixelBookIcon },
    { id: 'standards', label: 'استانداردهای جدید', icon: PixelTagIcon },
    { id: 'pricing', label: 'قیمت‌گذاری', icon: PixelCreditCardIcon },
    { id: 'support', label: 'راهنما و پشتیبانی', icon: PixelHelpIcon },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#1E293B]/95 backdrop-blur-md border-b border-slate-700/50 shadow-lg text-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentView?.('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center shadow-md shadow-[#38BDF8]/20 group-hover:scale-105 transition-transform border border-slate-700">
            <img src={userImage1} alt="پرامپت پارادایس" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-[#38BDF8] bg-clip-text text-transparent">
              پرامپت پارادایس
            </span>
            <span className="block text-[10px] text-slate-400 font-medium tracking-wide">
              Prompt Paradise AI Studio
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView?.(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#38BDF8]/15 text-[#FFFFFF] border border-[#38BDF8]/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-[#0F172A]/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#38BDF8]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Admin panel button always visible */}
          <button
            onClick={() => setCurrentView?.('admin')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all border ${
              currentView === 'admin'
                ? 'bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]'
                : 'bg-[#0F172A]/80 hover:bg-slate-700 text-slate-200 border-slate-700'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] group-hover:text-[#0F172A]" />
            <span>پنل مدیریت</span>
          </button>

          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F172A] border border-slate-700 hover:bg-slate-700 transition-colors text-sm font-medium"
            >
              <div className="w-7 h-7 rounded-full bg-[#38BDF8]/20 text-[#0F172A] flex items-center justify-center font-bold text-xs">
                {user.name?.[0] || 'ک'}
              </div>
              <span className="max-w-[120px] truncate">{user.name}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#38BDF8] hover:bg-[#38bdf8]/90 text-[#0F172A] font-bold text-sm shadow-md shadow-[#38BDF8]/25 transition-all transform active:scale-95"
            >
              <LogIn className="w-4 h-4" />
              <span>ورود / ثبت‌نام</span>
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#0F172A] text-slate-200 border border-slate-700"
            aria-label="منو"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1E293B] border-b border-slate-700 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-[#38BDF8]/20 text-[#FFFFFF]' : 'text-slate-300 hover:bg-[#0F172A]'
                }`}
              >
                <Icon className="w-5 h-5 text-[#38BDF8]" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-2 border-t border-slate-700/80 flex flex-col gap-2">
            <button
              onClick={() => {
                setCurrentView?.('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-200 font-medium text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
              <span>پنل مدیریت</span>
            </button>

            {user ? (
              <button
                onClick={() => {
                  onOpenProfile?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#38BDF8]/10 text-[#FFFFFF] border border-[#38BDF8]/30 font-medium text-sm"
              >
                <User className="w-4 h-4" />
                <span>پروفایل ({user.name})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#38BDF8] text-[#FFFFFF] font-bold text-sm shadow-md"
              >
                <LogIn className="w-4 h-4" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
