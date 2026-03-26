import { configureStore } from '@reduxjs/toolkit'
import { gqlApi } from './api/gqlApi'

export const store = configureStore({
  reducer: {
    [gqlApi.reducerPath]: gqlApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(gqlApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
