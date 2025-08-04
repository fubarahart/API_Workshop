import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addtocart } from '../Redux/actionShoppingCart'

const ProductCard = ({image, price, title, description, id}) => {
    const [quantity, setquantity] = useState(1)
    const dispatch = useDispatch();


    function increase(){
        setquantity(quantity + 1)
    }
    function decrease(){
        if(quantity > 1){
            setquantity(quantity - 1)
        }
    }
  return (
    <div>
        <div >
            
            <div className='product-card'>
                <img src={image} alt={title} />
                <h3>{title}</h3>
                <p>{description}</p>
                <p>$ {price}</p>
                <div>
                    <button onClick={decrease}>-</button>
                    <span>{quantity}</span>
                    <button onClick={increase}>+</button>
                    <button className= 'addcart-button' onClick={() => dispatch(addtocart({title, price, id}, quantity))}>
                        Add to Cart</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProductCard