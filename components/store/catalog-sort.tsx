'use client';

import {usePathname, useRouter, useSearchParams} from 'next/navigation';

export function CatalogSort({value}: {value?: string}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  function changeSort(sort: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (sort) params.set('sort', sort);
    else params.delete('sort');

    params.delete('page');
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return <select value={value ?? ''} onChange={(event) => changeSort(event.target.value)} className="rounded-xl border px-3 py-2 text-sm" aria-label="Sort products">
    <option value="">Newest</option>
    <option value="price-asc">Price: low to high</option>
    <option value="price-desc">Price: high to low</option>
  </select>;
}
