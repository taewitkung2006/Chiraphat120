import { users } from '../database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { userId, createdAt, ...updateData } = body
    const [result] = await db.update(users).set(updateData).where(eq(users.userId, body.userId))
    return {
        status: result.affectedRows > 0,
        data: result.insertId
    }
});