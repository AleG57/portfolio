import CardGallery from "@/components/CardGallery";
import { courses } from "@/data/courses";

const Courses = () => (
  <CardGallery
    title="Courses"
    intro="Courses I currently teach."
    backdrop="courses-backdrop"
    testId="courses-page"
    basePath="/courses"
    linkLabel="View course"
    cards={courses}
  />
);

export default Courses;
