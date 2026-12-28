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
              <img src={brandLogo} alt="پرامپت پارادایس" className="w-10 h-10 rounded-xl shadow-md shadow-[#38BDF8]/30 object-contain" />
              <span className="text-xl font-bold text-white tracking-tight">
                پرامپت پارادایس
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              پلتفرم هوش مصنوعی پرامپت پارادایس برای تبدیل ایده‌های ساده کاربران به پرامپت‌های کوتاه و گرافیک‌های تجاری حرفه‌ای.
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
                <img src={userPhoto_8b49cab14a35a74b7fad8e_1} alt="تلگرام" className="w-4 h-4 object-contain rounded" />
                <a href="https://t.me/PS_Paradise1985" target="_blank" rel="noopener noreferrer" className="hover:text-[#38BDF8] transition-colors" dir="ltr">
                  t.me/PS_Paradise1985
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#0F172A]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© ۱۴۰۳ پرامپت پارادایس. تمام حقوق محفوظ است.</p>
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
