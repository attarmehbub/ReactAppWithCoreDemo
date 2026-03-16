import { NavLink } from 'react-router-dom';
import './Navbar.css'; // Import your CSS file



function Navbar() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'active-link' : 'inactive-link'}
      >
        Home
      </NavLink>
      <NavLink 
        to="/Student" 
        className={({ isActive }) => isActive ? 'active-link' : 'inactive-link'}
      >
        Student
      </NavLink>
       <NavLink 
        to="/App" 
        className={({ isActive }) => isActive ? 'active-link' : 'inactive-link'}
      >
        App
      </NavLink>
    </nav>
  );
};

export default Navbar;