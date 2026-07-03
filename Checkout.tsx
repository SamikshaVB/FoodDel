import React, { useState } from 'react';

const Checkout = () => {
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('credit-card');
    const [orderSummary, setOrderSummary] = useState([]);

    const handleCheckout = () => {
        // Logic for handling checkout process
        console.log('Order placed:', { address, paymentMethod, orderSummary });
    };

    return (
        <div className="checkout-container">
            <h1>Checkout</h1>
            <div className="address-section">
                <label htmlFor="address">Delivery Address:</label>
                <input
                    type="text"
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your delivery address"
                />
            </div>
            <div className="payment-section">
                <label htmlFor="payment-method">Payment Method:</label>
                <select
                    id="payment-method"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                >
                    <option value="credit-card">Credit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="cash">Cash on Delivery</option>
                </select>
            </div>
            <div className="order-summary">
                <h2>Order Summary</h2>
                <ul>
                    {orderSummary.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
            <button onClick={handleCheckout}>Place Order</button>
        </div>
    );
};

export default Checkout;