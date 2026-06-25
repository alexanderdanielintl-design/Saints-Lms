import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">My LMS</h1>
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="cursor-pointer hover:text-blue-200">Home</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;