import { createUserFn } from '#/utils/users.functions'
import { createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'

import { useForm } from '@tanstack/react-form'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const userAction = useServerFn(createUserFn)

  const formC = useForm({
    defaultValues: {
      name: '',
    },
    onSubmit: async (data) => {
      const { error, message } = await userAction({
        data: {
          name: data.value.name,
        },
      })

      if (error) {
        console.log('error: ', error)
      } else {
        console.log('Success: ', message)
      }
    },
  })

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <form
        onSubmit={async (e) => {
          e.stopPropagation()
          e.preventDefault()
          formC.handleSubmit()
        }}
        action=""
        method="post"
      >
        <formC.Field
          name="name"
          children={(field) => {
            return (
              <input
                onChange={(e) => field.handleChange(e.target.value)}
                value={field.state.value}
                type="text"
                name={field.name}
                id={field.name}
                placeholder="Name"
              />
            )
          }}
        />

        <button type="submit">Submit</button>
      </form>
    </main>
  )
}
