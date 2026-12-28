import React, { useState } from 'react';
import { Sparkles, MessageCircle, Settings, X, Send, Wand2, RefreshCw, Palette, Shield, Heart } from 'lucide-react';

interface PixelCatProps {
  onNavigate?: (view: string) => void;
}

export const PixelCatAssistant: React.FC<PixelCatProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'cat' | 'user'; text: string }>>([
    { sender: 'cat', text: 'سلام میاو! من «پرامپتی»، گربه چیبی و دستیار هوشمند شما در پرامپت پارادایس هستم! چطور می‌تونم کمکت کنم؟ 🐾' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Customization state
  const [catColor, setCatColor] = useState<'orange' | 'black' | 'white' | 'gray'>('orange');
  const [accessory, setAccessory] = useState<'none' | 'wizard' | 'glasses' | 'crown'>('wizard');

  const catColorMap = {
    orange: 'bg-amber-500 text-amber-950 border-amber-600',
    black: 'bg-slate-800 text-slate-100 border-slate-900',
    white: 'bg-slate-100 text-slate-800 border-slate-300',
    gray: 'bg-zinc-500 text-zinc-950 border-zinc-600',
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = 'میاو! برای تولید بهترین تصویر در استودیو، کافیست ایده خود را بنویسید تا موتور پرامپت ما آن را به انگلیسی تبدیل کند.';
      const lower = userText.toLowerCase();
      if (lower.includes('استودیو') || lower.includes('عکس') || lower.includes('تصویر')) {
        reply = 'می‌تونید از منوی بالا وارد «استودیو خلق پرامپت» بشید و هر ایده‌ای دارید رو تبدیل به عکس کنید! 🎨';
      } else if (lower.includes('قیمت') || lower.includes('پلن') || lower.includes('خرید')) {
        reply = 'برای دسترسی نامحدود به ابزارها، بخش «تعرفه‌ها و پلن‌ها» در منوی سایت منتظر شماست! 💎';
      } else if (lower.includes('سلام') || lower.includes('درود')) {
        reply = 'سلام دوست عزیزم! امروز چه شاهکاری قراره با هم خلق کنیم؟ 🌟';
      } else if (lower.includes('آموزش') || lower.includes('دوره')) {
        reply = 'آکادمی مایکرو‌لرنینگ پرامپت پارادایس بهترین جا برای یادگیری نکات سریع و کاربردیه!';
      }

      setMessages(prev => [...prev, { sender: 'cat', text: reply }]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      {/* Floating Pixel Cat Widget Button */}
      <div className="fixed bottom-5 left-5 z-50 flex items-center gap-3">
        {/* Quick tooltip bubble */}
        {!isOpen && (
          <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-[#1E293B] border border-[#38BDF8]/30 px-3.5 py-2 shadow-xl text-xs font-medium text-white animate-bounce">
            <span>میاو! کمکی می‌خواهی؟ 🐾</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`group relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E293B] border-2 border-[#38BDF8] shadow-2xl transition-all duration-300 hover:scale-110 focus:outline-none`}
          aria-label="دستیار گربه پیکسلی"
        >
          <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#38BDF8] text-[9px] font-bold text-[#0F172A]">
            AI
          </div>
          
          {/* Chibi Pixel Cat representation */}
          <div className="text-2xl select-none filter drop-shadow">
            {catColor === 'orange' ? '🐱' : catColor === 'black' ? '🐈‍⬛' : '😺'}
          </div>

          {/* Accessory overlay icon hint */}
          {accessory === 'wizard' && <span className="absolute -top-2 text-xs">🧙‍♂️</span>}
          {accessory === 'crown' && <span className="absolute -top-2 text-xs">👑</span>}
          {accessory === 'glasses' && <span className="absolute top-4 text-[10px]">🕶️</span>}
        </button>
      </div>

      {/* Chat & Customizer Modal Window */}
      {isOpen && (
        <div className="fixed bottom-24 left-5 z-50 w-80 sm:w-96 rounded-3xl bg-[#1E293B] border border-[#38BDF8]/40 shadow-2xl overflow-hidden flex flex-col transition-all animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#0F172A] px-4 py-3 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-xl">
                {catColor === 'orange' ? '🐱' : catColor === 'black' ? '🐈‍⬛' : '😺'}
                {accessory === 'wizard' && <span className="absolute -top-2 text-[10px]">🧙‍♂️</span>}
                {accessory === 'crown' && <span className="absolute -top-2 text-[10px]">👑</span>}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  پرامپتی <span className="text-[10px] bg-[#38BDF8]/20 text-[#38BDF8] px-1.5 py-0.5 rounded-full">دستیار پیکسلی</span>
                </h3>
                <p className="text-[11px] text-slate-400">همراه هوشمند شما در پرامپت پارادایس</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowCustomizer(!showCustomizer)}
                className="p-1.5 text-slate-400 hover:text-[#38BDF8] rounded-lg hover:bg-slate-800 transition-colors"
                title="شخصی‌سازی ظاهر گربه"
                aria-label="شخصی‌سازی ظاهر گربه"
              >
                <Palette className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="بستن پنجره"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Customizer Drawer inside Panel */}
          {showCustomizer && (
            <div className="bg-[#0F172A]/90 p-4 border-b border-slate-800 space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#38BDF8]">کاستومایز ظاهر پرامپتی</span>
                <button
                  onClick={() => setShowCustomizer(false)}
                  className="text-[10px] text-slate-400 hover:text-white"
                >
                  بستن
                </button>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] text-slate-300 block">رنگ گربه:</label>
                <div className="flex gap-2">
                  {[
                    { id: 'orange', label: 'طلایی نارنجی' },
                    { id: 'black', label: 'مشکی نایت' },
                    { id: 'white', label: 'سفید برفی' },
                    { id: 'gray', label: 'خاکستری' },
                  ].map(c => (
                    <button
                      key={c.id}
                      onClick={() => setCatColor(c.id as any)}
                      className={`flex-1 py-1 text-[10px] rounded-lg border font-medium transition-all ${
                        catColor === c.id
                          ? 'bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] text-slate-300 block">اکسسوری و کلاه:</label>
                <div className="flex gap-2">
                  {[
                    { id: 'wizard', label: '🧙‍♂️ جادوگر' },
                    { id: 'crown', label: '👑 پادشاه' },
                    { id: 'glasses', label: '🕶️ عینک' },
                    { id: 'none', label: 'ساده' },
                  ].map(a => (
                    <button
                      key={a.id}
                      onClick={() => setAccessory(a.id as any)}
                      className={`flex-1 py-1 text-[10px] rounded-lg border font-medium transition-all ${
                        accessory === a.id
                          ? 'bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Chat Messages */}
          <div className="p-4 space-y-3 h-72 overflow-y-auto bg-[#1E293B]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {m.sender === 'cat' ? (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/20 text-xs">
                    🐱
                  </div>
                ) : (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8] text-[#0F172A] text-xs font-bold">
                    من
                  </div>
                )}

                <div
                  className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#38BDF8] text-[#0F172A] font-medium rounded-tr-none'
                      : 'bg-[#0F172A] text-slate-200 border border-slate-800 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/20 text-xs">
                  🐱
                </div>
                <div className="bg-[#0F172A] border border-slate-800 rounded-2xl rounded-tl-none px-3 py-2 text-xs text-slate-400">
                  <span className="animate-pulse">پرامپتی در حال تایپ... میاو...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Action Suggestions */}
          <div className="px-3 py-2 bg-[#0F172A] border-t border-slate-800 flex gap-1.5 overflow-x-auto text-[11px]">
            <button
              onClick={() => {
                setInputVal('چطور از استودیو استفاده کنم؟');
                if (onNavigate) onNavigate?.('studio');
              }}
              className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 hover:bg-[#38BDF8]/20 hover:text-[#38BDF8] transition-colors"
            >
              🎨 استودیو خلق
            </button>
            <button
              onClick={() => {
                setInputVal('معرفی پلن‌های اشتراک');
                if (onNavigate) onNavigate?.('pricing');
              }}
              className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 hover:bg-[#38BDF8]/20 hover:text-[#38BDF8] transition-colors"
            >
              💎 تعرفه‌ها
            </button>
            <button
              onClick={() => {
                setInputVal('آموزش آکادمی');
                if (onNavigate) onNavigate?.('academy');
              }}
              className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 hover:bg-[#38BDF8]/20 hover:text-[#38BDF8] transition-colors"
            >
              📚 آکادمی
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-[#0F172A] border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              placeholder="سؤال خود را از پرامپتی بپرسید..."
              className="flex-1 rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#38BDF8]"
            />
            <button
              type="submit"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8] text-[#0F172A] hover:bg-[#38BDF8]/90 transition-colors shrink-0"
              aria-label="ارسال پیام"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
