import type { ReactNode } from "react";

/** One line of the "Credits" part of a presentation page. */
export interface Credit {
  label: string;
  value: string;
  /** Optional link, e.g. to a paper, a dataset or a co-author. */
  href?: string;
}

/** A course or a project: shown as a card in its gallery and on its own presentation page. */
export interface Entry {
  /** Last part of the page address, e.g. "machine-learning" for /courses/machine-learning. */
  slug: string;
  title: string;
  tag: string;
  /** One or two sentences, shown on the card and under the title of the page. */
  description: string;
  /** Paragraphs of the "Introduction" part of the page. */
  intro: string[];
  /** GitHub repository. */
  repo: string;
  image: string;
  imageAlt: string;
  /** Short line under the picture on the page. */
  imageCaption: string;
  /** Show the whole picture on white instead of filling the frame (for diagrams). */
  wholeImage?: boolean;
  /** Symbol shown over the picture on the card. */
  mark: ReactNode;
  /** Three glow tokens from index.css used for the back of the card. */
  colors: [string, string, string];
  credits: Credit[];
}
