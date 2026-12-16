export interface UserProfile {
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  field: string; // e.g. طراحی گرافیک, عکاسی دیجیتال, تولید محتوا تجاری
  goal: string; // e.g. کسب درآمد دلاری, یادگیری ابزار هوش مصنوعی, برندسازی
  status: 'active' | 'suspended';
  plan?: string;
}

export interface PromptItem {
  id: string;
  originalText: string;
  optimizedPrompt: string;
  imageUrl: string;
  tags: string[];
  created_at?: string;
  actor_id?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  progress: number; // 0 to 100
  lessonsCount: number;
  category: string;
}

export interface OrderItem {
  id: string;
  userEmail: string;
  planName: string;
  price: string;
  status: 'pending' | 'approved' | 'rejected';
  note?: string;
  created_at?: string;
}

export interface SupportFaq {
  id: string;
  question: string;
  answer: string;
  category: string;
}
