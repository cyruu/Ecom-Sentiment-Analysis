import React from 'react'

const Product = () => {
  return (
    <div>
        <div className="product-card">
  <div className="product-image">
  <img src="https://i.pinimg.com/564x/95/7f/9d/957f9da8c04a779d9a4b6b05ef8bf40c.jpg" alt="Product" />
  </div>
  <div className="product-info">
    <h3 className="product-name">Hoodie</h3>
    <p className="product-price">$19.99</p>
    <p className="product-description">This is a brief description of the product.</p>
    <button className="add-to-cart-btn">Add to Cart</button>
  </div>
</div>
        <div className="product-card">
  <div className="product-image">
  <img src="https://m.media-amazon.com/images/I/81L5shykO1L._AC_SL1300_.jpg" alt="Product" />
  </div>
  <div className="product-info">
    <h3 className="product-name">Sweater</h3>
    <p className="product-price">$15.99</p>
    <p className="product-description">This is a brief description of the product.</p>
    <button className="add-to-cart-btn">Add to Cart</button>
  </div>
</div>
    </div>
  )
}

export default Product