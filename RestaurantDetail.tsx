import React from 'react';
import { useParams } from 'react-router-dom';

const RestaurantDetail = () => {
    const { id } = useParams();
    const [restaurant, setRestaurant] = React.useState(null);

    React.useEffect(() => {
        const fetchRestaurant = async () => {
            const response = await fetch(`/api/restaurants/${id}`);
            const data = await response.json();
            setRestaurant(data);
        };

        fetchRestaurant();
    }, [id]);

    if (!restaurant) {
        return <div>Loading...</div>;
    }

    return (
        <div className="restaurant-detail">
            <h1>{restaurant.name}</h1>
            <img src={restaurant.image} alt={restaurant.name} />
            <p>{restaurant.description}</p>
            <h2>Menu</h2>
            <ul>
                {restaurant.menu.map(item => (
                    <li key={item.id}>
                        {item.name} - ${item.price}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RestaurantDetail;