import { ActionLink } from '@/components/action-link';
import { ArrowRight } from '@/components/animate-ui/icons/arrow-right';
import { base } from '@/lib/studio';

export default function NotFound() {
  return (
    <main id="main" className="wrap inner-page">
      <div className="detail-heading">
        <p className="kicker">404</p>
        <h1>找不到这个页面</h1>
        <p>可以从项目展示继续浏览工作室的任务演示和自主开发项目。</p>
      </div>
      <div className="detail-actions">
        <ActionLink className="text-link link-underline" href={base + '/#demo'}>
          Demo 任务演示 <ArrowRight size={16} aria-hidden="true" />
        </ActionLink>
        <ActionLink className="text-link link-underline" href={base + '/#diy'}>
          DIY 自主开发 <ArrowRight size={16} aria-hidden="true" />
        </ActionLink>
      </div>
    </main>
  );
}
