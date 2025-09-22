
'use client';

import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

type ParallaxBackgroundProps = HTMLAttributes<HTMLDivElement> & {
  src: string;
  'data-ai-hint'?: string;
};

export function ParallaxBackground({ src, alt, className, 'data-ai-hint': dataAiHint, ...props }: ParallaxBackgroundProps) {
  const style: React.CSSProperties = {
    backgroundImage: `url(${src})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  };

  return (
    <div
      className={cn('relative h-96 w-full', className)}
      style={style}
      role="img"
      aria-label={alt}
      data-ai-hint={dataAiHint}
      {...props}
    >
       <div className="absolute inset-0 bg-background/50" />
    </div>
  );
}

    
