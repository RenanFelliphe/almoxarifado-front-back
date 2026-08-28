import { Request, Response } from 'express';
import { insertTable } from '../services/insertTable';
import { selectTable } from '../services/selectTable';
import { updateTable } from '../services/updateTable';
import { deleteTable } from '../services/deleteTable';

export const alunosController = {
    async list(req: Request, res: Response) {
        try {
            const aluno = await selectTable.All('Alunos')

            res.status(200).json({
                data: {
                    message: 'Alunos Encontrados com Sucesso!',
                    data: aluno
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar alunos" });
        }
    },

    async listById(req: Request, res: Response) {
        const id = req.params.id;

        try {
            const aluno = await selectTable.ById('Alunos', id.toString());

            if (!aluno) {
                return res.status(404).json({ error: "Aluno não encontrado." });
            }

            res.status(200).json({
                data: {
                    message: 'Aluno Encontrado com Sucesso!',
                    data: aluno
                }
            });
        } catch (error) {
            res.status(500).json({ error: "Erro ao buscar aluno" });
        }
    },

    async create(req: Request, res: Response) {
        const data = req.body;

        try {
            await insertTable.insert('Alunos', data)

            res.status(200).json({
                data: {
                    message: 'Aluno Inserido com Sucesso!',
                    data
                }
            })
        } catch (error) {
            res.status(500).json({
                message: 'Não foi possível inserir o aluno',
            })
        }
    },

    async update(req: Request, res: Response) {
        const { id } = req.params
        const data = req.body

        try {
            await updateTable.update('Alunos', id.toString(), data)

            res.status(200).json({
                data: {
                    message: 'Aluno Atualizado com Sucesso!',
                    data
                }
            })
        } catch (error) {
            res.status(500).json({ message: "Não foi possível atualizar o aluno" })
        }

    },

    async delete(req: Request, res: Response) {
        const { id } = req.params;

        try {
            await deleteTable.delete('Alunos', id.toString());

            res.status(200).json({ message: "Aluno deletado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: "Não foi possível deletar o aluno!" });
        }
    }
}