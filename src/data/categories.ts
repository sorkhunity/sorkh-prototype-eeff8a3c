export const CATEGORY_MAP: Record<string, string> = {
  ai_tools: 'هوش مصنوعی',
  monetization: 'کسب درآمد',
  commercial_graphics: 'گرافیک تجاری',
  general: 'عمومی',
  subscription: 'خرید و اشتراک',
  commerce: 'تجارت',
  interior: 'معماری داخلی',
  minimal: 'مینیمال',
  travel: 'سفر',
  nature: 'طبیعت',
  photography: 'عکاسی',
  startup: 'استارتاپ',
  digital: 'دیجیتال',
  design: 'طراحی',
  cafe: 'کافه و رستوران',
  advertising: 'تبلیغاتی',
  product: 'محصول'
};

export const getCategoryLabel = (key: string) => CATEGORY_MAP[key] || key;
