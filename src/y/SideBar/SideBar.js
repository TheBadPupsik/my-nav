import './SideBar.css';
import { Link } from 'react-router-dom';

function SideBar() {
  return (
    <div className='Sidebar'>
      <nav>
        <ul>
          <li>
            <Link to="/products">Products</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default SideBar;
