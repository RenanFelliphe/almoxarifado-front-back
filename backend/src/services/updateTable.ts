import { db } from '../connection/index'

export const updateTable = {
    async update(nameTable: string, id: string, data: {}) {
        const result = await db(nameTable).update(data).where("id", id);

        return result;
    }
}
