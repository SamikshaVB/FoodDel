import React from 'react';

const OrderTracking: React.FC = () => {
    const [orderStatus, setOrderStatus] = React.useState<string>('Pending');
    const [orderDetails, setOrderDetails] = React.useState<any>(null);

    React.useEffect(() => {
        // Fetch order details from API (mocked here)
        const fetchOrderDetails = async () => {
            // Simulate an API call
            const response = await new Promise(resolve => 
                setTimeout(() => resolve({ status: 'On the way', details: { items: ['Pizza', 'Burger'], estimatedDelivery: '30 mins' }}), 1000)
            );
            setOrderDetails(response);
            setOrderStatus(response.status);
        };

        fetchOrderDetails();
    }, []);

    return (
        <div className="order-tracking">
            <h2>Order Tracking</h2>
            {orderDetails ? (
                <div>
                    <p>Status: {orderStatus}</p>
                    <h3>Order Details:</h3>
                    <ul>
                        {orderDetails.details.items.map((item: string, index: number) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                    <p>Estimated Delivery: {orderDetails.details.estimatedDelivery}</p>
                </div>
            ) : (
                <p>Loading order details...</p>
            )}
        </div>
    );
};

export default OrderTracking;