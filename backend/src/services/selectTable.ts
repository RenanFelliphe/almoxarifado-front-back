import { db } from '../connection/index'

export const selectTable = {
    async All(nomeTabela: string) {
        const result = await db(nomeTabela)

        return result
    },

    async ById(nomeTabela: string, idTabela: string) {
        const result = await db(nomeTabela).where('id', idTabela).first();

        return result
    }
}