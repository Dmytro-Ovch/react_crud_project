import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/sign-in";
  };

  return (
    <nav className="bg-amber-800 text-white px-6 py-4 shadow-md flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wide text-white">React CRUD App</h1>
      <div className="space-x-6 text-lg">
        <Link to="/" className="hover:text-amber-300 transition">Home</Link>
        {token ? (
          <>
            <Link to="/create-event" className="hover:text-amber-300 transition">Create</Link>
            <button onClick={handleLogout} className="hover:text-amber-300 transition">Logout</button>
          </>
        ) : (
          <>
            <Link to="/sign-in" className="hover:text-amber-300 transition">Sign In</Link>
            <Link to="/sign-up" className="hover:text-amber-300 transition">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
