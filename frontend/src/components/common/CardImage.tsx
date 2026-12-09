import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface CardImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  eager?: boolean;
  compact?: boolean;
}

export function CardImage({
  src,
  alt,
  className = '',
  eager = false,
  compact = false,
}: CardImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  return (
    <div
      className={`relative grid aspect-[5/7] w-full place-items-center overflow-hidden rounded-control bg-muted-surface ${className}`}
    >
      {src && failedSource !== src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailedSource(src)}
          className="absolute inset-0 size-full object-contain"
        />
      ) : (
        <span className="grid justify-items-center gap-2 p-2 text-center text-xs text-muted">
          <ImageOff aria-hidden="true" size={20} />
          <span className={compact ? 'sr-only' : undefined}>Imagen no disponible</span>
        </span>
      )}
    </div>
  );
}
