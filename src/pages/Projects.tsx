import CardGallery from "@/components/CardGallery";
import { projects } from "@/data/projects";

const Projects = () => (
  <CardGallery
    title="Projects"
    intro="My personal projects."
    backdrop="projects-backdrop"
    testId="projects-page"
    basePath="/projects"
    linkLabel="View project"
    cards={projects}
  />
);

export default Projects;
