import { Braces, BrainCircuit, Terminal } from "lucide-react";
import CardGallery, { LatexMark } from "@/components/CardGallery";
import type { GalleryCard } from "@/components/CardGallery";
import machineLearningImage from "@/assets/course-machine-learning.jpg.asset.json";
import deepLearningImage from "@/assets/course-deep-learning-diagram.jpg.asset.json";
import latexImage from "@/assets/course-latex.jpg.asset.json";
import bashImage from "@/assets/course-bash.jpg.asset.json";
import softwareEngineeringImage from "@/assets/course-software-engineering.jpg.asset.json";

/** Small neural network: three layers of connected nodes. */
const NeuralNetworkIcon = ({ className }: { className?: string }) => {
  const layers = [
    [7, 17],
    [4, 12, 20],
    [7, 17],
  ];
  const xs = [4, 12, 20];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" className={className} aria-hidden="true">
      {layers.slice(0, -1).map((layer, i) =>
        layer.map((y1) =>
          layers[i + 1].map((y2) => (
            <line key={`${i}-${y1}-${y2}`} x1={xs[i]} y1={y1} x2={xs[i + 1]} y2={y2} strokeWidth={0.7} />
          )),
        ),
      )}
      {layers.map((layer, i) =>
        layer.map((y) => <circle key={`${i}-${y}`} cx={xs[i]} cy={y} r={1.8} fill="currentColor" stroke="none" />),
      )}
    </svg>
  );
};

// Sample entries - replace the text and links with your own.
const courses: GalleryCard[] = [
  {
    title: "Machine Learning",
    tag: "Course 01",
    description: "Regression, classification, model selection and evaluation, with hands-on notebooks.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: machineLearningImage.url,
    imageAlt: "Laptop showing a scatter plot next to a notebook of charts",
    mark: <BrainCircuit className="w-6 h-6" />,
    colors: ["--glow-blue", "--glow-orange", "--glow-pink"],
  },
  {
    title: "Deep Learning",
    tag: "Course 02",
    description: "Neural networks from the ground up: optimisation, convolutional and sequence models.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: deepLearningImage.url,
    imageAlt: "Diagram of a deep neural network with five hidden layers",
    wholeImage: true,
    mark: <NeuralNetworkIcon className="w-7 h-7" />,
    colors: ["--glow-violet", "--glow-pink", "--glow-blue"],
  },
  {
    title: "LaTeX",
    tag: "Course 03",
    description: "Writing reports, slides and a thesis: structure, maths, figures and bibliographies.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: latexImage.url,
    imageAlt: "Typeset academic paper with formulas and a fountain pen",
    mark: <LatexMark />,
    colors: ["--glow-teal", "--glow-yellow", "--glow-blue"],
  },
  {
    title: "Bash",
    tag: "Course 04",
    description: "The command line day to day: files, pipes, scripts and automating repetitive work.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: bashImage.url,
    imageAlt: "Keyboard in front of a terminal window",
    mark: <Terminal className="w-6 h-6" />,
    colors: ["--glow-orange", "--glow-yellow", "--glow-pink"],
  },
  {
    title: "Software Engineering",
    tag: "Course 05",
    description: "Version control, testing, code review and the habits behind maintainable projects.",
    href: "https://github.com",
    linkLabel: "Open repository",
    image: softwareEngineeringImage.url,
    imageAlt: "Whiteboard with a branching diagram and sticky notes",
    mark: <Braces className="w-6 h-6" />,
    colors: ["--glow-pink", "--glow-violet", "--glow-orange"],
  },
];

const Courses = () => (
  <CardGallery title="Courses" intro="Courses I currently teach." backdrop="courses-backdrop" testId="courses-page" cards={courses} />
);

export default Courses;
