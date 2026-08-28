import { db } from '../connection/index';

export const insertTable = {
    async insert(nameTable: string, data: {}) {
        const result = await db(nameTable).insert(data);

        return result;
    }
}