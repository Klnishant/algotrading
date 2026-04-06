import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency = '₹'): string {
  if (Math.abs(value) >= 10000000) {
    return `${currency}${(value / 10000000).toFixed(2)}Cr`;
  }
  if (Math.abs(value) >= 100000) {
    return `${currency}${(value / 100000).toFixed(2)}L`;
  }
  if (Math.abs(value) >= 1000) {
    return `${currency}${(value / 1000).toFixed(1)}K`;
  }
  return `${currency}${value.toFixed(2)}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value);
}

export function formatPercent(value: number, decimals = 2): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(dateString: string): string {
  return new Date(dateString).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatDateTime(dateString: string): string {
  return `${formatDate(dateString)} ${formatTime(dateString)}`;
}

export function timeAgo(dateString: string): string {
  const diff = Date.now() - new Date(dateString).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    active: 'badge-active',
    approved: 'badge-active',
    filled: 'badge-active',
    connected: 'badge-active',
    pending: 'badge-pending',
    placed: 'badge-pending',
    under_review: 'badge-pending',
    draft: 'badge-neutral',
    paused: 'badge-neutral',
    disconnected: 'badge-neutral',
    cancelled: 'badge-neutral',
    error: 'badge-error',
    rejected: 'badge-error',
    suspended: 'badge-error',
    info: 'badge-info',
  };
  return map[status] ?? 'badge-neutral';
}

export function getPnlClass(value: number): string {
  return value >= 0 ? 'text-positive' : 'text-negative';
}

export function maskApiKey(key: string): string {
  if (key.length <= 8) return '••••••••';
  return key.slice(0, 4) + '•'.repeat(key.length - 8) + key.slice(-4);
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
