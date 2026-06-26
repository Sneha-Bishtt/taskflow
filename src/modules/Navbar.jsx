function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark px-4">

      <div className="container-fluid">

        <h3 className="text-white">
          TaskFlow
        </h3>


        <button
          className="btn btn-light"
          onClick={() => setDarkMode(!darkMode)}
        >

          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}

        </button>

      </div>

    </nav>
  );
}

export default Navbar;