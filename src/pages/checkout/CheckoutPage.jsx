import './CheckoutPage.css';
import './checkout-Header.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary.jsx';
window.axios = axios;

export function CheckoutPage({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        const getCheckoutData = async () => {
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data);
        }
        getCheckoutData();
    }, []);

    useEffect(() => {
        const getPaymentData = async () => {
            const response = await axios.get('/api/payment-summary')
            setPaymentSummary(response.data);
        }
        getPaymentData();
    }, [cart]);

    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader />
            <link rel="icon" type="image/svg+xml" href="../public/cart-favicon.png" />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} loadCart={loadCart} deliveryOptions={deliveryOptions} />
                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
                </div>
            </div>
        </>
    );
}