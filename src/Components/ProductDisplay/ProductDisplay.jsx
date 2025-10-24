import React, { useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = ({ product }) => {
    const {addToCart} = useContext(ShopContext);
  return (
    <div className="productdisplay">
      {/* Gambar Produk */}
      <div className="productdisplay-left">
        <img
          className="productdisplay-main-img"
          src={product.image}
          alt={product.name}
        />
      </div>

      {/* Detail Produk */}
      <div className="productdisplay-right">
        <h1>{product.name}</h1>

        <div className="productdisplay-right-stars">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(122)</p>
        </div>

        <div className="productdisplay-right-prices">
          <div className="old-price">${product.old_price}</div>
          <div className="new-price">${product.new_price}</div>
        </div>

        <p className="productdisplay-description">
          Step timelessly in Velare — footwear that blends elegance and comfort
          for every occasion.
        </p>

        <div className="productdisplay-right-size">
          <h2>Select Size</h2>
          <div className="sizes">
            <span>39</span>
            <span>40</span>
            <span>41</span>
            <span>42</span>
            <span>43</span>
          </div>
        </div>

        <button className="add-to-cart" onClick={() => addToCart(product.id)}>
          Add to Cart
        </button>

        <div className="productdisplay-meta">
          <p>
            <span>Category:</span> Shoes, Velare Classic
          </p>
          <p>
            <span>Tags:</span> Men, Modern, Timeless
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
