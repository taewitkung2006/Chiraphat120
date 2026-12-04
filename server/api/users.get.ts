import { users } from '../database/schema'

export default defineEventHandler(async (event) => {
    const allUsers = await db.select().from(users)
    return {
        status: allUsers.length > 0, data: allUsers
    };
});