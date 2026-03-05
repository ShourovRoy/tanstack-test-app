import { db } from '#/db'
import { usersTable } from '#/db/schema/user-schema'

export async function createUser(name: string) {
  const data: typeof usersTable.$inferInsert = {
    name: name,
  }

  return await db.insert(usersTable).values(data)
}
