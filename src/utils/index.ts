import { CURRENCY_CONFIG, DATE_CONFIG } from '../constants';

// Para Birimi Formatları
export const formatCurrency = (
  amount: number,
  currency: keyof typeof CURRENCY_CONFIG = 'TRY',
  locale: string = 'tr-TR'
): string => {
  const currencyConfig = CURRENCY_CONFIG[currency];
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyConfig.code,
    minimumFractionDigits: currencyConfig.decimalPlaces,
    maximumFractionDigits: currencyConfig.decimalPlaces,
  }).format(amount);
};

export const formatCurrencyCompact = (
  amount: number,
  currency: keyof typeof CURRENCY_CONFIG = 'TRY',
  locale: string = 'tr-TR'
): string => {
  const currencyConfig = CURRENCY_CONFIG[currency];
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyConfig.code,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);
};

// Tarih Formatları
export const formatDate = (
  date: string | Date,
  format: 'display' | 'api' | 'time' | 'datetime' = 'display'
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  switch (format) {
    case 'display':
      return dateObj.toLocaleDateString(DATE_CONFIG.LOCALE, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    case 'api':
      return dateObj.toISOString().split('T')[0];
    case 'time':
      return dateObj.toLocaleTimeString(DATE_CONFIG.LOCALE, {
        hour: '2-digit',
        minute: '2-digit',
      });
    case 'datetime':
      return dateObj.toLocaleString(DATE_CONFIG.LOCALE, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    default:
      return dateObj.toLocaleDateString(DATE_CONFIG.LOCALE);
  }
};

export const formatRelativeDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - dateObj.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Bugün';
  if (diffDays === 1) return 'Dün';
  if (diffDays < 7) return `${diffDays} gün önce`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} hafta önce`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} ay önce`;
  return `${Math.floor(diffDays / 365)} yıl önce`;
};

// Sayı Formatları
export const formatNumber = (
  number: number,
  locale: string = 'tr-TR',
  options?: Intl.NumberFormatOptions
): string => {
  return new Intl.NumberFormat(locale, options).format(number);
};

export const formatPercentage = (
  value: number,
  locale: string = 'tr-TR',
  decimals: number = 2
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
};

// Yüzde Hesaplamaları
export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return (value / total) * 100;
};

export const calculatePercentageChange = (
  oldValue: number,
  newValue: number
): number => {
  if (oldValue === 0) return newValue > 0 ? 100 : 0;
  return ((newValue - oldValue) / oldValue) * 100;
};

// Kar/Zarar Hesaplamaları
export const calculateProfitLoss = (
  purchasePrice: number,
  currentPrice: number,
  amount: number
): {
  absolute: number;
  percentage: number;
  isProfit: boolean;
} => {
  const absolute = (currentPrice - purchasePrice) * amount;
  const percentage = calculatePercentageChange(purchasePrice, currentPrice);
  
  return {
    absolute,
    percentage,
    isProfit: absolute > 0,
  };
};

// Tarih Hesaplamaları
export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const addMonths = (date: Date, months: number): Date => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
};

export const addYears = (date: Date, years: number): Date => {
  const result = new Date(date);
  result.setFullYear(result.getFullYear() + years);
  return result;
};

export const getMonthStart = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

export const getMonthEnd = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

export const getWeekStart = (date: Date): Date => {
  const result = new Date(date);
  const day = result.getDay();
  const diff = result.getDate() - day + (day === 0 ? -6 : 1);
  result.setDate(diff);
  return result;
};

export const getWeekEnd = (date: Date): Date => {
  const result = getWeekStart(date);
  result.setDate(result.getDate() + 6);
  return result;
};

// Dizi İşlemleri
export const groupBy = <T, K extends string>(
  array: T[],
  key: (item: T) => K
): Record<K, T[]> => {
  return array.reduce((groups, item) => {
    const groupKey = key(item);
    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(item);
    return groups;
  }, {} as Record<K, T[]>);
};

export const sumBy = <T>(
  array: T[],
  key: (item: T) => number
): number => {
  return array.reduce((sum, item) => sum + key(item), 0);
};

export const averageBy = <T>(
  array: T[],
  key: (item: T) => number
): number => {
  if (array.length === 0) return 0;
  return sumBy(array, key) / array.length;
};

// Validasyon Fonksiyonları
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password: string): boolean => {
  // En az 8 karakter, 1 büyük harf, 1 küçük harf, 1 rakam
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const isValidAmount = (amount: number): boolean => {
  return amount > 0 && amount <= 999999999.99;
};

// Güvenlik Fonksiyonları
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

// Ağ Durumu
export const isOnline = (): boolean => {
  return navigator.onLine !== undefined ? navigator.onLine : true;
};

// Dosya Boyutu Formatı
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Renk İşlemleri
export const hexToRgba = (hex: string, alpha: number = 1): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const lightenColor = (hex: string, percent: number): string => {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  
  return '#' + (
    0x1000000 +
    (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255)
  ).toString(16).slice(1);
};

// Debounce Fonksiyonu
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle Fonksiyonu
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Async Retry Fonksiyonu
export const retry = async <T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return retry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};
