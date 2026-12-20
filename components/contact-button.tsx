'use client';

import { useEffect, useRef, useState, type Ref } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { controlTransition } from '@/lib/motion';
import { useStudioReducedMotion } from '@/lib/use-reduced-motion';
import { wechatId } from '@/lib/studio';
import { Button } from './animate-ui/primitives/buttons/button';
import { Copy } from './animate-ui/icons/copy';
import { Check } from './animate-ui/icons/check';

const copyConfirmation = '已复制微信号';

export function ContactButton({ label = '联系我们', ...props }: {
  label?: string;
  ref?: Ref<HTMLButtonElement>;
}) {
  const reduced = useStudioReducedMotion();
  const [result, setResult] = useState<'idle' | 'copied' | 'manual'>('idle');
  const manual = useRef<HTMLInputElement>(null);
  const reset = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);
  useEffect(() => {
    if (result === 'manual') {
      manual.current?.focus();
      manual.current?.select();
    }
  }, [result]);

  async function copyWeChat() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(wechatId);
      setResult('copied');
      reset.current = setTimeout(() => setResult('idle'), 2200);
    } catch {
      setResult('manual');
      manual.current?.select();
    }
  }
  return (
    <>
      <Button
        {...props}
        type="button"
        className="hero-action contact-button"
        data-copied={result === 'copied' || undefined}
        hoverScale={1}
        tapScale={1}
        aria-label={label}
        onClick={copyWeChat}
      >
        <span className="action-label link-underline">
          {result === 'copied' ? copyConfirmation : label}
          <span className="copy-symbol" aria-hidden="true">
            <AnimatePresence initial={false}>
              <motion.span
                key={result === 'copied' ? 'check' : 'copy'}
                initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
                transition={reduced ? { duration: 0 } : controlTransition}
              >
                {result === 'copied' ? <Check size={16} /> : <Copy size={16} />}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
      </Button>
      <span className="sr-only" role="status">
        {result === 'copied' ? copyConfirmation : ''}
      </span>
      {result === 'manual' && (
        <label className="manual-contact">
          请手动复制微信号
          <input
            ref={manual}
            readOnly
            value={wechatId}
            onFocus={(e) => e.currentTarget.select()}
          />
        </label>
      )}
      <noscript>
        <span className="manual-contact">微信号 {wechatId}</span>
      </noscript>
    </>
  );
}
