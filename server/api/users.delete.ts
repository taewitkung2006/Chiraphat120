import { users } from '../database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const body = await readBody(event);

    const [result] = await db.delete(users).where(eq(users.userId, body.userId))
    return {
        status: result.affectedRows > 0
    }
});