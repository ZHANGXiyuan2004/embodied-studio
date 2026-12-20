import { notFound } from 'next/navigation';
import { ActionLink } from '@/components/action-link';
import { ArrowLeft } from '@/components/animate-ui/icons/arrow-left';
import { ExternalLink } from '@/components/animate-ui/icons/external-link';
import { base, projects, projectGroups, collaborate, github } from '@/lib/studio';
import { ProjectImage } from '@/components/project-image';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title, description: project?.content };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const group = projectGroups.find(group => group.projects.includes(p));
  return (
    <main id="main" className="wrap inner-page">
      <ActionLink className="back project-return" href={base + '/#' + p.slug}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span className="link-underline">返回项目展示</span>
      </ActionLink>
      <div className="project-detail-grid">
        <div className="detail-cover" data-cover-peer={base + '/'}>
          {p.adjacent ? <ProjectImage project={p} /> : (
            <a href={base + '/projects/' + p.image.file} aria-label={'查看原图 · ' + p.image.alt}>
              <ProjectImage project={p} />
            </a>
          )}
        </div>
        <div className="detail-info">
          <div className="detail-heading">
            <p className="kicker">{group?.name} · {p.collection} · {p.topic}</p>
            <h1>{p.title}</h1>
          </div>
          <dl className="project-fields">
            {p.members && (
              <>
                <dt>项目人员</dt>
                <dd>{p.members}</dd>
              </>
            )}
            <dt>项目内容</dt>
            <dd>{p.content}</dd>
          </dl>
          <div className="detail-actions">
            <ActionLink className="solid" href={collaborate(p.title)}>
              <span className="link-underline">交流想法</span> <ExternalLink size={15} aria-hidden="true" />
            </ActionLink>
            {p.links?.map(link => (
              <ActionLink className="text-link link-underline" href={link.href} key={link.href}>
                {link.title} <ExternalLink size={15} aria-hidden="true" />
              </ActionLink>
            ))}
          </div>
        </div>
      </div>
      {p.clips && (
        <div className="media-gallery">
          {p.clips.map(clip => (
            <figure key={clip.file}>
              <video
                controls
                playsInline
                preload="none"
                aria-label={clip.caption}
                poster={base + '/projects/' + clip.poster}
                src={base + '/projects/' + clip.file}
              />
              <figcaption>{clip.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="project-notes">
        <section>
          <h2>实现思路</h2>
          <p>{p.approach}</p>
        </section>
        <section>
          <h2>{p.focusTitle}</h2>
          <p>{p.focus}</p>
        </section>
      </div>
      {p.results && (
        <figure className="project-results">
          <figcaption>{p.title} · 各项成功率</figcaption>
          {p.results.map(({ task, successes, total }) => (
            <div className="result-row" key={task}>
              <span>{task}</span>
              <div className="result-track" aria-hidden="true">
                <div style={{ width: (100 * successes / total) + '%' }} />
              </div>
              <span>{successes} / {total}</span>
              <strong>{100 * successes / total}%</strong>
            </div>
          ))}
        </figure>
      )}
      {p.figures && (
        <div className="media-gallery">
          {p.figures.map(figure => (
            <figure key={figure.file}>
              <a href={figure.href ?? base + '/projects/' + figure.file}>
                <img src={base + '/projects/' + figure.file} alt={figure.alt} />
              </a>
              <figcaption>
                {figure.caption}
                {figure.href && (
                  <ActionLink className="text-link link-underline" href={figure.href}>
                    查看对照录像 <ExternalLink size={14} aria-hidden="true" />
                  </ActionLink>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      <ActionLink className="text-link link-underline media-source" href={github + '/blob/main/docs/MEDIA.md'}>
        影像与数据来源 <ExternalLink size={14} aria-hidden="true" />
      </ActionLink>
    </main>
  );
}
