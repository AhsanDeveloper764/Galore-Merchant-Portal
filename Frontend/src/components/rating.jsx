import React from "react";
import ratingStars from "../assets/ratingStars.png";

const StarRating = ({ RatingA }) => {
    const stars = []
    for(let i=1; i <= 5; i++){
        if (i <= RatingA) {
          stars.push(<i class="ri-star-s-fill"></i>); 
        } else {
          stars.push('☆'); 
        }
    }
    return <span style={{color:"#ff9700",fontSize:"18px"}}>{stars}</span>
};

const Rating = ({item}) => {
    return (
    <div>
        <span><StarRating RatingA={item.customer.rating}/></span>
    </div>
    )
}
export default Rating;