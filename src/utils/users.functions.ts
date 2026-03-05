import { createServerFn } from '@tanstack/react-start'
import { createUser } from './users.server'

export const createUserFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { name: string }) => data)
  .handler(async ({ data }) => {
    try {
      await createUser(data.name)
      return {
        message: 'OK',
      }
    } catch (error) {
      return {
        error: 'Error',
      }
    }
  })
