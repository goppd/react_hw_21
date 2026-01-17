import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import Question from './components/question'
import Result from './components/result'
import { submitQuestionnaire } from './redux/slices/questionnaireSlice'

function App() {
  const dispatch = useDispatch()
  const questions = useSelector((state) => state.questionnaire.questions)

  return (
    <div className="app">
      <div className="card">
        <h1>Questionnaire</h1>

        {questions.map((q) => (
          <Question key={q.id} question={q} />
        ))}

        <button
          className="submitBtn"
          onClick={() => dispatch(submitQuestionnaire())}
        >
          Submit
        </button>

        <Result />
      </div>
    </div>
  )
}

export default App
