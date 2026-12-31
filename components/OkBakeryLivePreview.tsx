'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, RefreshCw, Search, ShoppingBag } from 'lucide-react';
import type { LiveBakeryProduct } from '@/app/api/ok-bakery-products/route';

type FetchState = 'loading' | 'ready' | 'error';

export default function OkBakeryLivePreview() {
  const [products, setProducts] = useState<LiveBakeryProduct[]>([]);
  const [status, setStatus] = useState<FetchState>('loading');
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState('All');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadCatalog() {
      setStatus('loading');
      try {
        const res = await fetch('/api/ok-bakery-products', {
          cache: 'no-store',
        });
        if (!res.ok) throw new Error('Catalog unavailable');
        const data = (await res.json()) as { products?: LiveBakeryProduct[] };
        if (cancelled) return;
        setProducts(Array.isArray(data.products) ? data.products : []);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    loadCatalog();
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const productTypes = useMemo(() => {
    const types = Array.from(new Set(products.map((p) => p.productType)));
    return ['All', ...types];
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchType =
        activeType === 'All' || item.productType === activeType;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.productType.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [products, query, activeType]);

  return (
    <div className="truenet-browser-scroll flex h-full w-full flex-col overflow-y-auto overflow-x-hidden overscroll-y-auto bg-[#FFFBF7] text-[#2F1B12]">
      {/* Warm OK Bakery Sticky Mini-Header */}
      <div className="sticky top-0 z-10 border-b border-[#EADFD5] bg-[#FFFBF7]/95 px-4 py-3 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5A3222] text-white">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold leading-tight text-[#2F1B12]">
                OK Bakery · Live Storefront
              </p>
              <p className="text-[11px] text-[#7A5C4D]">
                {status === 'ready'
                  ? `${products.length} live products from okbakery.in`
                  : 'Syncing live Shopify catalog'}
              </p>
            </div>
          </div>

          <a
            href="https://okbakery.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#5A3222] px-3 py-1.5 text-[11px] font-medium text-white transition-colors hover:bg-[#432316]"
          >
            Full Store
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Search & Filter Row */}
        {status === 'ready' && products.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <div className="relative min-w-[160px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9B7E6F]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cakes, cookies, bread..."
                aria-label="Search OK Bakery live products"
                className="h-8 w-full rounded-lg border border-[#E6D7C9] bg-white pr-3 pl-8 text-xs text-[#2F1B12] placeholder:text-[#9B7E6F] focus:border-[#5A3222] focus:outline-none focus:ring-2 focus:ring-[#5A3222]/15"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {productTypes.map((type) => {
                const active = activeType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveType(type)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-[#5A3222] text-white'
                        : 'border border-[#E6D7C9] bg-white text-[#6A4D3E] hover:border-[#5A3222]/40'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Body Content */}
      <div className="flex-1 p-4">
        {status === 'loading' && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-[#EADFD5] bg-white"
              >
                <div className="aspect-square animate-pulse bg-[#F2E9DF]" />
                <div className="space-y-2 p-2.5">
                  <div className="h-3 w-3/4 animate-pulse rounded bg-[#F2E9DF]" />
                  <div className="h-2.5 w-1/3 animate-pulse rounded bg-[#F2E9DF]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-xl border border-[#EADFD5] bg-white p-6 text-center">
            <p className="font-display text-base font-bold text-[#2F1B12]">
              Live catalog temporarily unavailable
            </p>
            <p className="mt-1 max-w-xs text-xs text-[#7A5C4D]">
              You can retry loading live items or open OK Bakery directly in a
              new tab.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setRetryCount((c) => c + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D7C9] bg-white px-4 py-1.5 text-xs font-medium text-[#2F1B12] hover:border-[#5A3222]/40"
              >
                <RefreshCw className="h-3 w-3" />
                Retry
              </button>
              <a
                href="https://okbakery.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#5A3222] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#432316]"
              >
                Open okbakery.in
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        )}

        {status === 'ready' && filtered.length === 0 && (
          <div className="rounded-xl border border-[#EADFD5] bg-white p-8 text-center text-xs text-[#7A5C4D]">
            No products matched &ldquo;{query}&rdquo;.
          </div>
        )}

        {status === 'ready' && filtered.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filtered.map((item) => (
              <a
                key={item.id}
                href={`https://okbakery.in/products/${encodeURIComponent(item.handle)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex flex-col overflow-hidden rounded-xl border border-[#EADFD5] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5A3222]/40 hover:shadow-md"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F7EFE7]">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 45vw, 240px"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover/item:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-2.5">
                  <div>
                    <p className="line-clamp-2 text-[11px] font-semibold leading-[1.35] text-[#2F1B12] group-hover/item:text-[#5A3222]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#8E7162]">
                      {item.productType}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-[#5A3222]">
                      {item.price !== null
                        ? `₹${item.price.toFixed(0)}`
                        : 'View item'}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-[#9B7E6F] transition-colors group-hover/item:text-[#5A3222]" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
