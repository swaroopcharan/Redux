import { createStore, combineReducers } from "redux";
import cartReducer from "./reducers/cartReducer";
import todoReducer from "./reducers/todoReducer";

const rootReducer = combineReducers({
  cart: cartReducer,
  todo: todoReducer,
});

const enhancer =
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__();

const store = createStore(rootReducer, enhancer);

export default store;