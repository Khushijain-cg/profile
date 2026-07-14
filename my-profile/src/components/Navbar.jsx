import "./Navbar.css";

function Navbar({ setActivePage }) {
  return (
    <nav className="navbar">
      <h2 className="logo">My Portfolio</h2>

      <ul>
        <li onClick={() => setActivePage("home")}>Home</li>
        <li onClick={() => setActivePage("profile")}>Profile</li>
        <li onClick={() => setActivePage("contact")}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;