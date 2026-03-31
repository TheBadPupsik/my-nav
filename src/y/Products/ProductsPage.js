import { Link, useLoaderData } from 'react-router-dom';

export default function ProductPage() {
    const products = useLoaderData();
    console.log(products)
    return (

        <div className="Main user-page">
            <div>
                <Link to="/products">Back</Link>
            </div>
            
            <img src={products.img} alt='product' />
            <h2>Name: {products.name}</h2>
            <h2>Price: {products.price}</h2>
            <h2>Description: {products.desc}</h2>
        </div>
    );
}