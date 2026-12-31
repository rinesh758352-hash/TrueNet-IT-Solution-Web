import { NextResponse } from 'next/server';

export type LiveBakeryProduct = {
  id: number;
  title: string;
  handle: string;
  productType: string;
  price: number | null;
  imageUrl: string;
};

type ShopifyProductRaw = {
  id?: unknown;
  title?: unknown;
  handle?: unknown;
  product_type?: unknown;
  variants?: Array<{ price?: unknown }>;
  images?: Array<{ src?: unknown }>;
};

const UPSTREAM_URL = 'https://okbakery.in/products.json?limit=24';

function isAllowedShopifyImage(src: string): boolean {
  try {
    const parsed = new URL(src);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'cdn.shopify.com' ||
        parsed.hostname === 'okbakery.in' ||
        parsed.hostname.endsWith('.shopify.com'))
    );
  } catch {
    return false;
  }
}

export async function GET() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(UPSTREAM_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'TrueNet-Portfolio-Preview/1.0',
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Could not reach OK Bakery storefront right now.' },
        { status: 502 }
      );
    }

    const payload = (await res.json()) as { products?: ShopifyProductRaw[] };
    const rawList = Array.isArray(payload?.products) ? payload.products : [];

    const products: LiveBakeryProduct[] = rawList
      .map((item) => {
        const id = typeof item.id === 'number' ? item.id : NaN;
        const title =
          typeof item.title === 'string' ? item.title.trim() : '';
        const handle =
          typeof item.handle === 'string' ? item.handle.trim() : '';
        const rawType =
          typeof item.product_type === 'string'
            ? item.product_type.trim()
            : '';
        const rawPrice = item.variants?.[0]?.price;
        const parsedPrice =
          typeof rawPrice === 'string' || typeof rawPrice === 'number'
            ? Number.parseFloat(String(rawPrice))
            : NaN;
        const rawImage = item.images?.[0]?.src;
        const imageUrl =
          typeof rawImage === 'string' ? rawImage.trim() : '';

        if (
          !Number.isFinite(id) ||
          !title ||
          !handle ||
          !/^[a-z0-9-]+$/i.test(handle) ||
          !imageUrl ||
          !isAllowedShopifyImage(imageUrl)
        ) {
          return null;
        }

        return {
          id,
          title,
          handle,
          productType: rawType || 'Bakery Specials',
          price: Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
          imageUrl,
        } satisfies LiveBakeryProduct;
      })
      .filter((item): item is LiveBakeryProduct => item !== null)
      .sort((a, b) => {
        // Show priced items first for a cleaner shopping experience
        if (a.price !== null && b.price === null) return -1;
        if (a.price === null && b.price !== null) return 1;
        return 0;
      });

    return NextResponse.json(
      { products },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: 'OK Bakery live catalog took too long to respond.' },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
