import { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import type { LiveOrderItem } from '../types';

interface LiveOrderNoticeProps {
  orders: LiveOrderItem[];
  onOrderClick: () => void;
}

export function LiveOrderNotice({ orders, onOrderClick }: LiveOrderNoticeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (orders.length === 0 || dismissed) return;

    const showInterval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % orders.length);
    }, 10000);

    return () => window.clearInterval(showInterval);
  }, [orders.length, dismissed]);

  useEffect(() => {
    if (orders[0]?.isUserBooking) {
      setActiveIndex(0);
      setDismissed(false);
    }
  }, [orders]);

  const currentOrder = orders[activeIndex];

  if (!currentOrder || dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="live-order-notice"
      className="border-b border-[#1B4B1F]/40 bg-[#1B4B1F] text-white"
    >
      <div className="mx-auto flex min-h-9 max-w-6xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
        <button
          type="button"
          key={`${currentOrder.id}-${activeIndex}`}
          onClick={onOrderClick}
          className="animate-notice-enter flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left text-xs leading-snug hover:text-[#D5ECD6]"
        >
          <Bell className="h-3.5 w-3.5 shrink-0 text-[#A5D6A7]" aria-hidden="true" />
          <span className="truncate">
            <strong className="font-semibold text-white">Order masuk</strong>{' '}
            <span className="font-semibold tabular-nums text-[#A5D6A7]">
              {currentOrder.maskedPhone}
            </span>{' '}
            <span className="text-white/90">
              · {currentOrder.serviceName} ({currentOrder.duration} mnt)
            </span>
            <span className="hidden text-white/75 sm:inline">
              {' '}
              · {currentOrder.country} · {currentOrder.modeLabel} · {currentOrder.timeAgo}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Tutup notifikasi pesanan"
          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
