import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import axios from "axios";

export function OrderSummary({ cart, deliveryOptions, loadCart }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {
                const selectedDeliveryOption = deliveryOptions
                    .find((deliveryOption) => {
                        return deliveryOption.id === cartItem.deliveryOptionId;
                    });

                const deleteCartItem = async () => {
                    await axios.delete(`/api/cart-items/${cartItem.productId}`);
                    await loadCart();
                }

                // const updateCartItem = async () => {
                //     await axios.put(`/api/cart-items/${cartItem.productId}`, {
                //         deliveryOptionId: deliveryOption.id
                //     });
                //     await loadCart();
                // }

                return (
                    <div key={cartItem.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectedDeliveryOption
                                .estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
                        </div>

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItem.product.image} />

                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cartItem.product.name}
                                </div>
                                <div className="product-price">
                                    {formatMoney(cartItem.product.priceCents)}
                                </div>
                                <div className="product-quantity">
                                    <span>
                                        Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                                    </span>
                                    <span
                                        className="update-quantity-link 
                                        link-primary"
                                        // onClick={updateCartItem}
                                    >
                                        Update
                                    </span>
                                    <span
                                        onClick={deleteCartItem}
                                        className="delete-quantity-link link-primary"
                                    >
                                        Delete
                                    </span>
                                </div>
                            </div>

                            <div className="delivery-options">
                                <div className="delivery-options-title">
                                    Choose a delivery option:
                                </div>
                                {deliveryOptions.map((deliveryOption) => {
                                    let priceString = 'FREE Shipping'

                                    if (deliveryOption.priceCents > 0) {
                                        priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
                                    }

                                    const updateDeliveryOption = async () => {
                                        await axios.put(`/api/cart-items/${cartItem.productId}`, {
                                            deliveryOptionId: deliveryOption.id
                                        });
                                        await loadCart();
                                    };

                                    return (
                                        <div
                                            key={deliveryOption.id}
                                            className="delivery-option"
                                            onClick={updateDeliveryOption}
                                        >
                                            <input type="radio"
                                                checked={deliveryOption.id === cartItem.deliveryOptionId}
                                                className="delivery-option-input"
                                                name={`delivery-options-${cartItem.productId}`} />
                                            <div>
                                                <div className="delivery-option-date">
                                                    {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
                                                </div>
                                                <div className="delivery-option-price">
                                                    {priceString}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}