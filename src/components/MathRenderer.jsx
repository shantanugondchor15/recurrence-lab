import React, { useEffect, useRef } from 'react';
import katex from 'katex';

export default function MathRenderer({ math, block = false, className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        katex.render(math, containerRef.current, {
          displayMode: block,
          throwOnError: false,
          output: 'html'
        });
      } catch (e) {
        console.error("KaTeX error:", e);
        containerRef.current.innerText = math;
      }
    }
  }, [math, block]);

  return (
    <span
      ref={containerRef}
      className={`inline-block font-serif ${block ? 'my-2 block text-center' : ''} ${className}`}
    />
  );
}
