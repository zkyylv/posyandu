export type Role = 'kader' | 'dokter' | 'orangtua' | 'admin';
export type NutritionStatus = 'normal' | 'kurang' | 'stunting' | 'wasting';
export type DokterSpesialis = 'umum' | 'anak' | 'gizi' | 'bidan';
export type AccountStatus = 'aktif' | 'nonaktif' | 'pending';

export interface User {
  id: string;
  name: string;
  role: Role;
  posyandu?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  nip?: string;
  puskesmas?: string;
  wilayah?: string;
  childrenIds?: string[];
  spesialis?: string;
}

export interface AdminKader {
  id: string;
  name: string;
  nip: string;
  nik: string;
  phone: string;
  email: string;
  posyandu: string;
  rw: string;
  wilayah: string;
  status: AccountStatus;
  joinDate: string;
  totalInput: number;
  lastActive: string;
  password?: string; // hashed in prod
}

export interface AdminDokter {
  id: string;
  name: string;
  nip: string;
  str: string;
  sip: string;
  phone: string;
  email: string;
  spesialis: string;
  puskesmas: string;
  status: AccountStatus;
  joinDate: string;
  totalValidasi: number;
  lastActive: string;
  password?: string;
}

export interface Posyandu {
  id: string;
  name: string;
  rw: string;
  kelurahan: string;
  kecamatan: string;
  koordinat?: { lat: number; lng: number };
  kaderId?: string;
  kaderName?: string;
  totalBalita: number;
  jadwal: string;
  status: 'aktif' | 'nonaktif';
}

export interface Child {
  id: string;
  name: string;
  nik: string;
  birthDate: string;
  age: number;
  gender: 'L' | 'P';
  parentName: string;
  parentId?: string;
  posyandu: string;
  rw: string;
  lastMeasurement?: Measurement;
  status: NutritionStatus;
  birthWeight?: number;
  birthHeight?: number;
}

export interface Measurement {
  id: string;
  childId: string;
  date: string;
  weight: number;
  height: number;
  status: NutritionStatus;
  zScoreWeight?: number;
  zScoreHeight?: number;
  kaderName: string;
  validated: boolean;
  aiRecommendation?: string;
  doctorNotes?: string;
}

export interface MealPlan {
  id: string;
  childId: string;
  date: string;
  breakfast: Recipe;
  lunch: Recipe;
  dinner: Recipe;
  snacks: Recipe[];
  approvedBy?: string;
  approvedAt?: string;
  status: 'draft' | 'approved';
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: Ingredient[];
  instructions: string;
  nutritionInfo: { calories: number; protein: number; carbs: number; fat: number };
  cookTime: number;
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

export interface DashboardStats {
  totalChildren: number;
  measured: number;
  stunting: number;
  normal: number;
  kurang: number;
  pendingValidation: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  content: string;
  type: 'text' | 'image' | 'file' | 'system';
  timestamp: string;
  read: boolean;
  attachment?: { name: string; url: string; type: string };
}

export interface Conversation {
  id: string;
  parentId: string;
  parentName: string;
  childId: string;
  childName: string;
  dokterId: string;
  dokterName: string;
  dokterSpesialis?: string;
  lastMessage?: ChatMessage;
  unreadCount: number;
  status: 'active' | 'closed';
  createdAt: string;
}
