import { useDispatch } from 'react-redux'
import { answerQuestion } from '../../redux/slices/questionnaireSlice'
import styles from './styles.module.css'

function Question({ question }) {
  const dispatch = useDispatch()

  const handleAnswer = (option) => {
    dispatch(answerQuestion({ id: question.id, answer: option }))
  }

  return (
    <div className={styles.question}>
      <p>{question.question}</p>

      <div className={styles.buttons}>
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className={
              question.answer === option
                ? option === 'No'
                  ? styles.noActive
                  : styles.yesActive
                : styles.button
            }
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Question
