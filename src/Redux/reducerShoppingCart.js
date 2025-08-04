import { ADDTOCART, RemoveALL, RemoveProduct } from "./actionShoppingCart"


const initialState = {
    cart: [],
    total: 0
}


export function reducerShoppingCart (state = initialState, { type, payload }) {
  switch (type) {

  case ADDTOCART:
    const existProduct = state.cart.find(el => el.product.id==payload.product.id)
    if(existProduct){
      state.cart = state.cart.map(item => item.product.id==payload.product.id?
        {...item, quantity: item.quantity+payload.quantity}: item)
        return {...state, total:state.cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)}
    }
    else{
      state.cart=[...state.cart, payload]
    return { ...state,total:state.cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)}
     }

  case RemoveProduct:
    state.cart = state.cart.filter(item => item.product.id!== payload)
    return {...state, total:state.cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0)}

  case RemoveALL:
    return {...state, cart:[], total:0}



  default:
    return state
  }
}
 