import React from 'react';

interface RestaurantCardProps {
    name: string;
    image: string;
    rating: number;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ name, image, rating }) => {
    return (
        <div className="restaurant-card">
            <img src={image} alt={name} className="restaurant-image" />
            <h2 className="restaurant-name">{name}</h2>
            <p className="restaurant-rating">Rating: {rating} ★</p>
        </div>
    );
};

export default RestaurantCard;