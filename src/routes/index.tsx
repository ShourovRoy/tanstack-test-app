import { createUserFn } from '#/utils/users.functions'
import { createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const userAction = useServerFn(createUserFn)
  const [name, setName] = useState('')

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <form
        onSubmit={async (e) => {
          e.stopPropagation()
          e.preventDefault()

          const { error, message } = await userAction({
            data: {
              name: name,
            },
          })

          if (error) {
            console.log('error: ', error)
          } else {
            console.log('Success: ', message)
          }
        }}
        action=""
        method="post"
      >
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          name="name"
          id="name"
          placeholder="Name"
        />

        <button type="submit">Submit</button>
      </form>
    </main>
  )
}
