import { configureStore } from '@reduxjs/toolkit'
import questionnaireReducer from '../redux/slices/questionnaireSlice.js'

export const store = configureStore({
  reducer: {
    questionnaire: questionnaireReducer,
  },
})
