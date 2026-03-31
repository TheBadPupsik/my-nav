import './Products.css';
import { Link } from 'react-router-dom';

export default function Products() {
  return (
    <div className="Main">
      <div>
        <Link to="/">Back</Link>
      </div>
      <h1>Products</h1>
      <ul>
        <li><Link to='/products/1'>Laptop</Link></li>
        <li><Link to='/products/2'>Monitor</Link></li>
      </ul>
    </div>
  );
}
