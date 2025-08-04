import { movieReducer } from "./reducerMovieSite";
import { createStore } from "redux";


export const store = createStore(movieReducer)