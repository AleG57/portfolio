import { Activity, BarChart3, Bike, Microscope } from "lucide-react";
import type { Entry } from "./types";
import { LatexMark } from "./marks";
import latexTemplatesImage from "@/assets/project-latex-templates.jpg.asset.json";
import dataScienceImage from "@/assets/project-data-science.jpg.asset.json";
import dualSplsImage from "@/assets/project-dual-spls.jpg.asset.json";
import stravaImage from "@/assets/project-strava-dashboard.jpg.asset.json";
import zooCamImage from "@/assets/project-zoocam.jpg.asset.json";

// Sample entries - replace the text, links and credits with your own.
// Each entry is both a card on /projects and a presentation page at /projects/<slug>.
const sampleCredits = [
  { label: "Author", value: "Your name" },
  { label: "Built with", value: "Tools and libraries" },
  { label: "Licence", value: "MIT" },
];

export const projects: Entry[] = [
  {
    slug: "latex-templates",
    title: "LaTeX templates",
    tag: "Project 01",
    description: "Ready-to-use templates for reports, slides, theses and CVs.",
    intro: [
      "A collection of templates that can be cloned and used straight away, with a shared look across documents.",
      "Each template comes with a minimal example and comments explaining where to change what.",
    ],
    repo: "https://github.com",
    image: latexTemplatesImage.url,
    imageAlt: "Typeset documents fanned out on a desk",
    imageCaption: "Report, slides, thesis and CV from the same family.",
    mark: <LatexMark />,
    colors: ["--glow-magenta", "--glow-red", "--glow-indigo"],
    credits: sampleCredits,
  },
  {
    slug: "data-science-tutorials",
    title: "Data science tutorials",
    tag: "Project 02",
    description: "Step-by-step notebooks on data cleaning, visualisation and modelling.",
    intro: [
      "Short, self-contained notebooks that each answer one question, from loading a messy file to presenting a result.",
      "They are written to be read in order, but every notebook also runs on its own.",
    ],
    repo: "https://github.com",
    image: dataScienceImage.url,
    imageAlt: "Laptop showing a notebook with colorful charts",
    imageCaption: "One notebook, one question.",
    mark: <BarChart3 className="w-6 h-6" />,
    colors: ["--glow-aqua", "--glow-peach", "--glow-magenta"],
    credits: sampleCredits,
  },
  {
    slug: "dual-spls",
    title: "Dual sPLS",
    tag: "Project 03",
    description: "Dual sparse partial least squares: regression with built-in variable selection.",
    intro: [
      "A regression method for data with many correlated variables, such as spectra, that predicts and selects variables at the same time.",
      "The repository holds the implementation, examples and the scripts behind the published results.",
    ],
    repo: "https://github.com",
    image: dualSplsImage.url,
    imageAlt: "Overlapping spectra with a few highlighted bands",
    imageCaption: "Spectra with the selected bands highlighted.",
    mark: <Activity className="w-6 h-6" />,
    colors: ["--glow-red", "--glow-peach", "--glow-indigo"],
    credits: [...sampleCredits, { label: "Reference", value: "Paper title, journal, year" }],
  },
  {
    slug: "strava-dashboard",
    title: "Extended Strava dashboard",
    tag: "Project 04",
    description: "A dashboard that goes further than Strava's own: trends, maps and training load.",
    intro: [
      "A personal dashboard built on exported Strava activities, with the views that the standard interface does not offer.",
      "Long-term trends, route maps, elevation and effort over time, all in one place.",
    ],
    repo: "https://github.com",
    image: stravaImage.url,
    imageAlt: "Laptop showing a route map, an elevation profile and activity charts",
    imageCaption: "Routes, elevation and weekly volume side by side.",
    mark: <Bike className="w-6 h-6" />,
    colors: ["--glow-red", "--glow-magenta", "--glow-peach"],
    credits: [...sampleCredits, { label: "Data", value: "Strava activity export" }],
  },
  {
    slug: "zoocam-challenge",
    title: "ZooCamChallenge",
    tag: "Project 05",
    description: "A Kaggle competition on plankton: classifying ZooCam images of marine organisms.",
    intro: [
      "An image classification challenge on plankton pictures taken by the ZooCam imaging system, with many unbalanced classes.",
      "The repository documents the approach: data preparation, models, validation strategy and final ranking.",
    ],
    repo: "https://github.com",
    image: zooCamImage.url,
    imageAlt: "Grid of grayscale microscope images of zooplankton",
    imageCaption: "A sample of the plankton images to classify.",
    wholeImage: true,
    mark: <Microscope className="w-6 h-6" />,
    colors: ["--glow-aqua", "--glow-indigo", "--glow-magenta"],
    credits: [
      ...sampleCredits,
      { label: "Competition", value: "ZooCamChallenge on Kaggle", href: "https://www.kaggle.com" },
      { label: "Data", value: "ZooCam plankton images, provided by the organisers" },
    ],
  },
];
