import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-semibold">Smart Payroll Manager</h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:text-gray-200">Dashboard</Link>
        <Link to="/employees" className="hover:text-gray-200">Employees</Link>
      </div>
    </nav>
  );
}
