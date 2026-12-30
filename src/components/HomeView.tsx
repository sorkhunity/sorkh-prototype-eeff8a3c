import React from 'react';
import { Sparkles, ArrowRight, Wand2, BookOpen, ShieldCheck, CheckCircle2, TrendingUp, Image as ImageIcon, Zap, Layers, Star } from 'lucide-react';
import userImage1 from "../assets/user-image-198aeabd5f0a41ce9fa7a6bee101566e-1";
import userImage2 from "../assets/user-image-6443d9da4a8b49cab14a35a74b7fad8e-1";
import userImage3 from "../assets/user-image-6c791b5455174f8988e6e05a1cc61755-1";
import userImage4 from "../assets/user-image-c26dc6cc4f5847bbad4fb49ff2c43255-1";
import userPhoto_5847bbad4fb49ff2c43255_1 from "../assets/user-image-c26dc6cc4f5847bbad4fb49ff2c43255-1";

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onOpenAuth: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenAuth }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1E293B] border border-[#0F172A] p-8 sm:p-12 lg:p-16">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8]/25 px-4 py-1.5 text-sm font-medium text-white border border-[#38BDF8]/40">
              <Sparkles className="h-4 w-4" />
              <span>پلتفرم هوش مصنوعی نسل جدید برای خلق گرافیک</span>
            </div>
            
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl leading-[1.8]">
              تبدیل ایده‌های ساده به <br />
              <span className="text-[#38BDF8]">پرامپت‌های حرفه‌ای</span> و <br />
              گرافیک خیره‌کننده
            </h1>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              با «Prompt paradise» بدون نیاز به دانش زبان انگلیسی فنی یا مهارت پیچیده طراحی، ایده‌های خود را به تصاویر تجاری، هنری و محصولات قابل فروش تبدیل کنید.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onNavigate?.('studio')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-7 py-3.5 text-base font-semibold text-[#0F172A] shadow-lg shadow-[#38BDF8]/25 hover:bg-[#38BDF8] transition-all transform hover:-translate-y-0.5"
              >
                <Wand2 className="h-5 w-5" />
                <span>شروع خلق تصویر در استودیو</span>
                <ArrowRight className="h-5 w-5 rotate-180" />
              </button>

              <button
                onClick={() => onNavigate?.('academy')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-base font-semibold text-white border border-slate-700 hover:bg-slate-700 transition-all"
              >
                <BookOpen className="h-5 w-5 text-[#38BDF8]" />
                <span>آکادمی مایکرو‌لرنینگ</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-700/60">
              <div>
                <p className="text-2xl font-bold text-white">+۱,۰۰۰</p>
                <p className="text-xs text-slate-400">پرامپت بهینه‌شده</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">۹۵٪</p>
                <p className="text-xs text-slate-400">رضایت کاربران</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">۳۰+ ثانیه</p>
                <p className="text-xs text-slate-400">میانگین تولید تصویر</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-700 shadow-2xl bg-[#0F172A]">
              <img
                src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg"
                alt="نمونه خروجی پرامپت پارادایس"
                className="h-96 w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <img src={userPhoto_5847bbad4fb49ff2c43255_1} alt="Image" className="absolute inset-0 opacity-90 object-contain" />
              
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#0F172A]/90 backdrop-blur-md p-4 border border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#38BDF8]/20 px-2 py-0.5 text-xs font-medium text-[#0F172A]">
                    <Zap className="h-3 w-3" /> استودیو هوشمند
                  </span>
                  <span className="text-xs text-slate-400">مدل Midjourney V6</span>
                </div>
                <p className="text-sm font-medium text-white truncate">
                  «طراحی مینیمال پوستر تجاری سفر به طبیعت کوهستانی با جزئیات UHD»
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold text-white">چرا «Prompt paradise» انتخاب اول طراحان است؟</h2>
          <p className="text-slate-400">ترکیب قدرتمند هوش مصنوعی زبانی و ابزارهای تجاری برای سرعت بخشیدن به کسب‌وکار شما</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl bg-[#1E293B] border border-[#0F172A] p-6 space-y-4 hover:border-[#38BDF8]/50 transition-all">
            <div className="h-12 w-12 rounded-xl bg-[#38BDF8]/10 flex items-center justify-center text-[#0F172A]">
              <Wand2 className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-white">موتور فشرده‌ساز پرامپت</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              ایده‌های کوتاه و ساده فارسی شما را به پرامپت‌های مهندسی‌شده انگلیسی با بالاترین دقت برای Midjourney و DALL-E تبدیل می‌کند.
            </p>
          </div>

          <div className="rounded-2xl bg-[#1E293B] border border-[#0F172A] p-6 space-y-4 hover:border-[#38BDF8]/50 transition-all">
            <div className="h-12 w-12 rounded-xl bg-[#38BDF8]/10 flex items-center justify-center text-[#0F172A]">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-white">آکادمی مایکرو‌لرنینگ</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              دوره‌های کوتاه و کاربردی طراحی پوشاک، استیکر و محتوای تجاری همراه با چک‌لیست و تمرین‌های عملی درآمدزایی.
            </p>
          </div>

          <div className="rounded-2xl bg-[#1E293B] border border-[#0F172A] p-6 space-y-4 hover:border-[#38BDF8]/50 transition-all">
            <div className="h-12 w-12 rounded-xl bg-[#38BDF8]/10 flex items-center justify-center text-[#0F172A]">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-white">مسیر کسب درآمد دلاری</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              تبدیل آثار هنری تولید شده به محصولات آماده فروش در پلتفرم‌های بین‌المللی بدون نیاز به سردرگمی در دوره‌های طولانی.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog & Artwork Preview */}
      <section className="space-y-8 rounded-3xl bg-[#0F172A]/50 border border-[#0F172A] p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">گالری آثار و الهام‌بخش‌ها</h2>
            <p className="text-slate-400 mt-1">مشاهده نمونه پرامپت‌های بهینه‌شده و خروجی‌های تجاری و سفری</p>
          </div>
          <button
            onClick={() => onNavigate?.('studio')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            <span>ورود به استودیو و خلق اثر</span>
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group relative overflow-hidden rounded-2xl bg-[#1E293B] border border-[#0F172A]">
            <img src={userImage1} alt="Image" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 object-contain" />
            <div className="p-4 space-y-2">
              <span className="text-xs font-medium text-[#0F172A] bg-[#38BDF8]/10 px-2 py-0.5 rounded">تجارت و سفر</span>
              <h4 className="text-base font-bold text-white">پوستر گردشگری کوهستان‌های مه‌آلود</h4>
              <p className="text-xs text-slate-400 line-clamp-2">A cinematic 8k landscape of misty mountain valley, golden hour lighting...</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-[#1E293B] border border-[#0F172A]">
            <img
              src="/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg"
              alt="تجارت الکترونیک مد"
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="p-4 space-y-2">
              <span className="text-xs font-medium text-[#0F172A] bg-[#38BDF8]/10 px-2 py-0.5 rounded">طراحی پوشاک</span>
              <h4 className="text-base font-bold text-white">مجموعه لباس مدرن خیابانی</h4>
              <p className="text-xs text-slate-400 line-clamp-2">Modern streetwear apparel display in high-end boutique, neon highlights...</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-[#1E293B] border border-[#0F172A]">
            <img
              src="/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg"
              alt="تولید محتوا دیجیتال"
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="p-4 space-y-2">
              <span className="text-xs font-medium text-[#0F172A] bg-[#38BDF8]/10 px-2 py-0.5 rounded">هنر دیجیتال</span>
              <h4 className="text-base font-bold text-white">استودیوی ضبط صدا و پادکست</h4>
              <p className="text-xs text-slate-400 line-clamp-2">Cozy home studio setup with ambient cyberpunk lighting, acoustic panels...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold text-white">تجربیات طراحان و کاربران «Prompt paradise»</h2>
          <p className="text-slate-400">ببینید اعضای جامعه چطور ایده‌های خود را به درآمد تبدیل کرده‌اند</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#1E293B] border border-[#0F172A] p-6 space-y-4">
            <div className="flex items-center gap-1 text-[#38BDF8]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              «به عنوان کسی که زبان انگلیسی فنی ضعیفی داشتم، همیشه در ساخت پرامپت‌های دقیق برای Midjourney مشکل داشتم. با فشرده‌ساز پرامپت پارادایس در چند ثانیه حرفه‌ای‌ترین خروجی‌ها را می‌گیرم.»
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-[#0F172A]">
              <div className="h-10 w-10 rounded-full bg-[#38BDF8]/20 flex items-center justify-center font-bold text-[#0F172A]">
                س‌ر
              </div>
              <div>
                <p className="text-sm font-semibold text-white">سارا رضایی</p>
                <p className="text-xs text-slate-400">طراح گرافیک و استیکر</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#1E293B] border border-[#0F172A] p-6 space-y-4">
            <div className="flex items-center gap-1 text-[#38BDF8]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              «آکادمی مایکرو‌لرنینگ و دوره‌های کوتاه مدت آن دقیقاً همان چیزی بود که نیاز داشتم. بدون مطالب حاشیه‌ای، نکات کلیدی فروش طرح‌ها در مارکت‌پیس‌های جهانی را یاد گرفتم.»
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-[#0F172A]">
              <div className="h-10 w-10 rounded-full bg-[#38BDF8]/20 flex items-center justify-center font-bold text-[#0F172A]">
                ع‌ک
              </div>
              <div>
                <p className="text-sm font-semibold text-white">عرفان کریمی</p>
                <p className="text-xs text-slate-400">تولیدکننده محتوا و فریلنسر</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
