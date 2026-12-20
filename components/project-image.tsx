import { base, type Project } from '@/lib/studio';

export function ProjectImage({ project }: { project: Project }) {
  const { image, adjacent, fit, credit } = project;
  return (
    <div className="photo-frame" data-fit={fit}>
      {(adjacent ? [image, adjacent] : [image]).map(photo => (
        <img
          key={photo.file}
          className="project-photo"
          src={base + '/projects/' + photo.file}
          alt={photo.alt}
        />
      ))}
      <span className="photo-credit">{credit}</span>
    </div>
  );
}
