import React from 'react';
import Header from '../components/Header';
import RestaurantCard from '../components/RestaurantCard';
import './styles/global.css';

const Home: React.FC = () => {
    const restaurants = [
        {
            id: 1,
            name: 'Pizza Place',
            image: 'pizza.jpg',
            rating: 4.5,
        },
        {
            id: 2,
            name: 'Sushi Spot',
            image: 'sushi.jpg',
            rating: 4.7,
        },
        {
            id: 3,
            name: 'Burger Joint',
            image: 'burger.jpg',
            rating: 4.2,
        },
    ];

    return (
        <div>
            <Header />
            <h1>What to Eat</h1>
            <div className="restaurant-list">
                {restaurants.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.id}
                        name={restaurant.name}
                        image={restaurant.image}
                        rating={restaurant.rating}
                    />
                ))}
            </div>
        </div>
    );
};

export default Home;