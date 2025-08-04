import { ADDPRODUCT, DeleteProduct } from "./ActionProductShoppingCart"

const initialState = {
    products: [
        {
            id: 1,
            title: "Samsung Galaxy S25",
            description: "Latest model of Samsung Galaxy",
            price: 600
        },
        {
            id: 2,
            title: "Iphone 16 Pro",
            description: "Latest model of Iphone",
            price: 800
        },
        {
            id: 3,
            title: "Google Pixel 7",
            description: "Latest model of Google Pixel",
            price: 700
        }

    ]
}

export const productReducer = (state = initialState, action) => {
  switch (action.type) {

  case DeleteProduct:
    return { ...state, products: state.products.filter(products => products.id !== action.payload) }

  case ADDPRODUCT:
    return {...state,products: [...state.products, action.payload]}


  default:
    return state
  }
}
