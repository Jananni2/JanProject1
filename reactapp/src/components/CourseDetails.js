 import { useCourse } from "../context/CourseContext";

function CourseDetails({ courseIndex }) {
  const { courses, updateStatus } = useCourse();
  const course = courses[courseIndex];

  if (!course) return null;

  return (
    <div>
      <h3>Course Details</h3>
      <p>Name: {course.name}</p>
      <p>Duration: {course.duration}</p>
      <p>Status: {course.status}</p>

      <button onClick={() => updateStatus(courseIndex, "Completed")}>
        Mark as Completed
      </button>
    </div>
  );
}

export default CourseDetails;
