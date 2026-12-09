import './HomePage.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { ProductsGrid } from './ProductsGrid';

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts(response.data);
        };
        getHomeData();
    }, []); // only runs once when component first made
    

    return (
        <>
            <title>Ecommerce Project</title>
            <Header cart={cart} />
            <link rel="icon" type="image/svg+xml" href="../public/home-favicon.png" />

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}