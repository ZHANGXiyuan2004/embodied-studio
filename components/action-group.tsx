'use client';

import { useState, type ReactNode } from 'react';
import { Highlight, HighlightItem } from './animate-ui/primitives/effects/highlight';
import { controlTransition } from '@/lib/motion';
import { useStudioReducedMotion } from '@/lib/use-reduced-motion';

export { HighlightItem as ActionItem };

function itemAt(target: EventTarget) {
  return target instanceof Element
    ? target.closest<HTMLElement>('[data-highlight]')?.dataset.value
    : undefined;
}

// Keep the surface alive across the gaps between controls. When the pointer
// leaves, return to keyboard focus or the current section.
export function ActionGroup({ className, current, children }: {
  className: string;
  current?: string;
  children: ReactNode;
}) {
  const [pointer, setPointer] = useState<string>();
  const [focus, setFocus] = useState<string>();
  const reduced = useStudioReducedMotion();
  return (
    <Highlight
      mode="parent"
      controlledItems
      click={false}
      value={pointer || focus || current || null}
      className="action-highlight"
      containerClassName="action-group"
      transition={reduced ? { duration: 0 } : controlTransition}
      exitDelay={0}
    >
      <div
        className={className}
        onPointerOver={(event) => {
          if (event.pointerType === 'touch') return;
          const item = itemAt(event.target);
          if (item) setPointer(item);
        }}
        onPointerLeave={() => setPointer(undefined)}
        onPointerCancel={() => setPointer(undefined)}
        onFocus={(event) => {
          if (!event.target.matches(':focus-visible')) return;
          setPointer(undefined);
          setFocus(itemAt(event.target));
        }}
        onBlur={() => setFocus(undefined)}
      >
        {children}
      </div>
    </Highlight>
  );
}
