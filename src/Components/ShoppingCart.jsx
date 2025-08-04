import React, { use, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clearAll, removefromcart } from '../Redux/actionShoppingCart'

function ShoppingCart() {
  const cartitems = useSelector(state => state.ShoppingCart.cart)
  console.log(cartitems)
  const total = useSelector(state => state.ShoppingCart.total)
  const dispatch = useDispatch();


  return (
    <  >
    <div className='cart-container'>
      <div >
      <h2>Cart Items: {cartitems.length}</h2>
      <ul className='cart-list'>
        <li className= 'cart-header'>
          <p>Product Name</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Delete</p>                  
        </li>
       {cartitems.map(item =>
        <li>
          <p> {item.product.title}</p>
          <p>$ {item.product.price}</p>
          <p>{item.quantity}</p>
          <button onClick={() => dispatch(removefromcart(item.product.id))}>X</button>
        </li>
       )}
        
      </ul>
    </div>
    <button onClick={() => dispatch(clearAll())}>Clear Cart</button>

    <div className= 'cart-amount'>
      <p>Total Amount</p>
      <p> $ {total} </p>

    </div>
    
    </div>
    
    
      
      
    </>
  )
}

export default ShoppingCart