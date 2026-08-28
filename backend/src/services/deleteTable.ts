import { db } from '../connection/index'

export const deleteTable = {
    async delete(nameTable: string, id: string) {
        const result = await db(nameTable).update({
            "deleted_at": new Date()
        }).where("id", id);

        return result;
    }
}