import { formatMoney } from "../../utils/money";
import { useState } from 'react';
import axios from "axios";

export function ProductsGrid({ products, loadCart }) {
    return (
        <div className="products-grid">
            {products.map((product) => {
                const [quantity, setQuantity] = useState(1);
                const [added, setAdded] = useState(false);
                const addToCart = async () => {
                    axios.post('/api/cart-items', {
                        productId: product.id,
                        quantity
                    });
                    await loadCart();
                    setAdded(true);
                    setTimeout(() => {
                        setAdded(false);
                    }, 2000);
                };

                return (
                    <div key={product.id} className="product-container">
                        <div className="product-image-container">
                            <img className="product-image"
                                src={product.image} />
                        </div>

                        <div className="product-name limit-text-to-2-lines">
                            {product.name}
                        </div>

                        <div className="product-rating-container">
                            <img className="product-rating-stars"
                                src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                            <div className="product-rating-count link-primary">
                                {product.rating.count}
                            </div>
                        </div>

                        <div className="product-price">
                            {formatMoney(product.priceCents)}
                        </div>

                        <div className="product-quantity-container">
                            <select
                                value={quantity}
                                onChange={(event) => {
                                    setQuantity(Number(event.target.value));
                                }}
                            >
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                            </select>
                        </div>

                        <div className="product-spacer"></div>

                        <div className="added-to-cart" style={{ opacity: added ? 1 : 0 }}>
                            <img src="images/icons/checkmark.png" />
                            Added
                        </div>

                        <button
                            className="add-to-cart-button button-primary"
                            onClick={addToCart}>
                            Add to Cart
                        </button>
                    </div>
                );
            })}
        </div>
    );
}