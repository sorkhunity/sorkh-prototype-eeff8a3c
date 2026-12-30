import React from 'react';
import { Sparkles, Instagram, Send, MapPin, Heart, ShieldAlert } from 'lucide-react';
import brandLogo from '../assets/user-image-6c791b5455174f8988e6e05a1cc61755-1';
import userPhoto_8b49cab14a35a74b7fad8e_1 from "../assets/user-image-6443d9da4a8b49cab14a35a74b7fad8e-1";

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export function Footer({ setCurrentView }: FooterProps) {
  return (
    <footer className="bg-[#1E293B] text-slate-300 border-t border-[#0F172A] pt-16 pb-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <img src={brandLogo} alt="Prompt paradise" className="w-10 h-10 rounded-xl shadow-md shadow-[#38BDF8]/30 object-contain" />
              <span className="text-xl font-bold text-white tracking-tight">
                Prompt paradise
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              پلتفرم هوش مصنوعی Prompt paradise برای تبدیل ایده‌های ساده کاربران به پرامپت‌های کوتاه و گرافیک‌های تجاری حرفه‌ای.
            </p>
            <div className="flex items-center gap-3 text-xs text-[#38BDF8] font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse"></span>
              سیستم هوش مصنوعی فعال و پایدار
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide uppercase">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setCurrentView?.('studio')} className="hover:text-[#38BDF8] transition-colors">
                  استودیو هوش مصنوعی
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView?.('academy')} className="hover:text-[#38BDF8] transition-colors">
                  آکادمی مایکرو‌لرنینگ
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView?.('pricing')} className="hover:text-[#38BDF8] transition-colors">
                  پلن‌های قیمت‌گذاری و اشتراک
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView?.('support')} className="hover:text-[#38BDF8] transition-colors">
                  راهنمای استفاده و سوالات
                </button>
              </li>
            </ul>
          </div>

          {/* Categories / Fields */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide uppercase">حوزه‌های تخصصی</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>طراحی گرافیک و هنر دیجیتال</li>
              <li>تولید محتوای تجاری و تبلیغاتی</li>
              <li>عکاسی مدرن و استوک</li>
              <li>طراحی پوشاک، استیکر و کاور</li>
            </ul>
          </div>

          {/* Contact / Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wide uppercase">ارتباط با ما</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#38BDF8]" />
                <span>PS_Paradise1985</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.03-1.99 1.27-5.62 3.73-.53.36-1 .54-1.42.53-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.25.38-.51 1.05-.78 4.11-1.79 6.85-2.97 8.22-3.55 3.91-1.66 4.72-1.95 5.25-1.96.12 0 .39.03.56.17.14.12.18.28.2.45-.02.07-.02.13-.04.28z"/>
                </svg>
                <a href="https://t.me/PS_Paradise1985" target="_blank" rel="noopener noreferrer" className="hover:text-[#38BDF8] transition-colors" dir="ltr">
                  t.me/PS_Paradise1985
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#0F172A]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© ۱۴۰۳ Prompt paradise. تمام حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentView?.('support')} className="hover:text-slate-200 transition-colors">
              حریم خصوصی
            </button>
            <button onClick={() => setCurrentView?.('support')} className="hover:text-slate-200 transition-colors">
              قوانین استفاده
            </button>
            <span className="text-slate-300">طراحی شده با هوش مصنوعی متصل</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
