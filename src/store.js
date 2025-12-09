import { applyMiddleware, createStore } from "redux";
import { factRducer } from "./Reducers/factReducer";
import { thunk } from "redux-thunk";

export const store =createStore(factRducer,applyMiddleware(thunk))