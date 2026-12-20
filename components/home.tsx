'use client';

import { Accordion } from 'radix-ui';
import { ActionGroup, ActionItem } from './action-group';
import { ActionLink } from './action-link';
import { ArrowRight } from './animate-ui/icons/arrow-right';
import { ExternalLink } from './animate-ui/icons/external-link';
import { ClipboardList } from './animate-ui/icons/clipboard-list';
import { Layers } from './animate-ui/icons/layers';
import { UsersRound } from './animate-ui/icons/users-round';
import { ChevronDown } from './animate-ui/icons/chevron-down';
import { useStudioReducedMotion } from '@/lib/use-reduced-motion';
import { SplittingText } from './animate-ui/primitives/texts/splitting';
import { Reveal } from './shell';
import { ContactButton } from './contact-button';
import { ArmScene } from './arm-scene';
import { ProjectImage } from './project-image';
import { revealTransition } from '@/lib/motion';
import {
  base,
  projectGroups,
  outputs,
  partners,
  events,
  associationUrl,
  studioName,
  studioEnglishName,
  ideasFeed,
  type DirectoryEntry,
  type Project,
} from '@/lib/studio';

const outputIcons = {
  guide: ClipboardList,
  library: Layers,
  digest: UsersRound,
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <ActionLink
      className="project-card"
      id={project.slug}
      href={base + '/projects/' + project.slug + '/'}
      aria-labelledby={project.slug + '-title'}
    >
      <div
        className="card-visual"
        data-cover-peer={base + '/projects/' + project.slug + '/'}
      >
        <ProjectImage project={project} />
      </div>
      <div className="card-copy">
        <div className="card-meta">
          <span>{project.collection}</span>
          <span>{project.topic}</span>
        </div>
        <h4 id={project.slug + '-title'} className="link-underline">{project.title}</h4>
        <p>{project.content}</p>
        <span className="card-link link-underline">
          {project.clips ? '观看演示' : project.results ? '查看评测' : '查看项目'} <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </ActionLink>
  );
}

function Gallery() {
  return (
    <section id="projects" tabIndex={-1} className="section" aria-labelledby="projects-title">
      <Reveal className="section-head">
        <div>
          <p className="kicker" lang="en">Project gallery</p>
          <h2 id="projects-title">项目展示</h2>
        </div>
        <ActionLink className="text-link link-underline" href={ideasFeed}>
          浏览社区投稿 <ExternalLink size={15} aria-hidden="true" />
        </ActionLink>
      </Reveal>
      {projectGroups.map((group) => (
        <section id={group.id} className="project-group" key={group.id} aria-labelledby={group.id + '-title'}>
          <div className="group-heading">
            <h3 id={group.id + '-title'}><span lang="en">{group.name}</span> {group.title}</h3>
            {group.id === 'demo' && (
              <ActionLink className="text-link link-underline" href="#diy">
                跳到 DIY 自主开发 <ChevronDown size={15} aria-hidden="true" />
              </ActionLink>
            )}
          </div>
          <p className="gallery-intro">{group.description}</p>
          <div className="card-grid">
            {group.projects.map(project => <ProjectCard project={project} key={project.slug} />)}
          </div>
        </section>
      ))}
    </section>
  );
}

function Events() {
  return (
    <section id="events" tabIndex={-1} className="section" aria-labelledby="events-title">
      <Reveal className="section-head">
        <div>
          <p className="kicker" lang="en">Studio events</p>
          <h2 id="events-title">活动举办</h2>
        </div>
      </Reveal>
      {events.map((event) => (
        <article className="event-row" key={event.id} id={event.id}>
          <div className="event-schedule">
            {event.date}
            <small>{event.status}</small>
          </div>
          <div>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </div>
          <div className="event-action">
            {event.action === 'contact' && <ContactButton label="复制工作室微信" />}
            {event.action === 'project' && (
              <ActionLink className="text-link link-underline" href={base + '/projects/' + event.projectSlug + '/'}>
                查看共建项目 <ArrowRight size={16} aria-hidden="true" />
              </ActionLink>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

function Outputs() {
  return (
    <section id="outputs" tabIndex={-1} className="section" aria-labelledby="outputs-title">
      <Reveal className="section-head">
        <div>
          <p className="kicker" lang="en">Studio resources</p>
          <h2 id="outputs-title">内容产出</h2>
        </div>
        <p className="access-note">在飞书中阅读，可能需要登录</p>
      </Reveal>
      <div className="outputs-list">
        {outputs.map((output) => {
          const Icon = outputIcons[output.id];
          return (
            <ActionLink
              key={output.id}
              className="resource-link"
              href={output.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-labelledby={output.id + '-title'}
              aria-describedby={output.id + '-description'}
            >
              <h3 className="output-label link-underline" id={output.id + '-title'}>
                <Icon size={19} animation="resource" aria-hidden="true" />
                {output.title}
              </h3>
              <p className="output-body" id={output.id + '-description'}>{output.body}</p>
              <ExternalLink size={17} aria-hidden="true" />
            </ActionLink>
          );
        })}
      </div>
    </section>
  );
}

function Directory({
  id,
  label,
  title,
  entries,
}: {
  id: string;
  label: string;
  title: string;
  entries: DirectoryEntry[];
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className="section directory"
      aria-labelledby={id + '-title'}
    >
      <Reveal className="section-head">
        <div>
          <p className="kicker">{label}</p>
          <h2 id={id + '-title'}>{title}</h2>
        </div>
      </Reveal>
      {entries.length > 0 && (
        <ul className="people-grid">
          {entries.map((entry) => (
            <li key={entry.id}>
              {entry.link ? (
                <ActionLink className="partner-link" href={entry.link.href} title={entry.link.title}>
                  <img
                    src={base + entry.link.logo}
                    alt=""
                    width={entry.link.logoWidth ?? 128}
                    height={40}
                  />
                  <span className="action-label link-underline">
                    {entry.name} <ExternalLink size={13} aria-hidden="true" />
                  </span>
                </ActionLink>
              ) : (
                entry.name
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Home() {
  const reduced = useStudioReducedMotion();
  return (
    <main className="wrap" id="main">
      <section className="hero" id="studio">
        <Accordion.Root className="hero-copy" type="single" collapsible>
          <Accordion.Item className="hero-composition" value="studio-intro">
            <div className="hero-heading">
              <p className="kicker hero-kicker" lang="en">
                {studioEnglishName}
              </p>
              <h1 className="hero-title" aria-label={studioName}>
                <SplittingText
                  type="lines"
                  text={[studioName]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={revealTransition}
                  disableAnimation={reduced}
                />
              </h1>
              <p className="studio-affiliation">依托电子科技大学交叉学科协会成立</p>
              <div className="studio-stats">
                <span><strong>700+</strong> 开源社区成员</span>
                <span><strong>40+</strong> 核心团队成员</span>
              </div>
              <ActionGroup className="hero-actions">
                <Accordion.Header>
                  <ActionItem value="intro" asChild>
                    <Accordion.Trigger className="hero-action intro-trigger">
                      <span className="action-label">
                        工作室简介 <ChevronDown size={16} aria-hidden="true" />
                      </span>
                    </Accordion.Trigger>
                  </ActionItem>
                </Accordion.Header>
                <ActionItem value="association" asChild>
                  <ActionLink className="hero-action" href={associationUrl}>
                    <span className="action-label">
                      浏览社团 <ExternalLink size={16} aria-hidden="true" />
                    </span>
                  </ActionLink>
                </ActionItem>
                <ActionItem value="contact" asChild>
                  <ContactButton />
                </ActionItem>
              </ActionGroup>
            </div>
            <div className="intro-panel">
              <Accordion.Content forceMount>
                <p className="studio-intro">
                  工作室受电子科技大学英才实验学院、生命科学与技术学院和电子科技大学杭州校友会的资源支持。项目围绕成熟具身智能本体，在仿真和真机上进行二次开发，同时推动原创产品孵化。活动围绕 Meetup、<span className="whitespace-nowrap">Demo Day</span>、Workshop 汇聚学生与<span className="whitespace-nowrap">独立开发者。</span>
                </p>
              </Accordion.Content>
            </div>
          </Accordion.Item>
        </Accordion.Root>
        <ArmScene />
      </section>
      <Gallery />
      <Events />
      {/* Keep previously shared links to the former field-notes section working. */}
      <div id="notes" aria-hidden="true" />
      <Outputs />
      <Directory id="partners" label="Partners" title="合作伙伴" entries={partners} />
    </main>
  );
}
