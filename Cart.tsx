import React from 'react';

const Cart: React.FC = () => {
    const [cartItems, setCartItems] = React.useState<any[]>([]);
    const [total, setTotal] = React.useState<number>(0);

    React.useEffect(() => {
        // Fetch cart items from local storage or API
        const items = JSON.parse(localStorage.getItem('cartItems') || '[]');
        setCartItems(items);
        calculateTotal(items);
    }, []);

    const calculateTotal = (items: any[]) => {
        const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
        setTotal(totalAmount);
    };

    const handleCheckout = () => {
        // Handle checkout process
        alert('Proceeding to checkout...');
    };

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul>
                        {cartItems.map((item, index) => (
                            <li key={index}>
                                <span>{item.name}</span>
                                <span>Quantity: {item.quantity}</span>
                                <span>Price: ${item.price.toFixed(2)}</span>
                            </li>
                        ))}
                    </ul>
                    <h3>Total: ${total.toFixed(2)}</h3>
                    <button onClick={handleCheckout}>Checkout</button>
                </div>
            )}
        </div>
    );
};

export default Cart;