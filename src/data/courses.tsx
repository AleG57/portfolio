import { Braces, BrainCircuit, Terminal } from "lucide-react";
import type { Entry } from "./types";
import { LatexMark, NeuralNetworkIcon } from "./marks";
import machineLearningImage from "@/assets/course-machine-learning.jpg.asset.json";
import deepLearningImage from "@/assets/course-deep-learning-diagram.jpg.asset.json";
import latexImage from "@/assets/course-latex.jpg.asset.json";
import bashImage from "@/assets/course-bash.jpg.asset.json";
import softwareEngineeringImage from "@/assets/course-software-engineering.jpg.asset.json";

// Sample entries - replace the text, links and credits with your own.
// Each entry is both a card on /courses and a presentation page at /courses/<slug>.
const sampleCredits = [
  { label: "Author", value: "Your name" },
  { label: "Taught at", value: "University, programme and year" },
  { label: "Licence", value: "CC BY 4.0" },
];

export const courses: Entry[] = [
  {
    slug: "machine-learning",
    title: "Machine Learning",
    tag: "Course 01",
    description: "Regression, classification, model selection and evaluation, with hands-on notebooks.",
    intro: [
      "A first course in statistical learning: what it means to learn from data, how to fit a model and how to tell whether it will hold up on new observations.",
      "Lectures alternate with practical sessions in notebooks, from linear models to tree ensembles, with a strong focus on validation.",
    ],
    repo: "https://github.com",
    image: machineLearningImage.url,
    imageAlt: "Laptop showing a scatter plot next to a notebook of charts",
    imageCaption: "From raw data to a validated model.",
    mark: <BrainCircuit className="w-6 h-6" />,
    colors: ["--glow-blue", "--glow-orange", "--glow-pink"],
    credits: sampleCredits,
  },
  {
    slug: "deep-learning",
    title: "Deep Learning",
    tag: "Course 02",
    description: "Neural networks from the ground up: optimisation, convolutional and sequence models.",
    intro: [
      "Neural networks built layer by layer: the perceptron, backpropagation, and the optimisation tricks that make deep models train.",
      "The second half covers convolutional and sequence architectures, with practical work on images and text.",
    ],
    repo: "https://github.com",
    image: deepLearningImage.url,
    imageAlt: "Diagram of a deep neural network with five hidden layers",
    imageCaption: "A deep neural network with five hidden layers.",
    wholeImage: true,
    mark: <NeuralNetworkIcon className="w-7 h-7" />,
    colors: ["--glow-violet", "--glow-pink", "--glow-blue"],
    credits: sampleCredits,
  },
  {
    slug: "latex",
    title: "LaTeX",
    tag: "Course 03",
    description: "Writing reports, slides and a thesis: structure, maths, figures and bibliographies.",
    intro: [
      "Everything needed to write a clean scientific document: structure, mathematics, figures, tables and references.",
      "Students leave with a working report, a slide deck and the habits to keep a long document maintainable.",
    ],
    repo: "https://github.com",
    image: latexImage.url,
    imageAlt: "Typeset academic paper with formulas and a fountain pen",
    imageCaption: "A typeset report with mathematics and figures.",
    mark: <LatexMark />,
    colors: ["--glow-teal", "--glow-yellow", "--glow-blue"],
    credits: sampleCredits,
  },
  {
    slug: "bash",
    title: "Bash",
    tag: "Course 04",
    description: "The command line day to day: files, pipes, scripts and automating repetitive work.",
    intro: [
      "A practical introduction to the shell: moving around, handling files, chaining small tools with pipes.",
      "The course ends with scripting: variables, loops and conditions, to automate the tasks done by hand every week.",
    ],
    repo: "https://github.com",
    image: bashImage.url,
    imageAlt: "Keyboard in front of a terminal window",
    imageCaption: "Small tools, chained together.",
    mark: <Terminal className="w-6 h-6" />,
    colors: ["--glow-orange", "--glow-yellow", "--glow-pink"],
    credits: sampleCredits,
  },
  {
    slug: "software-engineering",
    title: "Software Engineering",
    tag: "Course 05",
    description: "Version control, testing, code review and the habits behind maintainable projects.",
    intro: [
      "How to go from a script that works once to a project that others can read, run and extend.",
      "Version control with Git, automated tests, code review and continuous integration, practised on a team project.",
    ],
    repo: "https://github.com",
    image: softwareEngineeringImage.url,
    imageAlt: "Whiteboard with a branching diagram and sticky notes",
    imageCaption: "Branches, reviews and tests on a shared project.",
    mark: <Braces className="w-6 h-6" />,
    colors: ["--glow-pink", "--glow-violet", "--glow-orange"],
    credits: sampleCredits,
  },
];
