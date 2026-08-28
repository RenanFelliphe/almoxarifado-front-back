import { Request, Response } from 'express';
import { insertTable } from '../services/insertTable';
import { selectTable } from '../services/selectTable';
import { updateTable } from '../services/updateTable';
import { deleteTable } from '../services/deleteTable';

export const equipamentosController = {
    async list(req: Request, res: Response) {
        try {
            const Equipamento = await selectTable.All('Equipamentos')

            res.status(200).json({
                data: {
                    message: 'Equipamentos Encontrados com Sucesso!',
                    data: Equipamento
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar Equipamentos" });
        }
    },

    async listById(req: Request, res: Response) {
        const id = req.params.id;

        try {
            const Equipamento = await selectTable.ById('Equipamentos', id.toString());

            if (!Equipamento) {
                return res.status(404).json({ error: "Equipamento não encontrado." });
            }

            res.status(200).json({
                data: {
                    message: 'Equipamento Encontrado com Sucesso!',
                    data: Equipamento
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar Equipamento" });
        }
    },

    async create(req: Request, res: Response) {
        const data = req.body;

        try {
            await insertTable.insert('Equipamentos', data)

            res.status(200).json({
                data: {
                    message: 'Equipamento Inserido com Sucesso!',
                    data
                }
            })
        } catch (error) {
            res.status(500).json({
                message: 'Não foi possível inserir o Equipamento',
            })
        }
    },

    async update(req: Request, res: Response) {
        const { id } = req.params
        const data = req.body

        try {
            await updateTable.update('Equipamentos', id.toString(), data)

            res.status(200).json({
                data: {
                    message: 'Equipamento Atualizado com Sucesso!',
                    data
                }
            })
        } catch (error) {
            res.status(500).json({ message: "Não foi possível atualizar o Equipamento" })
        }

    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;

        try {
            await deleteTable.delete('Equipamentos', id.toString());

            res.status(200).json({ message: "Equipamento deletado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: "Não foi possível deletar o Equipamento!" });
        }
    }
}