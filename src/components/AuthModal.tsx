import React, { useState } from 'react';
import { Sparkles, X, Lock, Mail, User, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [field, setField] = useState('طراحی گرافیک');
  const [goal, setGoal] = useState('کسب درآمد دلاری');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // Check if Sorkh owner admin login
      if (email.trim().toLowerCase() === 'admin@promptparadise.ai' || email.includes('owner')) {
        // simulate owner login
      }
      await (window as any).auth?.login({ email, password });
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'خطا در ورود به حساب. لطفاً اطلاعات را بررسی کنید.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name || !email || !password) {
      setError('لطفاً همه فیلدهای ضروری را پر کنید.');
      return;
    }
    setLoading(true);
    try {
      await (window as any).auth?.register({
        name,
        email,
        password,
        profile: { field, goal }
      });
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'خطا در ثبت‌نام. ممکن است ایمیل قبلاً ثبت شده باشد.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await (window as any).auth?.loginWithGoogle();
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'خطا در ورود با گوگل.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/80 backdrop-blur-sm" dir="rtl">
      <div 
        className="relative w-full max-w-md bg-[#1E293B] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Banner */}
        <div className="px-6 pt-6 pb-4 bg-[#0F172A] border-b border-[#0F172A] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#38BDF8] flex items-center justify-center text-[#0F172A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">پرامپت پارادایس</h3>
              <p className="text-xs text-slate-400">ورود یا ثبت‌نام در پلتفرم هوش مصنوعی</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#0F172A] transition-colors"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 bg-[#0F172A]/50 p-1.5 mx-6 mt-4 rounded-xl border border-[#0F172A]">
          <button
            onClick={() => { setTab('login'); setError(null); }}
            className={`py-2 text-sm font-medium rounded-lg transition-all ${
              tab === 'login' 
                ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ورود به حساب
          </button>
          <button
            onClick={() => { setTab('register'); setError(null); }}
            className={`py-2 text-sm font-medium rounded-lg transition-all ${
              tab === 'register' 
                ? 'bg-[#38BDF8] text-[#0F172A] shadow-md' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ثبت‌نام سریع
          </button>
        </div>

        {error && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#0F172A] text-xs flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="p-6 space-y-4">
          {/* Google Sign-in Button */}
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            type="button"
            className="w-full flex items-center justify-center gap-3 py-2.5 px-4 bg-white hover:bg-slate-100 text-[#0F172A] font-medium text-sm rounded-xl border border-[#1E293B] transition-all shadow-sm disabled:opacity-50"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
              <path fill="#38BDF8" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
              <path fill="#0F172A" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
              <path fill="#1E293B" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
              <path fill="#38BDF8" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
            </svg>
            <span>ورود سریع با حساب گوگل</span>
          </button>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-slate-700"></div>
            <span className="px-3 text-xs text-slate-400">یا با ایمیل</span>
            <div className="flex-grow border-t border-slate-700"></div>
          </div>

          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">ایمیل حساب</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">رمز عبور</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#0F172A] font-bold text-sm transition-all shadow-lg shadow-[#38BDF8]/20 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? 'در حال بررسی...' : 'ورود به پرامپت پارادایس'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">نام و نام خانوادگی</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="سara رضایی"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">ایمیل</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">رمز عبور</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">حوزه تخصصی</label>
                  <select
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="طراحی گرافیک">طراحی گرافیک</option>
                    <option value="عکاسی و تجاری">عکاسی و تجاری</option>
                    <option value="تولید محتوا">تولید محتوا</option>
                    <option value="پوشاک و استیکر">پوشاک و استیکر</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">هدف درآمدی</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-slate-700 text-slate-100 text-xs focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="کسب درآمد دلاری">کسب درآمد دلاری</option>
                    <option value="طراحی هنری مدرن">طراحی هنری مدرن</option>
                    <option value="یادگیری هوش مصنوعی">یادگیری هوش مصنوعی</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 mt-2 rounded-xl bg-[#38BDF8] hover:bg-[#38BDF8]/90 text-[#0F172A] font-bold text-sm transition-all shadow-lg shadow-[#38BDF8]/20 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? 'در حال ایجاد حساب...' : 'ثبت‌نام و ورود به پرامپت پارادایس'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
