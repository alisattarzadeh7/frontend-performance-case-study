import { useDeferredValue, useMemo, useState } from 'react';

const items = Array.from({ length: 400 }, (_, index) => `Example item ${index + 1}`);

export default function SearchableList() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const matches = useMemo(
    () =>
      items.filter((item) => item.toLowerCase().includes(deferredQuery.toLowerCase())),
    [deferredQuery],
  );

  return (
    <section aria-label="Search example">
      <label htmlFor="item-search">Filter example items</label>
      <input
        id="item-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoComplete="off"
      />
      {query !== deferredQuery && <p role="status">Updating results…</p>}
      <p>{matches.length} matches</p>
      <ul>
        {matches.slice(0, 8).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
