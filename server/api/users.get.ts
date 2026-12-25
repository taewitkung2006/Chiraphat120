import { users } from '../database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
    const params = getQuery(event)
    let allUsers = []
    if (params.fn == 'getById') {
        allUsers = await db.select().from(users).where(eq(users.userId, Number(params.userId)))
    } else {
        allUsers = await db.select().from(users);
    }

    return {
        status: allUsers.length > 0,
        data: allUsers
    };
});