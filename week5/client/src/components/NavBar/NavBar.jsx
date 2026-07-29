import { Link } from "react-router";

function NavBar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/new">Add Task</Link>
    </nav>
  );
}

export default NavBar;
