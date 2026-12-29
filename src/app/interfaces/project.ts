export interface Project {
  name: string;
  description: string;
  since?: string;
  technologies?: string[];
  /** File in src/assets/projects/: a video (.mp4, .webm) or an image (.gif, .webp). */
  media?: string;
  /** Playback speed of the video: 1 is normal, 0.5 is half. */
  speed?: number;
  /** Still image in src/assets/projects/ shown until the video plays. */
  poster?: string;
  url?: string;
  repository?: string;
  /** Attribution for third-party material seen in the recording. */
  credit?: { text: string; url: string };
  /** Drafts show on the dev server only, never in a production build. */
  draft?: boolean;
}

/** Projects to show. `projects` is not a list until the translations load. */
export function publishedProjects(projects: unknown, showDrafts: boolean): Project[] {
  return Array.isArray(projects) ? projects.filter((project: Project) => showDrafts || !project.draft) : [];
}
