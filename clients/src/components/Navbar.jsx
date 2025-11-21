import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-semibold text-indigo-600"><b>KahaniCraft</b></Link>
        <div className="space-x-4">
          {/* <Link to="/" className="text-gray-600 hover:text-indigo-600">Home</Link>
          <Link to="/signup" className="text-gray-600 hover:text-indigo-600">Sign up</Link>
          <Link to="/login" className="text-gray-600 hover:text-indigo-600">Log in</Link> */}
        </div>
      </div>
    </nav>
  );
}
