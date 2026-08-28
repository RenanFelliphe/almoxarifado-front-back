import { Request, Response } from 'express';
import { insertTable } from '../services/insertTable';
import { selectTable } from '../services/selectTable';
import { updateTable } from '../services/updateTable';
import { deleteTable } from '../services/deleteTable';

export const emprestimosController = {
    async list(req: Request, res: Response) {
        try {
            const emprestimo = await selectTable.All('Emprestimos')

            res.status(200).json({
                data: {
                    message: 'Empréstimos Encontrados com Sucesso!',
                    data: emprestimo
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar Empréstimos" });
        }
    },

    async listById(req: Request, res: Response) {
        const id = req.params.id;

        try {
            const emprestimo = await selectTable.ById('Emprestimos', id.toString());

            if (!emprestimo) {
                return res.status(404).json({ error: "Empréstimo não encontrado." });
            }

            res.status(200).json({
                data: {
                    message: 'Empréstimo Encontrado com Sucesso!',
                    data: emprestimo
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar empréstimo" });
        }
    },

    async create(req: Request, res: Response) {
        const data = req.body;

        try {
            await insertTable.insert('Emprestimos', data)

            res.status(200).json({
                data: {
                    message: 'Empréstimo Inserido com Sucesso!',
                    data
                }
            })
        } catch (error) {
            res.status(500).json({
                message: 'Não foi possível inserir o empréstimo',
            })
        }
    },

    async update(req: Request, res: Response) {
        const { id } = req.params
        const data = req.body

        try {
            await updateTable.update('Emprestimos', id.toString(), data)

            res.status(200).json({
                data: {
                    message: 'Empréstimo Atualizado com Sucesso!',
                    data
                }
            })
        } catch (error) {
            res.status(500).json({ message: "Não foi possível atualizar o empréstimo" })
        }

    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;

        try {
            await deleteTable.delete('Emprestimos', id.toString());

            res.status(200).json({ message: "Empréstimo deletado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: "Não foi possível deletar o Empréstimo!" });
        }
    }
}