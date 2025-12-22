  import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddCourse from "./components/AddCourse";
import CourseList from "./components/CourseList";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddCourse />} />
        <Route path="/courses" element={<CourseList />} />
      </Routes>
    </Router>
  );
}

export default App;
