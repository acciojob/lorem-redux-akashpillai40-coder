import { combineReducers } from "redux";
import loremReducer from "./loremReducer";

const rootReducer = combineReducers({
  lorem: loremReducer,
});

export default rootReducer;
