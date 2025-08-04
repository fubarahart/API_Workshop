import React from 'react'
import ProductCard from './ProductCardshopcart'
import Phone from '../assets/Iphone2.jpg'
import { useSelector } from 'react-redux'

function ProductList() {
    const productArray = useSelector(state => state.ProductList.products)


  return (
    <div>
        <h2>Products</h2>
        <div className="product-list">
            {productArray.map((product) => (
                <ProductCard                    
                    title={product.title}
                    description={product.description}
                    price={product.price}
                    id={product.id}
                    image={Phone}
                />
            ))}
        </div>
    </div>
  )
}

export default ProductList
