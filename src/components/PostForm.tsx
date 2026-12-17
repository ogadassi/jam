import { useRef, useState, type FormEvent } from 'react'
import { addPost, getCurrentUser, isBlank, MAX_POST_LENGTH, postLength } from '../data'
import { useLanguage } from '../language'
import { ownText } from '../textDirection'
import { Avatar } from './Avatar'
import styles from './PostForm.module.css'

type Problem = 'empty' | 'tooLong'

export function PostForm({ onPublish }: { onPublish: () => void }) {
  const { texts } = useLanguage()
  const [text, setText] = useState('')
  const [problem, setProblem] = useState<Problem | null>(null)
  const field = useRef<HTMLTextAreaElement>(null)

  function publish(event: FormEvent) {
    event.preventDefault()
    const content = text.trim()
    const found = findProblem(content)

    if (found) {
      setProblem(found)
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
          {texts.newPost}
        </label>
        <textarea
          id="new-post"
          ref={field}
          className={styles.field}
          rows={2}
          {...ownText(text)}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setProblem(null)
          }}
          aria-invalid={problem !== null}
          aria-describedby={problem ? 'new-post-error' : undefined}
        />
        {problem && (
          <p id="new-post-error" className={styles.error} role="alert">
            {problem === 'empty' ? texts.postIsEmpty : texts.postIsTooLong(postLength(text.trim()), MAX_POST_LENGTH)}
          </p>
        )}
        <button className={styles.button}>{texts.publish}</button>
      </div>
    </form>
  )
}

function findProblem(content: string): Problem | null {
  if (isBlank(content)) return 'empty'
  return postLength(content) > MAX_POST_LENGTH ? 'tooLong' : null
}
