import Link from "next/link";
import { getWorkProjects, type WorkProject } from "@/content/work";
import { workProjectHref } from "@softnest/content/work-urls";
import styles from "./CityServicePage.module.css";

// First sentence of a project's own write-up, so every line here comes from a real job.
const firstSentence = (text?: string) => text?.trim().split(/(?<=[.!?])\s/)[0] ?? "";

// Short written stories of real jobs in this city: same service first, then other work in the city.
export default function LocalJobStories({ city, cityName, service, serviceTitle }: {
  city: string; cityName: string; service: string; serviceTitle: string;
}) {
  const sameService = getWorkProjects({ city, service });
  const otherWork = getWorkProjects({ city }).filter((project) => !sameService.includes(project));
  const stories: WorkProject[] = [...sameService, ...otherWork].filter((project) => project.problem || project.result).slice(0, 3);
  if (!stories.length) return null;
  const heading = sameService.length
    ? `Our ${serviceTitle.toLowerCase()} jobs in ${cityName}`
    : `Recent jobs in ${cityName}`;

  return <section id="local-stories" className={styles.stories} aria-labelledby="local-stories-heading">
    <h2 id="local-stories-heading">{heading}</h2>
    <p>Real homes in {cityName}, in our own words. Each story links to the photos and video from that visit.</p>
    <ul>
      {stories.map((project) => <li key={project.slug}>
        <h3><Link href={workProjectHref(project)}>{project.title}</Link></h3>
        <p>
          {firstSentence(project.problem)}{project.problem && project.result ? " " : ""}
          {project.result ? <strong>{firstSentence(project.result)}</strong> : null}
        </p>
      </li>)}
    </ul>
  </section>;
}
