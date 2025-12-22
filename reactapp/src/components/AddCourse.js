 import { useState } from "react";
import { useCourse } from "../context/CourseContext";

function AddCourse() {
  const { addCourse } = useCourse();
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addCourse({ name, duration });
    setName("");
    setDuration("");
  };

  return (
    <div>
      <h2>Add New Course</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Course Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
        <button type="submit">Add Course</button>
      </form>
    </div>
  );
}

export default AddCourse;
