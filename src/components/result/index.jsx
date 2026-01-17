import { useSelector } from 'react-redux'
import styles from './styles.module.css'

function Result() {
  const { questions, submitted } = useSelector((state) => state.questionnaire)
  if (!submitted) return null

  return (
    <div className={styles.result}>
      <h2>Results</h2>
      <ul>
        {questions.map((q) => (
          <li key={q.id}>
            <strong>{q.answer}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Result
