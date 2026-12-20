'use client';

import { ActionLink } from './action-link';
import { ArrowRight } from './animate-ui/icons/arrow-right';
import { ExternalLink } from './animate-ui/icons/external-link';
import { ClipboardList } from './animate-ui/icons/clipboard-list';
import { Layers } from './animate-ui/icons/layers';
import { UsersRound } from './animate-ui/icons/users-round';
import { ChevronDown } from './animate-ui/icons/chevron-down';
import { useStudioReducedMotion } from '@/lib/use-reduced-motion';
import { SplittingText } from './animate-ui/primitives/texts/splitting';
import {
  Accordion,
  AccordionItem,
  AccordionContent,
} from './animate-ui/components/radix/accordion';
import {
  AccordionHeader,
  AccordionTrigger as DisclosureTrigger,
} from './animate-ui/primitives/radix/accordion';
import { Reveal } from './shell';
import { ContactButton } from './contact-button';
import { ArmScene } from './arm-scene';
import { ProjectImage } from './project-image';
import { controlTransition, revealTransition } from '@/lib/motion';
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
                <Icon size={19} aria-hidden="true" />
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
                <ActionLink className="lift-action partner-link" href={entry.link.href} title={entry.link.title}>
                  <img
                    src={base + entry.link.logo}
                    alt=""
                    width={128}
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
        <div className="hero-copy">
          <div className="hero-composition">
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
            <Accordion className="intro-accordion" type="single" collapsible>
              <AccordionItem value="studio-intro">
                <div className="hero-actions">
                  <AccordionHeader>
                    <DisclosureTrigger className="hero-action lift-action intro-trigger">
                      <span className="action-label link-underline">
                        工作室简介 <ChevronDown size={16} aria-hidden="true" />
                      </span>
                    </DisclosureTrigger>
                  </AccordionHeader>
                  <ActionLink className="hero-action lift-action" href={associationUrl}>
                    <span className="action-label link-underline">
                      浏览社团 <ExternalLink size={16} aria-hidden="true" />
                    </span>
                  </ActionLink>
                  <ContactButton />
                </div>
                <AccordionContent transition={reduced ? { duration: 0 } : controlTransition}>
                  <p className="studio-intro">
                    我们在仿真和真机上复现开源研究，探索 Real2Sim2Real、Robot Use Agent 和触觉感知。围绕 RoboMaster、嵌入式芯片与系统设计竞赛、电子设计竞赛和物联网设计竞赛，团队也开展嵌入式与运动控制设计。工作室获电子科技大学英才实验学院、生命科学与技术学院和电子科技大学杭州校友会的资源支持。
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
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
