import { createStore, applyMiddleware } from 'redux';
import logger from 'redux-logger';
import thunk from 'redux-thunk';
import promise from 'redux-promise-middleware';

const initialState = {
  isLogged: false,
  isUserLoaded: false,
  user: null,
  setUser: (user) => {
    store.dispatch({ type: 'SET_USER', payload: user });
  },
};

const reducer = (state = initialState, action) => {
  if (action.type === 'SET_USER') {
    return {
      ...state,
      user: action.payload,
      isLogged: !!action.payload,
      isUserLoaded: true,
    };
  }
  return { ...state };
};

const middleware = applyMiddleware(promise(), thunk, logger);
const store = createStore(reducer, middleware);

export default store;
