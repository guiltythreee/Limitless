import { notFound } from "next/navigation";
import "../../semester-four-course.css";
import SemesterFourCourseClient from "../../components/SemesterFourCourseClient";
import { SEMESTER_FOUR_COURSES } from "../../semester-four-courses";

// <SiteHeader /> is rendered by SemesterFourCourseClient so the theme control remains interactive.
export const dynamicParams = false;

export function generateStaticParams() {
  return SEMESTER_FOUR_COURSES.map((course) => ({ course: course.code.toLowerCase() }));
}

export default async function SemesterFourCoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course } = await params;
  const selected = SEMESTER_FOUR_COURSES.find((item) => item.code.toLowerCase() === course.toLowerCase());
  if (!selected) notFound();
  return <SemesterFourCourseClient key={selected.code} courseCode={selected.code} />;
}
