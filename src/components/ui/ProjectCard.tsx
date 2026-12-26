import type { ProjectItem } from '../../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  variant: 'featured' | 'tool';
}

export function ProjectCard({ project, variant }: ProjectCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <article className="project-card glass-card rounded-2xl p-6 flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between mb-4 gap-2">
          <div
            className={`${
              isFeatured ? 'w-12 h-12' : 'w-11 h-11'
            } rounded-xl bg-gradient-to-br border flex items-center justify-center text-sm font-extrabold shrink-0 ${
              project.monogramClassName
            }`}
          >
            {project.monogram}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {project.badges.map((badge) => (
              <span
                key={badge.label}
                className={`px-2.5 py-0.5 rounded-full text-[11px] border ${badge.className}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>

        <a
          href={project.primaryLink.href}
          target={project.primaryLink.external ? '_blank' : undefined}
          rel={project.primaryLink.external ? 'noopener noreferrer' : undefined}
          className={`block relative ${
            isFeatured ? 'h-44' : 'h-40'
          } w-full rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950 mb-4`}
        >
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="lazy"
            className={`w-full h-full object-cover ${
              project.imageClassName ?? 'object-center'
            } transition-transform duration-300 group-hover:scale-105`}
          />
          <span
            className={`pointer-events-none absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/85 border border-slate-700/70 text-[10px] font-medium ${project.imageBadgeClassName}`}
          >
            {project.imageBadge}
          </span>
        </a>

        <h3 className={`${isFeatured ? 'text-xl' : 'text-lg'} font-bold text-white mb-2`}>
          {project.title}
        </h3>
        <p className="text-slate-300/90 text-sm leading-relaxed mb-4">{project.description}</p>

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag.label}
                className={`px-2 py-0.5 rounded bg-slate-800/90 text-[11px] font-medium ${tag.className}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2.5 pt-4 border-t border-slate-800/80">
        <a
          href={project.primaryLink.href}
          target={project.primaryLink.external ? '_blank' : undefined}
          rel={project.primaryLink.external ? 'noopener noreferrer' : undefined}
          className="flex-1 text-center py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors"
        >
          {project.primaryLink.label}
        </a>
        {project.secondaryLink && (
          <a
            href={project.secondaryLink.href}
            target={project.secondaryLink.external ? '_blank' : undefined}
            rel={project.secondaryLink.external ? 'noopener noreferrer' : undefined}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
          >
            {project.secondaryLink.label}
          </a>
        )}
      </div>
    </article>
  );
}
