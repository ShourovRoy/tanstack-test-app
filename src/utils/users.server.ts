import { db } from '#/db'
import { usersTable } from '#/db/schema/user-schema'
import { hash } from 'argon2'

export async function createUser(name: string) {
  const pass = await hash(name)
  const data: typeof usersTable.$inferInsert = {
    name: name,
    pass: pass,
  }

  return await db.insert(usersTable).values(data)
}
