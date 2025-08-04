import Dashboard from "../Components/DashboardShoppingCart";
import { productReducer } from "./ProductReducerShoppingCart";
import { reducerShoppingCart } from "./reducerShoppingCart";
import { createStore, combineReducers } from "redux";

const combined = combineReducers({
    ShoppingCart : reducerShoppingCart,
    ProductList : productReducer
})
export const store = createStore(combined, 
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
 
)   