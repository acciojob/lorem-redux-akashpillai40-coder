import {
  FETCH_LOREM_REQUEST,
  FETCH_LOREM_SUCCESS,
  FETCH_LOREM_FAILURE,
} from "../actions/actionTypes";

const initialState = {
  loading: false,
  title: "",
  body: "",
  error: "",
};

const loremReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_LOREM_REQUEST:
      return { ...state, loading: true, error: "" };

    case FETCH_LOREM_SUCCESS:
      return {
        ...state,
        loading: false,
        title: action.payload.title,
        body: action.payload.body,
        error: "",
      };

    case FETCH_LOREM_FAILURE:
      return {
        ...state,
        loading: false,
        title: "",
        body: "",
        error: action.payload,
      };

    default:
      return state;
  }
};

export default loremReducer;
