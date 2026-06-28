import {
  FETCH_LOREM_REQUEST,
  FETCH_LOREM_SUCCESS,
  FETCH_LOREM_FAILURE,
} from "./actionTypes";

export const fetchLoremRequest = () => ({ type: FETCH_LOREM_REQUEST });

export const fetchLoremSuccess = (data) => ({
  type: FETCH_LOREM_SUCCESS,
  payload: data,
});

export const fetchLoremFailure = (error) => ({
  type: FETCH_LOREM_FAILURE,
  payload: error,
});

export const fetchLorem = () => async (dispatch) => {
  dispatch(fetchLoremRequest());
  try {
    const response = await fetch("https://api.lorem.space/image", {
      method: "GET",
    });

    // Use JSONPlaceholder as a reliable Lorem Ipsum-style REST API
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await res.json();

    dispatch(
      fetchLoremSuccess({
        title: data.title,
        body: data.body,
      })
    );
  } catch (error) {
    dispatch(fetchLoremFailure(error.message));
  }
};
