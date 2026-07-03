import React from 'react';

const Orders: React.FC = () => {
    const [orders, setOrders] = React.useState([]);

    React.useEffect(() => {
        // Fetch user's past orders from API
        const fetchOrders = async () => {
            const response = await fetch('/api/orders');
            const data = await response.json();
            setOrders(data);
        };

        fetchOrders();
    }, []);

    return (
        <div className="orders-page">
            <h1>Your Past Orders</h1>
            {orders.length === 0 ? (
                <p>You have no past orders.</p>
            ) : (
                <ul>
                    {orders.map(order => (
                        <li key={order.id}>
                            <h2>Order #{order.id}</h2>
                            <p>Restaurant: {order.restaurantName}</p>
                            <p>Total: ${order.total}</p>
                            <p>Status: {order.status}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Orders;