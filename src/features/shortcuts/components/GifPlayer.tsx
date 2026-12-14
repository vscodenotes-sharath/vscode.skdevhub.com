
'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GifPlayerProps {
  src: string;
  description: string;
}

type GifStatus = 'loading' | 'ready' | 'error';

export function GifPlayer({
  src,
  description,
}: GifPlayerProps) {
  const [generation, setGeneration] = useState(0);

  return (
    <>
      <div className="demo-toolbar">
        <span>VS Code · Simulated demonstration</span>

        <Button
          type="button"
          onClick={() => setGeneration((n) => n + 1)}
        >
          <Play /> Replay
        </Button>
      </div>

      <GifImage
        key={`${src}-${generation}`}
        src={src}
        description={description}
      />
    </>
  );
}

function GifImage({
  src,
  description,
}: GifPlayerProps) {
  const [status, setStatus] =
    useState<GifStatus>('loading');

  if (status === 'error') {
    return (
      <div className="empty" role="status">
        <strong>Demonstration unavailable</strong>
        <p>Close and reopen or replay to retry.</p>
      </div>
    );
  }

  return (
    <div aria-busy={status === 'loading'}>
      {status === 'loading' && (
        <p role="status" className="muted">
          Loading demonstration…
        </p>
      )}

      {/* Native img is intentional for CDN-hosted animated GIFs. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="demo-img"
        width={960}
        height={500}
        src={src}
        alt={`VS Code demonstration: ${description}`}
        loading="lazy"
        decoding="async"
        data-ready={status === 'ready'}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />
    </div>
  );
}
