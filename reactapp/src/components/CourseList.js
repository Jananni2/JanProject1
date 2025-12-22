 import { useState } from "react";
import { useCourse } from "../context/CourseContext";
import CourseDetails from "./CourseDetails";

function CourseList() {
  const { courses } = useCourse();
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div>
      <h2>Course List</h2>

      {courses.map((course, index) => (
        <div
          key={index}
          role="button"
          onClick={() => setSelectedIndex(index)}
        >
          {course.name}
        </div>
      ))}

      {selectedIndex !== null && (
        <CourseDetails courseIndex={selectedIndex} />
      )}
    </div>
  );
}

export default CourseList;
