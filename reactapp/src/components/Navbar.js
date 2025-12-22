  import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/add">Add Course</Link> |{" "}
      <Link to="/courses">Course List</Link>
    </nav>
  );
}

export default Navbar;
