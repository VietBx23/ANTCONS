
'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

type ParallaxBackgroundProps = {
  src: string;
  alt: string;
  className?: string;
  'data-ai-hint'?: string;
};

export function ParallaxBackground({ src, alt, className, 'data-ai-hint': dataAiHint }: ParallaxBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden">
      <motion.div className="relative h-full w-full" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          data-ai-hint={dataAiHint}
          fill
          className={cn('object-cover', className)}
        />
      </motion.div>
    </div>
  );
}

    