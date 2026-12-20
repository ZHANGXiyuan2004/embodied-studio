import type { Metadata } from 'next';
import { Shell } from '@/components/shell';
import { base, studioName, studioEnglishName } from '@/lib/studio';
import { motionVariables } from '@/lib/motion';
import './globals.css';
export const metadata: Metadata = {
  title: {
    default: `${studioName} · ${studioEnglishName}`,
    template: `%s · ${studioName}`,
  },
  description: `${studioName}依托电子科技大学交叉学科协会成立，开展具身智能研究与机器人开发。查看仿真演示、真机测试、原创硬件、工作室活动与开源社区学习资料。`,
  icons: { icon: base + '/icon.png?xingzhi' },
};
// Register before first paint so both cold loads and history restores can pair the two covers.
const projectTransitions = `
  (() => {
    function pair(transition, activation, incoming) {
      const destination = activation?.entry?.url;
      const peerURL = incoming ? activation?.from?.url : destination;
      if (!transition || !destination || !peerURL) return;
      const peer = new URL(peerURL);
      if (peer.origin !== location.origin) return;
      const selector = '[data-cover-peer="' + CSS.escape(peer.pathname) + '"]';
      const cover = document.querySelector(selector);
      if (!cover) return;
      const card = cover.closest('.project-card');
      const returning = incoming ? !!card : !card;
      const traversing = activation.navigationType === 'traverse';
      const hash = new URL(destination).hash;
      const projectHash = card ? '#' + card.id : document.querySelector('.project-return')?.hash;
      if (!traversing && (returning ? hash !== projectHash && hash !== '#projects' : !!hash)) return;
      if (incoming) {
        transition.types?.add('project');
        if (returning) transition.types?.add('project-return');
        // Capture the same position the browser will use for the fragment once loading finishes.
        if (returning && !traversing) {
          document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      }
      const bounds = cover.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
      const style = new CSSStyleSheet();
      style.replaceSync(selector + '{ view-transition-name: project-cover }');
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, style];
      transition.finished.then(() => {
        document.adoptedStyleSheets = document.adoptedStyleSheets.filter(sheet => sheet !== style);
      });
    }
    addEventListener('pageswap', event => {
      pair(event.viewTransition, event.activation, false);
    });
    addEventListener('pagereveal', event => {
      pair(event.viewTransition, window.navigation?.activation, true);
    });
  })();
`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" style={motionVariables}>
      <head>
        {/* Cross-document transitions need the opt-in before the first paint, even on a cold CDN load. */}
        <style>
          {
            '@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }'
          }
        </style>
        <script dangerouslySetInnerHTML={{ __html: projectTransitions }} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          prefetch: [{ where: { selector_matches: '.project-card, .project-return' }, eagerness: 'moderate' }],
        }) }} />
        <link rel="expect" href="#site-footer" blocking="render" />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
