/**
 * @version 0.0.1
 * Updated On : January 17, 2026
 * Create store for Redux
 */

import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {persistReducer, persistStore} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import session from 'src/redux/reducer/session';

const combined_reducer = combineReducers({session});
const persist_config = {
  key: CONFIG.LOCAL_STORAGE_KEY,
  blacklist: [], // Ignore reducers to get stored in persists
  storage,
};
const persisted_reducer = persistReducer(persist_config, combined_reducer);

const store = configureStore({
  reducer: persisted_reducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({serializableCheck: false}),
});

export const persistor = persistStore(store);
export default store;
