import { Activity, BarChart3 } from "lucide-react";
import CardGallery, { LatexMark } from "@/components/CardGallery";
import type { GalleryCard } from "@/components/CardGallery";
import latexTemplatesImage from "@/assets/project-latex-templates.jpg.asset.json";
import dataScienceImage from "@/assets/project-data-science.jpg.asset.json";
import dualSplsImage from "@/assets/project-dual-spls.jpg.asset.json";

// Sample entries - replace the text and links with your own.
const projects: GalleryCard[] = [
  {
    title: "LaTeX templates",
    tag: "Project 01",
    description: "Ready-to-use templates for reports, slides, theses and CVs.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: latexTemplatesImage.url,
    imageAlt: "Typeset documents fanned out on a desk",
    mark: <LatexMark />,
    colors: ["--glow-magenta", "--glow-red", "--glow-indigo"],
  },
  {
    title: "Data science tutorials",
    tag: "Project 02",
    description: "Step-by-step notebooks on data cleaning, visualisation and modelling.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: dataScienceImage.url,
    imageAlt: "Laptop showing a notebook with colorful charts",
    mark: <BarChart3 className="w-6 h-6" />,
    colors: ["--glow-aqua", "--glow-peach", "--glow-magenta"],
  },
  {
    title: "Dual sPLS",
    tag: "Project 03",
    description: "Dual sparse partial least squares: regression with built-in variable selection.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: dualSplsImage.url,
    imageAlt: "Overlapping spectra with a few highlighted bands",
    mark: <Activity className="w-6 h-6" />,
    colors: ["--glow-red", "--glow-peach", "--glow-indigo"],
  },
];

const Projects = () => (
  <CardGallery title="Projects" intro="My personal projects." backdrop="projects-backdrop" testId="projects-page" cards={projects} />
);

export default Projects;
