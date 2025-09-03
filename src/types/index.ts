// Kullanıcı Tipleri
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name: string;
  phone?: string;
  avatarUrl?: string;
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  language: 'tr' | 'en';
  currency: 'TRY' | 'USD' | 'EUR';
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationPreferences;
  biometricEnabled: boolean;
}

export interface NotificationPreferences {
  budgetAlerts: boolean;
  investmentAlerts: boolean;
  systemNotifications: boolean;
  quietHours: {
    enabled: boolean;
    start: string; // HH:mm format
    end: string; // HH:mm format
  };
}

// Finansal Hareket Tipleri
export interface Movement {
  id: string;
  userId: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  type: 'income' | 'expense';
  syncStatus: 'pending' | 'synced' | 'failed';
  serverId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MovementCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: 'income' | 'expense';
}

// Bütçe Tipleri
export interface Budget {
  id: string;
  userId: string;
  name: string;
  amount: number;
  spent: number;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  categories: string[];
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

// Yatırım Tipleri
export interface Investment {
  id: string;
  userId: string;
  symbol: string;
  amount: number;
  purchasePrice: number;
  currentPrice: number;
  purchaseDate: string;
  type: 'gold' | 'forex' | 'crypto' | 'stock';
  syncStatus: 'pending' | 'synced' | 'failed';
  serverId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvestmentAlert {
  id: string;
  userId: string;
  investmentId: string;
  type: 'above' | 'below';
  threshold: number;
  enabled: boolean;
  createdAt: string;
}

export interface PriceSnapshot {
  id: string;
  symbol: string;
  price: number;
  currency: string;
  timestamp: string;
  source: string;
}

// OCR ve Dosya Tipleri
export interface UploadQueue {
  id: string;
  userId: string;
  filePath: string;
  fileType: string;
  fileSize: number;
  ocrStatus: 'pending' | 'processing' | 'completed' | 'failed';
  retryCount: number;
  maxRetries: number;
  createdAt: string;
}

export interface OCRResult {
  id: string;
  uploadId: string;
  amount: number;
  description: string;
  date: string;
  merchant: string;
  confidence: number;
  rawText: string;
  createdAt: string;
}

// API ve Ağ Tipleri
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiError {
  error: string;
  code: string;
  details?: any;
  validationErrors?: string[];
}

// Navigasyon Tipleri
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Movements: undefined;
  Budgets: undefined;
  Investments: undefined;
  Profile: undefined;
};

export type MovementStackParamList = {
  MovementList: undefined;
  MovementDetail: { id: string };
  AddMovement: undefined;
  EditMovement: { id: string };
  AddReceipt: undefined;
};

// Uygulama Durumu Tipleri
export interface AppState {
  isOnline: boolean;
  isAuthenticated: boolean;
  user: User | null;
  theme: 'light' | 'dark' | 'system';
  language: 'tr' | 'en';
  biometricEnabled: boolean;
  lastSync: string | null;
  pendingSyncCount: number;
}

// Güvenlik Tipleri
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}

export interface SecurityEvent {
  id: string;
  userId: string;
  type: 'login' | 'logout' | 'password_change' | 'permission_change';
  ipAddress?: string;
  userAgent?: string;
  location?: string;
  timestamp: string;
}

// Bildirim Tipleri
export interface PushNotification {
  id: string;
  title: string;
  body: string;
  data?: any;
  category: 'budget' | 'investment' | 'system';
  timestamp: string;
  read: boolean;
}

// Offline Senkronizasyon Tipleri
export interface SyncQueue {
  id: string;
  userId: string;
  operation: 'create' | 'update' | 'delete';
  entityType: 'movement' | 'budget' | 'investment';
  entityId: string;
  data: any;
  priority: 'critical' | 'high' | 'normal' | 'low';
  retryCount: number;
  maxRetries: number;
  createdAt: string;
  lastAttempt?: string;
}
