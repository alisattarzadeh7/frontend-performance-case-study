import { useState, type ComponentType } from 'react';

export default function DetailsOnDemand() {
  const [Details, setDetails] = useState<ComponentType | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');

  async function showDetails() {
    if (status === 'loading' || status === 'ready') return;
    setStatus('loading');
    try {
      const module = await import('./OptionalDetails');
      setDetails(() => module.default);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section aria-label="Optional details example">
      <button type="button" onClick={showDetails} disabled={status === 'loading'}>
        {status === 'loading' ? 'Loading details…' : 'Show details'}
      </button>
      {status === 'error' && <p role="alert">Could not load details. Try again.</p>}
      {Details && <Details />}
    </section>
  );
}
