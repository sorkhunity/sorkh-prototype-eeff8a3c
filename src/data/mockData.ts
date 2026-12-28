import { PromptItem, CourseItem, SupportFaq } from '../types';

export const MOCK_PROMPTS: PromptItem[] = [
  {
    id: 'p-1',
    originalText: 'یک طراحی مینیمال و شیک از یک بوتیک لباس فروشی در خیابان ولیعصر تهران با نورپردازی نئونی',
    optimizedPrompt: 'Minimalist luxury fashion boutique interior in Tehran, warm wooden shelves, elegant clothing displays, soft neon amber accent lighting, architectural digest style, photorealistic 8k, cinematic composition --ar 16:9 --v 6.0',
    imageUrl: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    tags: ['commerce', 'interior', 'minimal'],
  },
  {
    id: 'p-2',
    originalText: 'تصویر منظره زیبا از کوه‌های دماوند در پاییز با گردشگران و طبیعت بکر',
    optimizedPrompt: 'Breathtaking autumn view of Mount Damavand peak in Iran, golden yellow foliage, adventurous hikers with backpacks in the foreground, crisp morning mist, dramatic cinematic lighting, National Geographic style --ar 16:9 --v 6.0',
    imageUrl: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    tags: ['travel', 'nature', 'photography'],
  },
  {
    id: 'p-3',
    originalText: 'یک فضای کار اشتراکی مدرن با طراحان گرافیک و لپ‌تاپ‌های مک‌بوک',
    optimizedPrompt: 'Modern vibrant coworking space in Tehran, diverse creative professionals collaborating around wooden desks, warm ambient lighting, sleek monitors and laptops, interior plant styling, professional corporate photography --ar 16:9 --v 6.0',
    imageUrl: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    tags: ['startup', 'digital', 'design'],
  },
  {
    id: 'p-4',
    originalText: 'عکاسی تبلیغاتی از نوشیدنی قهوه سرد دم با یخ در کافه مدرن',
    optimizedPrompt: 'Commercial product photography of iced craft coffee in a tall crystal glass, coffee beans scattered on dark slate table, dramatic side lighting, macro detail, condensation droplets, luxury cafe atmosphere --ar 4:5 --v 6.0',
    imageUrl: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    tags: ['cafe_restaurant', 'commercial', 'product'],
  },
];

export const MOCK_COURSES: CourseItem[] = [
  {
    id: 'c-1',
    title: 'استاد پرامپت‌نویسی پیشرفته برای Midjourney v6',
    description: 'یادگیری تکنیک‌های فشرده‌سازی کلمات کلیدی، تعیین زاویه دوربین، نسبت ابعاد و استایل‌های هنری تجاری.',
    coverImage: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    progress: 75,
    lessonsCount: 12,
    category: 'ai_prompt',
  },
  {
    id: 'c-2',
    title: 'کسب درآمد دلاری از فروش طرح‌های گرافیکی هوش مصنوعی',
    description: 'مسیر گام‌به‌گام از ساخت استیکر و تی‌شرت تا فروش در استوک‌های جهانی و مارکت‌پیس‌ها.',
    coverImage: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    progress: 30,
    lessonsCount: 8,
    category: 'monetization',
  },
  {
    id: 'c-3',
    title: 'طراحی موکاپ و استودیو عکاسی مجازی محصولات تجاری',
    description: 'چگونه بدون داشتن استودیوی فیزیکی، عکس‌های کاتالوگ خیره‌کننده برای محصولات خود بسازیم.',
    coverImage: '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg',
    progress: 10,
    lessonsCount: 10,
    category: 'commercial_graphics',
  },
];

export const MOCK_FAQS: SupportFaq[] = [
  {
    id: 'f-1',
    question: 'پرامپت پارادایس دقیقاً چطور کار می‌کند؟',
    answer: 'شما ایده‌ی ساده خود را به زبان فارسی یا انگلیسی می‌نویسید. موتور هوش مصنوعی ما آن را به یک پرامپت فوق‌العاده حرفه‌ای و بهینه برای ابزارهای تولید تصویر تبدیل کرده و همزمان خروجی بصری خیره‌کننده‌ای به شما تحویل می‌دهد.',
    category: 'general',
  },
  {
    id: 'f-2',
    question: 'چگونه می‌توانم اشتراک هفتگی یا ماهانه را خریداری کنم؟',
    answer: 'از بخش قیمت‌گذاری، پلن مورد نظر خود را انتخاب کرده و درخواست خرید را ثبت کنید. مدیر پلتفرم درخواست شما را در سریع‌ترین زمان بررسی و تایید خواهد کرد.',
    category: 'subscription',
  },
  {
    id: 'f-3',
    question: 'آیا برای استفاده نیاز به دانش فنی انگلیسی دارم؟',
    answer: 'خیر! هدف اصلی پرامپت پارادایس همین است؛ شما ایده‌تان را به زبان ساده می‌گویید و موتور تخصصی ما تمام اصطلاحات فنی انگلیسی تصویرساز را اعمال می‌کند.',
    category: 'studio',
  },
];

export const TAG_LABELS: Record<string, string> = {
  commerce: 'تجارت',
  interior: 'معماری داخلی',
  minimal: 'مینیمال',
  travel: 'سفر',
  nature: 'طبیعت',
  photography: 'عکاسی',
  startup: 'استارتاپ',
  digital: 'دیجیتال',
  design: 'طراحی',
  cafe_restaurant: 'کافه و رستوران',
  commercial: 'تبلیغاتی',
  product: 'محصول',
};

export const CATEGORY_LABELS: Record<string, string> = {
  ai_prompt: 'هوش مصنوعی',
  monetization: 'کسب درآمد',
  commercial_graphics: 'گرافیک تجاری',
  general: 'عمومی',
  subscription: 'خرید و اشتراک',
  studio: 'استودیو',
};

export const DEFAULT_PROMPTS = MOCK_PROMPTS;
export const DEFAULT_COURSES = MOCK_COURSES;
export const DEFAULT_FAQS = MOCK_FAQS;
