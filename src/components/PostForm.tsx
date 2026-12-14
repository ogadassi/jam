import { useRef, useState, type FormEvent } from 'react'
import { addPost, getCurrentUser, isBlank, MAX_POST_LENGTH, postLength } from '../data'
import { textDirection } from '../textDirection'
import { Avatar } from './Avatar'
import styles from './PostForm.module.css'

export function PostForm({ onPublish }: { onPublish: () => void }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)

  function publish(event: FormEvent) {
    event.preventDefault()
    const content = text.trim()
    const problem = findProblem(content)

    if (problem) {
      setError(problem)
      field.current?.focus()
      return
    }

    addPost(content)
    setText('')
    onPublish()
  }

  return (
    <form className={styles.form} onSubmit={publish}>
      <Avatar user={getCurrentUser()} />
      <div className={styles.fields}>
        <label className={styles.label} htmlFor="new-post">
          פוסט חדש
        </label>
        <textarea
          id="new-post"
          ref={field}
          className={styles.field}
          rows={2}
          dir={textDirection(text)}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setError('')
          }}
          aria-invalid={error !== ''}
          aria-describedby={error ? 'new-post-error' : undefined}
        />
        {error && (
          <p id="new-post-error" className={styles.error} role="alert">
            {error}
          </p>
        )}
        <button className={styles.button}>פרסום</button>
      </div>
    </form>
  )
}

function findProblem(content: string): string | null {
  if (isBlank(content)) return 'אי אפשר לפרסם פוסט ריק.'
  const length = postLength(content)
  if (length > MAX_POST_LENGTH) {
    return `הפוסט ארוך מדי: ${length} תווים, והמקסימום הוא ${MAX_POST_LENGTH}.`
  }
  return null
}
