'use client';

import { useEffect, useRef, useState } from 'react';
import { wechatId } from '@/lib/studio';
import { Button } from './animate-ui/primitives/buttons/button';
import { Copy } from './animate-ui/icons/copy';
import { Check } from './animate-ui/icons/check';

const copyConfirmation = '已复制微信号';

export function ContactButton({ label = '联系我们' }: { label?: string }) {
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
        type="button"
        className="lift-action hero-action contact-button"
        hoverScale={1}
        tapScale={1}
        aria-label={label}
        onClick={copyWeChat}
      >
        <span className="action-label link-underline">
          {result === 'copied' ? copyConfirmation : label}
          {result === 'copied' ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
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
