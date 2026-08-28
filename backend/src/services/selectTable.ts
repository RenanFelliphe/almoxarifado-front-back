import { db } from '../connection/index'

export const selectTable = {
    async All(nameTable: string) {
        const result = await db(nameTable)

        return result
    },

    async ById(nameTable: string, idTable: string) {
        const result = await db(nameTable).where('id', idTable).first();

        return result
    }
}