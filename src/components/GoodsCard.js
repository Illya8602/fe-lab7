import React from "react";

function GoodsCard(props) {
  const { image, name, price } = props;

  return (
    <article className="goods-card">
      <div className="goods-img-box">
        <img src={image} alt={name} />
      </div>
      <h3 className="goods-title">{name}</h3>
      <p className="goods-price">Ціна: {price} грн</p>
    </article>
  );
}

export default GoodsCard;
