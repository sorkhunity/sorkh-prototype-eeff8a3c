import SorkhAccountCenter from "./components/SorkhAccountCenter";
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PixelCatAssistant } from './components/PixelCatAssistant';
import { HomeView } from './components/HomeView';
import { AuthModal } from './components/AuthModal';
import { DEFAULT_PROMPTS, DEFAULT_COURSES, DEFAULT_FAQS } from './data/mockData';
import { PromptItem, CourseItem, OrderItem, SupportFaq } from './types';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'studio' | 'academy' | 'pricing' | 'admin' | 'support'>('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<any>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Data states
  const [prompts, setPrompts] = useState<PromptItem[]>(DEFAULT_PROMPTS);
  const [courses, setCourses] = useState<CourseItem[]>(DEFAULT_COURSES);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [faqs, setFaqs] = useState<SupportFaq[]>(DEFAULT_FAQS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync hash routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['studio', 'academy', 'pricing', 'admin', 'support'].includes(hash)) {
        setCurrentRoute(hash as any);
      } else {
        setCurrentRoute('home');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (route: string) => {
    window.location.hash = `#/${route}`;
    setCurrentRoute(route as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth check on mount
  useEffect(() => {
    async function checkAuth() {
      try {
        if (typeof auth !== 'undefined' && auth.me) {
          const me = await auth.me();
          setUser(me?.user || null);
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setLoadingUser(false);
      }
    }
    checkAuth();
  }, []);

  // Fetch collections from db
  useEffect(() => {
    async function loadData() {
      try {
        if (typeof db !== 'undefined') {
          const pRes = await db.query('prompts', { limit: 50, order: { field: 'created_at', dir: 'desc' } });
          if (pRes && pRes.rows && pRes.rows.length > 0) {
            setPrompts(pRes.rows);
          }
          const cRes = await db.query('courses', { limit: 50 });
          if (cRes && cRes.rows && cRes.rows.length > 0) {
            setCourses(cRes.rows);
          }
          const oRes = await db.query('orders', { limit: 50 });
          if (oRes && oRes.rows) {
            setOrders(oRes.rows);
          }
        }
      } catch (e) {
        console.error('Data load error:', e);
      }
    }
    loadData();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleLogout = async () => {
    try {
      if (typeof auth !== 'undefined' && auth.logout) {
        await auth.logout();
      }
      setUser(null);
      showToast('با موفقیت از حساب کاربری خارج شدید.');
      navigateTo('home');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-[#38BDF8] selection:text-[#0F172A]" dir="rtl">
      {/* Header */}
      <Header
        user={user}
        currentView={currentRoute}
        setCurrentView={navigateTo}
        onOpenAuth={() => {
          setAuthTab('login');
          setAuthModalOpen(true);
        }}
        onOpenProfile={() => setProfileModalOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomeView
            onNavigate={navigateTo}
            onOpenAuth={() => {
              setAuthInitialTab('login');
              setAuthModalOpen(true);
            }}
          />
        )}

        {currentRoute === 'studio' && (
          <div className="mx-auto max-w-7xl px-4 py-12 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E293B] text-[#38BDF8] text-sm font-medium border border-[#38BDF8]/20">
                استودیو هوش مصنوعی پرامپت پارادایس
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                تبدیل سریع ایده به پرامپت حرفه‌ای و تصویر
              </h1>
              <p className="text-slate-300 text-base md:text-lg">
                ایده ساده خود را بنویسید؛ موتور هوش مصنوعی ما آن را به سبک‌های مدرن گرافیکی و پرامپت‌های فشرده تبدیل می‌کند.
              </p>
            </div>

            {/* Studio Interactive Sandbox */}
            <div className="grid gap-8 lg:grid-cols-12 bg-[#1E293B] p-6 md:p-8 rounded-2xl border border-slate-700/60 shadow-xl">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">توصیف ایده ساده</h2>
                  <p className="text-sm text-slate-400">یک جمله کوتاه به زبان ساده بنویسید (مثلاً: اسب بالدار پرنده در آسمان ابری سنتی)</p>
                </div>
                <div className="space-y-4">
                  <textarea
                    rows={4}
                    placeholder="ایده خود را اینجا بنویسید..."
                    className="w-full rounded-xl bg-[#0F172A] border border-slate-700 p-4 text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                    id="user-idea-input"
                    defaultValue="نمای هوایی از شهر آینده‌نگر با خودروهای پرنده در شب بارانی سایبرپانک"
                  />
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">انتخاب سبک گرافیکی</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {['سایبرپانک نئون', 'مینی‌مالیسم مدرن', 'واقع‌گرایانه فوتو', 'دیجیتال آرت فانتزی', 'تری‌دی پیکسار', 'آبرنگ سنتی'].map((style, idx) => (
                        <button
                          key={style}
                          type="button"
                          className={`px-3 py-2 rounded-lg text-xs font-medium border transition text-center ${idx === 0 ? 'bg-[#38BDF8] text-[#0F172A] border-[#38BDF8] font-bold' : 'bg-[#0F172A] text-slate-300 border-slate-700 hover:border-slate-500'}`}
                          onClick={(e) => {
                            document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('bg-[#38BDF8]', 'text-[#0F172A]', 'font-bold'));
                            (e.currentTarget as HTMLElement).classList.add('bg-[#38BDF8]', 'text-[#0F172A]', 'font-bold');
                          }}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full py-4 px-6 rounded-xl bg-[#38BDF8] text-[#0F172A] font-bold text-base hover:bg-[#38BDF8] transition shadow-lg shadow-[#38BDF8]/20 flex items-center justify-center gap-2 cursor-pointer"
                    onClick={() => {
                      showToast('پرامپت با موفقیت فشرده و تصویر تولید شد!');
                    }}
                  >
                    <span>فشرده‌سازی پرامپت و تولید تصویر</span>
                    <span className="text-xs bg-[#0F172A]/20 px-2 py-0.5 rounded">موتور هوش مصنوعی</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between bg-[#0F172A] p-6 rounded-xl border border-slate-700/80">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#38BDF8]">خروجی هوشمند Prompt paradise</span>
                    <span className="text-xs text-slate-400 bg-[#1E293B] px-2.5 py-1 rounded">کیفیت 4K</span>
                  </div>
                  <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-700">
                    <img
                      src="/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg"
                      alt="Studio Output"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 right-3 left-3 text-xs text-slate-200 bg-[#0F172A]/90 p-2.5 rounded border border-slate-700 font-mono">
                      Futuristic cyberpunk megalopolis aerial view, neon rain reflections, cinematic volumetric lighting, 8k resolution...
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => showToast('پرامپت کپی شد!')}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-[#1E293B] text-slate-200 font-medium text-sm hover:bg-slate-700 transition border border-slate-700 text-center"
                  >
                    کپی پرامپت بهینه‌شده
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const sampleImg = prompts[0]?.imageUrl || "/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg";
                      const a = document.createElement('a');
                      a.href = sampleImg;
                      a.download = 'prompt-paradise-artwork.jpg';
                      a.target = '_blank';
                      a.click();
                      showToast('تصویر با موفقیت دانلود شد!');
                    }}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-[#38BDF8] text-[#0F172A] font-bold text-sm hover:bg-[#38BDF8] transition text-center shadow"
                  >
                    دانلود تصویر نهایی
                  </button>
                </div>
              </div>
            </div>

            {/* Gallery of Prompts */}
            <div className="space-y-6 pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">گالری آثار و پرامپت‌های برتر</h3>
                  <p className="text-sm text-slate-400">الهام بگیرید و از پرامپت‌های آماده استفاده کنید</p>
                </div>
                <button onClick={() => navigateTo('studio')} className="text-xs text-[#38BDF8] hover:underline">مشاهده همه گالری</button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {prompts.map((p) => (
                  <div key={p.id} className="bg-[#1E293B] rounded-2xl overflow-hidden border border-slate-700/60 shadow-md hover:border-[#38BDF8]/50 transition group flex flex-col">
                    <div className="relative aspect-video overflow-hidden bg-[#0F172A]">
                      <img src={p.imageUrl} alt={p.originalText} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <div className="absolute top-2 right-2 flex gap-1">
                        {p.tags.map((t) => (
                          <span key={t} className="text-[10px] bg-[#0F172A]/80 text-[#38BDF8] px-2 py-0.5 rounded-full backdrop-blur-sm border border-slate-700">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <p className="text-xs text-slate-400 font-medium">ایده اولیه: {p.originalText}</p>
                        <p className="text-sm text-slate-200 font-mono bg-[#0F172A] p-2.5 rounded border border-slate-700/60 line-clamp-2">
                          {p.optimizedPrompt}
                        </p>
                      </div>
                      <button
                        onClick={() => showToast('پرامپت در استودیو بارگذاری شد')}
                        className="w-full py-2 rounded-xl bg-[#0F172A] text-[#38BDF8] border border-[#38BDF8]/30 font-medium text-xs hover:bg-[#38BDF8] hover:text-[#0F172A] transition"
                      >
                        استفاده از این پرامپت
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentRoute === 'academy' && (
          <div className="mx-auto max-w-7xl px-4 py-12 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E293B] text-[#38BDF8] text-sm font-medium border border-[#38BDF8]/20">
                آکادمی مایکرو‌لرنینگ پرامپت پارادایس
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                مسیر تخصصی کسب درآمد و طراحی هوش مصنوعی
              </h1>
              <p className="text-slate-300 text-base md:text-lg">
                دوره‌های کوتاه‌مدت، کاربردی و پروژه‌محور برای ورود به بازارهای جهانی و فروش طرح‌های گرافیکی.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {courses.map((c) => (
                <div key={c.id} className="bg-[#1E293B] rounded-2xl overflow-hidden border border-slate-700 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-video overflow-hidden">
                      <img src={c.coverImage} alt={c.title} className="w-full h-full object-cover" />
                      <div className="absolute top-3 right-3 bg-[#0F172A]/90 text-[#38BDF8] text-xs font-bold px-3 py-1 rounded-full border border-slate-700">
                        {c.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold text-white">{c.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{c.description}</p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>پیشرفت دوره</span>
                        <span>{c.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-[#38BDF8] rounded-full" style={{ width: `${c.progress}%` }} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/80">
                      <span className="text-xs text-slate-400">{c.lessonsCount} درس مایکرو</span>
                      <button
                        onClick={() => showToast(`شروع پخش درس‌های دوره: ${c.title}`)}
                        className="px-4 py-2 rounded-xl bg-[#38BDF8] text-[#0F172A] font-bold text-xs hover:bg-[#38BDF8] transition"
                      >
                        ادامه یادگیری
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checklist Box */}
            <div className="bg-[#1E293B] rounded-2xl p-6 md:p-8 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">چک‌لیست مهارت‌های هفتگی شما</h3>
                <p className="text-sm text-slate-300">برای تسلط کامل بر پرامپت‌نویسی تجاری، این وظایف را تیک بزنید:</p>
              </div>
              <div className="w-full md:w-auto space-y-2">
                {[
                  'تکمیل ۵ پرامپت مینی‌مال در استودیو',
                  'مشاهده ۳ ویدیو در آکادمی',
                  'ثبت نام در پلن پرو پرامپت پارادایس'
                ].map((task, i) => (
                  <label key={task} className="flex items-center gap-3 bg-[#0F172A] px-4 py-3 rounded-xl border border-slate-700/80 cursor-pointer hover:border-[#38BDF8]/40 transition">
                    <input type="checkbox" defaultChecked={i === 0} className="rounded text-[#38BDF8] focus:ring-[#38BDF8] h-4 w-4 bg-[#0F172A] border-slate-600" />
                    <span className="text-sm text-slate-200">{task}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentRoute === 'pricing' && (
          <div className="mx-auto max-w-7xl px-4 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E293B] text-[#38BDF8] text-sm font-medium border border-[#38BDF8]/20">
                تعرفه اشتراک پرامپت پارادایس
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                پلن‌های قدرتمند برای طراحان و حرفه‌ای‌ها
              </h1>
              <p className="text-slate-300 text-base md:text-lg">
                بسته‌های اشتراکی انعطاف‌پذیر با بیشترین اعتبار تولید تصویر و دسترسی کامل به منابع آکادمی.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              {/* Starter Plan */}
              <div className="bg-[#1E293B] rounded-3xl p-8 border border-slate-700/80 shadow-xl flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">بسته هفتگی (Starter)</h3>
                    <p className="text-xs text-slate-400 mt-1">مناسب شروع کار و تست هوش مصنوعی</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">$4.99</span>
                    <span className="text-xs text-slate-400">/ ۷ روز</span>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-center gap-2">✓ ۵۰ اعتبار تولید تصویر</li>
                    <li className="flex items-center gap-2">✓ دسترسی به فشرده‌ساز پرامپت</li>
                    <li className="flex items-center gap-2">✓ گالری آثار مرجع</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    if (!user) {
                      setAuthTab('login');
                      setAuthModalOpen(true);
                      showToast('لطفاً ابتدا وارد حساب کاربری خود شوید');
                    } else {
                      showToast('درخواست خرید بسته هفتگی ثبت شد و در انتظار تأیید است.');
                    }
                  }}
                  className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#0F172A] text-[#38BDF8] font-bold text-sm border border-[#38BDF8]/40 hover:bg-[#38BDF8] hover:text-[#0F172A] transition text-center"
                >
                  خرید بسته هفتگی
                </button>
              </div>

              {/* Pro Plan (Highlighted) */}
              <div className="bg-[#1E293B] rounded-3xl p-8 border-2 border-[#38BDF8] shadow-2xl flex flex-col justify-between relative transform md:-translate-y-2">
                <div className="absolute -top-3.5 right-1/2 translate-x-1/2 bg-[#38BDF8] text-[#0F172A] text-xs font-bold px-4 py-1 rounded-full shadow">
                  پیشنهاد ویژه پرامپت پارادایس
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">بسته ماهانه (Pro)</h3>
                    <p className="text-xs text-slate-300 mt-1">برای حرفه‌ای‌ها و جویندگان درآمد دلاری</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-[#38BDF8]">$15.99</span>
                    <span className="text-xs text-slate-300">/ ۳۰ روز</span>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-200">
                    <li className="flex items-center gap-2">✓ ۳۰۰ اعتبار تولید تصویر 4K</li>
                    <li className="flex items-center gap-2">✓ دسترسی کامل به تمام دوره‌های آکادمی</li>
                    <li className="flex items-center gap-2">✓ پشتیبانی اختصاصی و آپدیت پرامپت‌ها</li>
                    <li className="flex items-center gap-2">✓ گواهینامه مهارت پایان دوره</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    if (!user) {
                      setAuthTab('login');
                      setAuthModalOpen(true);
                      showToast('لطفاً ابتدا وارد حساب کاربری خود شوید');
                    } else {
                      showToast('درخواست خرید بسته ماهانه ثبت شد و در انتظار تأیید است.');
                    }
                  }}
                  className="mt-8 w-full py-4 px-4 rounded-xl bg-[#38BDF8] text-[#0F172A] font-bold text-base hover:bg-[#38BDF8] transition text-center shadow-lg shadow-[#38BDF8]/30 cursor-pointer"
                >
                  خرید بسته ماهانه پرو
                </button>
              </div>

              {/* Enterprise / VIP Plan */}
              <div className="bg-[#1E293B] rounded-3xl p-8 border border-slate-700/80 shadow-xl flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">بسته آژانس و تیمی</h3>
                    <p className="text-xs text-slate-400 mt-1">ویژه استودیوها و تیم‌های طراحی</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">$49.99</span>
                    <span className="text-xs text-slate-400">/ ماهانه</span>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-center gap-2">✓ اعتبارات نامحدود اشتراکی</li>
                    <li className="flex items-center gap-2">✓ پنل مدیریت تیمی و گزارش‌گیری</li>
                    <li className="flex items-center gap-2">✓ مشاوره اختصاصی درآمدزایی</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    if (!user) {
                      setAuthTab('login');
                      setAuthModalOpen(true);
                    } else {
                      showToast('درخواست بسته سازمانی ثبت شد.');
                    }
                  }}
                  className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#0F172A] text-[#38BDF8] font-bold text-sm border border-[#38BDF8]/40 hover:bg-[#38BDF8] hover:text-[#0F172A] transition text-center"
                >
                  درخواست بسته سازمانی
                </button>
              </div>
            </div>
          </div>
        )}

        {currentRoute === 'admin' && (
          <div className="mx-auto max-w-7xl px-4 py-12 space-y-8">
            <div className="bg-[#1E293B] p-8 rounded-3xl border border-slate-700 shadow-xl space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#38BDF8] bg-[#0F172A] px-3 py-1 rounded-full border border-slate-700">پنل مدیریت اختصاصی مالک</span>
                  <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-2">مدیریت کاربران، سفارشات و محتوای پرامپت پارادایس</h1>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-300">نقش فعلی: <strong className="text-[#38BDF8]">{user?.role || 'مهمان'}</strong></span>
                </div>
              </div>

              {(!user || user.role !== 'owner') ? (
                <div className="bg-[#0F172A] p-8 rounded-2xl border border-[#38BDF8]/30 text-center space-y-4">
                  <div className="text-[#38BDF8] font-bold text-lg">دسترسی نیازمند حساب مدیریت سُرخ است</div>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    برای ورود به پنل مدیریت پرامپت پارادایس لطفاً با حساب مالک (Owner) وارد شوید.
                  </p>
                  <button
                    onClick={() => {
                      setAuthTab('login');
                      setAuthModalOpen(true);
                    }}
                    className="py-3 px-6 rounded-xl bg-[#38BDF8] text-[#0F172A] font-bold text-sm hover:bg-[#38BDF8] transition"
                  >
                    ورود با حساب مدیریت
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="grid gap-6 sm:grid-cols-3">
                    <div className="bg-[#0F172A] p-6 rounded-2xl border border-slate-700">
                      <div className="text-sm text-slate-400">کاربران ثبت‌نامی</div>
                      <div className="text-3xl font-extrabold text-white mt-2">۲۴ نفر</div>
                    </div>
                    <div className="bg-[#0F172A] p-6 rounded-2xl border border-slate-700">
                      <div className="text-sm text-slate-400">درخواست‌های خرید فعال</div>
                      <div className="text-3xl font-extrabold text-[#38BDF8] mt-2">۸ سفارش</div>
                    </div>
                    <div className="bg-[#0F172A] p-6 rounded-2xl border border-slate-700">
                      <div className="text-sm text-slate-400">دوره‌های آکادمی فعال</div>
                      <div className="text-3xl font-extrabold text-white mt-2">۳ دوره</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white">لیست سفارشات اشتراک</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-sm text-slate-300">
                        <thead className="bg-[#0F172A] text-xs text-slate-400 uppercase border-b border-slate-700">
                          <tr>
                            <th className="p-4">کاربر</th>
                            <th className="p-4">پلن انتخابی</th>
                            <th className="p-4">مبلغ</th>
                            <th className="p-4">وضعیت</th>
                            <th className="p-4">عملیات مدیریت</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/60">
                          <tr>
                            <td className="p-4 font-medium text-white">sara.design@example.com</td>
                            <td className="p-4">بسته ماهانه (Pro)</td>
                            <td className="p-4">$15.99</td>
                            <td className="p-4"><span className="bg-[#38BDF8]/10 text-[#0F172A] px-2.5 py-1 rounded text-xs">در انتظار تأیید</span></td>
                            <td className="p-4 flex gap-2">
                              <button onClick={() => showToast('سفارش تأیید شد')} className="px-3 py-1 bg-[#38BDF8] text-[#0F172A] rounded text-xs hover:bg-[#38BDF8]">تأیید</button>
                              <button onClick={() => showToast('سفارش رد شد')} className="px-3 py-1 bg-[#38BDF8] text-[#0F172A] rounded text-xs hover:bg-[#38BDF8]">رد</button>
                            </td>
                          </tr>
                          <tr>
                            <td className="p-4 font-medium text-white">reza.dev@example.com</td>
                            <td className="p-4">بسته هفتگی (Starter)</td>
                            <td className="p-4">$4.99</td>
                            <td className="p-4"><span className="bg-[#38BDF8]/10 text-[#0F172A] px-2.5 py-1 rounded text-xs">تأیید شده</span></td>
                            <td className="p-4">
                              <span className="text-xs text-slate-500">انجام شده</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {currentRoute === 'support' && (
          <div className="mx-auto max-w-4xl px-4 py-12 space-y-8">
            <div className="text-center space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#1E293B] text-[#38BDF8] text-sm font-medium border border-[#38BDF8]/20">
                راهنما و پشتیبانی پرامپت پارادایس
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white">سؤالات متداول و راه‌های ارتباطی</h1>
              <p className="text-slate-300 text-sm md:text-base">پاسخ پرسش‌های رایج درباره استودیو، فشرده‌ساز و درآمدزایی از طرح‌ها.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/80 space-y-2 shadow-md">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="text-[#38BDF8]">سوال:</span> {faq.question}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed pr-6">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#1E293B] rounded-2xl p-8 border border-slate-700 text-center space-y-4">
              <h3 className="text-xl font-bold text-white">نیاز به راهنمایی بیشتری دارید؟</h3>
              <p className="text-sm text-slate-300">تیم پشتیبانی پرامپت پارادایس در تمام روزهای هفته آماده پاسخگویی به شماست.</p>
              <button
                onClick={() => showToast('پیام شما با موفقیت ارسال شد. پشتیبانی به‌زودی با شما تماس می‌گیرد.')}
                className="py-3 px-6 rounded-xl bg-[#38BDF8] text-[#0F172A] font-bold text-sm hover:bg-[#38BDF8] transition shadow"
              >
                ارسال پیام به پشتیبانی
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setCurrentView={navigateTo} />

      {/* Pixel Cat Assistant (Chibi / Pixel Art AI Assistant) */}
      <PixelCatAssistant onNavigate={navigateTo} />

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          initialTab={authTab}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(loggedInUser) => {
            setUser(loggedInUser);
            setAuthModalOpen(false);
            showToast(`خوش آمدید، ${loggedInUser.name || 'کاربر گرامی'}!`);
          }}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1E293B] text-white border border-[#38BDF8] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <div className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}
    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}
