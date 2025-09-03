// API Konfigürasyonu
export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.finansalyonetim.com',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
} as const;

// Uygulama Sabitleri
export const APP_CONFIG = {
  NAME: 'Finansal Yönetim',
  VERSION: '1.0.0',
  BUILD_NUMBER: '1',
  SUPPORT_EMAIL: 'destek@finansalyonetim.com',
  PRIVACY_POLICY_URL: 'https://finansalyonetim.com/privacy',
  TERMS_URL: 'https://finansalyonetim.com/terms',
} as const;

// Güvenlik Sabitleri
export const SECURITY_CONFIG = {
  ACCESS_TOKEN_EXPIRY: 15 * 60 * 1000, // 15 dakika
  REFRESH_TOKEN_EXPIRY: 7 * 24 * 60 * 60 * 1000, // 7 gün
  BIOMETRIC_TIMEOUT: 5 * 60 * 1000, // 5 dakika
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 dakika
} as const;

// Offline Senkronizasyon Sabitleri
export const SYNC_CONFIG = {
  BATCH_SIZE: 10,
  MAX_RETRIES: 3,
  RETRY_DELAYS: [1000, 2000, 4000], // ms
  SYNC_INTERVAL: 30 * 1000, // 30 saniye
  OFFLINE_QUEUE_LIMIT: 100,
} as const;

// Bildirim Sabitleri
export const NOTIFICATION_CONFIG = {
  CHANNELS: {
    BUDGET: 'budget-alerts',
    INVESTMENT: 'investment-alerts',
    SYSTEM: 'system-notifications',
  },
  QUIET_HOURS: {
    DEFAULT_START: '22:00',
    DEFAULT_END: '08:00',
  },
} as const;

// Para Birimi Sabitleri
export const CURRENCY_CONFIG = {
  TRY: {
    symbol: '₺',
    code: 'TRY',
    name: 'Türk Lirası',
    decimalPlaces: 2,
    format: 'tr-TR',
  },
  USD: {
    symbol: '$',
    code: 'USD',
    name: 'Amerikan Doları',
    decimalPlaces: 2,
    format: 'en-US',
  },
  EUR: {
    symbol: '€',
    code: 'EUR',
    name: 'Euro',
    decimalPlaces: 2,
    format: 'de-DE',
  },
} as const;

// Tarih Formatları
export const DATE_CONFIG = {
  DISPLAY_FORMAT: 'dd.MM.yyyy',
  API_FORMAT: 'yyyy-MM-dd',
  TIME_FORMAT: 'HH:mm',
  DATETIME_FORMAT: 'dd.MM.yyyy HH:mm',
  LOCALE: 'tr-TR',
} as const;

// Hareket Kategorileri
export const MOVEMENT_CATEGORIES = {
  INCOME: [
    { id: 'salary', name: 'Maaş', icon: '💰', color: '#4CAF50' },
    { id: 'bonus', name: 'İkramiye', icon: '🎁', color: '#2196F3' },
    { id: 'investment', name: 'Yatırım Geliri', icon: '📈', color: '#FF9800' },
    { id: 'other_income', name: 'Diğer Gelir', icon: '➕', color: '#9C27B0' },
  ],
  EXPENSE: [
    { id: 'food', name: 'Yemek', icon: '🍽️', color: '#FF5722' },
    { id: 'transport', name: 'Ulaşım', icon: '🚗', color: '#607D8B' },
    { id: 'shopping', name: 'Alışveriş', icon: '🛍️', color: '#E91E63' },
    { id: 'bills', name: 'Faturalar', icon: '📄', color: '#795548' },
    { id: 'entertainment', name: 'Eğlence', icon: '🎬', color: '#9C27B0' },
    { id: 'health', name: 'Sağlık', icon: '🏥', color: '#F44336' },
    { id: 'education', name: 'Eğitim', icon: '📚', color: '#3F51B5' },
    { id: 'other_expense', name: 'Diğer Gider', icon: '➖', color: '#757575' },
  ],
} as const;

// Yatırım Sembolleri
export const INVESTMENT_SYMBOLS = {
  GOLD: {
    XAUUSD: { name: 'Altın (Gram)', unit: 'gram', currency: 'TRY' },
    XAUUSD_OZ: { name: 'Altın (Ons)', unit: 'ons', currency: 'USD' },
  },
  FOREX: {
    USDTRY: { name: 'Dolar/TL', unit: 'TL', currency: 'TRY' },
    EURTRY: { name: 'Euro/TL', unit: 'TL', currency: 'TRY' },
    EURUSD: { name: 'Euro/Dolar', unit: 'USD', currency: 'USD' },
  },
  CRYPTO: {
    BTCUSD: { name: 'Bitcoin', unit: 'BTC', currency: 'USD' },
    ETHUSD: { name: 'Ethereum', unit: 'ETH', currency: 'USD' },
  },
} as const;

// Performans Bütçeleri
export const PERFORMANCE_BUDGETS = {
  APP_LAUNCH: {
    COLD_START: 2000, // 2 saniye
    WARM_START: 1000, // 1 saniye
    HOT_START: 500, // 500 ms
  },
  USER_INTERACTIONS: {
    TOUCH_RESPONSE: 100, // 100 ms
    SCREEN_TRANSITION: 300, // 300 ms
    LIST_SCROLLING: 60, // 60 FPS
  },
  NETWORK_OPERATIONS: {
    API_RESPONSE: 1000, // 1 saniye
    IMAGE_LOAD: 2000, // 2 saniye
    SYNC_PROCESS: 5000, // 5 saniye
  },
  MEMORY_USAGE: {
    PEAK_MEMORY: 200 * 1024 * 1024, // 200 MB
    BACKGROUND: 50 * 1024 * 1024, // 50 MB
  },
} as const;

// Hata Kodları
export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTH_ERROR: 'AUTH_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  OFFLINE_ERROR: 'OFFLINE_ERROR',
  PERMISSION_ERROR: 'PERMISSION_ERROR',
  STORAGE_ERROR: 'STORAGE_ERROR',
  CAMERA_ERROR: 'CAMERA_ERROR',
  OCR_ERROR: 'OCR_ERROR',
} as const;

// Lokalizasyon Anahtarları
export const LOCALIZATION_KEYS = {
  COMMON: {
    SAVE: 'common.save',
    CANCEL: 'common.cancel',
    DELETE: 'common.delete',
    EDIT: 'common.edit',
    ADD: 'common.add',
    LOADING: 'common.loading',
    ERROR: 'common.error',
    SUCCESS: 'common.success',
    CONFIRM: 'common.confirm',
    BACK: 'common.back',
  },
  AUTH: {
    LOGIN: 'auth.login',
    REGISTER: 'auth.register',
    LOGOUT: 'auth.logout',
    EMAIL: 'auth.email',
    PASSWORD: 'auth.password',
    FORGOT_PASSWORD: 'auth.forgotPassword',
    BIOMETRIC_LOGIN: 'auth.biometricLogin',
  },
  MOVEMENTS: {
    TITLE: 'movements.title',
    ADD_MOVEMENT: 'movements.addMovement',
    EDIT_MOVEMENT: 'movements.editMovement',
    DELETE_MOVEMENT: 'movements.deleteMovement',
    AMOUNT: 'movements.amount',
    DESCRIPTION: 'movements.description',
    CATEGORY: 'movements.category',
    DATE: 'movements.date',
    TYPE: 'movements.type',
  },
  BUDGETS: {
    TITLE: 'budgets.title',
    ADD_BUDGET: 'budgets.addBudget',
    EDIT_BUDGET: 'budgets.editBudget',
    DELETE_BUDGET: 'budgets.deleteBudget',
    NAME: 'budgets.name',
    AMOUNT: 'budgets.amount',
    PERIOD: 'budgets.period',
    SPENT: 'budgets.spent',
    REMAINING: 'budgets.remaining',
  },
  INVESTMENTS: {
    TITLE: 'investments.title',
    ADD_INVESTMENT: 'investments.addInvestment',
    EDIT_INVESTMENT: 'investments.editInvestment',
    DELETE_INVESTMENT: 'investments.deleteInvestment',
    SYMBOL: 'investments.symbol',
    AMOUNT: 'investments.amount',
    PURCHASE_PRICE: 'investments.purchasePrice',
    CURRENT_PRICE: 'investments.currentPrice',
    PROFIT_LOSS: 'investments.profitLoss',
  },
} as const;

// Tema Renkleri
export const THEME_COLORS = {
  LIGHT: {
    primary: '#2196F3',
    secondary: '#FF9800',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3',
    background: '#FFFFFF',
    surface: '#F5F5F5',
    text: '#212121',
    textSecondary: '#757575',
    border: '#E0E0E0',
    divider: '#BDBDBD',
  },
  DARK: {
    primary: '#90CAF9',
    secondary: '#FFB74D',
    success: '#81C784',
    warning: '#FFB74D',
    error: '#E57373',
    info: '#90CAF9',
    background: '#121212',
    surface: '#1E1E1E',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#333333',
    divider: '#424242',
  },
} as const;
