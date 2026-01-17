import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  questions: [
    {
      id: 1,
      question: 'Do you like React?',
      options: ['Yes', 'No'],
      answer: null,
    },
    {
      id: 2,
      question: 'Have you used Redux before?',
      options: ['Yes', 'No'],
      answer: null,
    },
    {
      id: 3,
      question: 'Do you prefer frontend development?',
      options: ['Yes', 'No'],
      answer: null,
    },
    {
      id: 4,
      question: 'Do you enjoy learning JavaScript?',
      options: ['Yes', 'No'],
      answer: null,
    },
    {
      id: 5,
      question: 'Would you like to work as a React developer?',
      options: ['Yes', 'No'],
      answer: null,
    },
  ],
  submitted: false,
}

const questionnaireSlice = createSlice({
  name: 'questionnaire',
  initialState,
  reducers: {
    answerQuestion: (state, action) => {
      const { id, answer } = action.payload
      const question = state.questions.find((q) => q.id === id)
      if (question) {
        question.answer = answer
      }
    },
    submitQuestionnaire: (state) => {
      state.submitted = true

      state.questions.forEach((q) => {
        q.answer = null
      })
    },
  },
})

export const { answerQuestion, submitQuestionnaire } =
  questionnaireSlice.actions
export default questionnaireSlice.reducer
