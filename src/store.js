import { applyMiddleware, createStore ,compose} from "redux";
import { factRducer } from "./Reducers/factReducer";
import  {thunk}  from "redux-thunk";
 const composeEnhancers= window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__||compose
export const store =createStore(factRducer,composeEnhancers(applyMiddleware(thunk)))
window.__STORE__ = store;