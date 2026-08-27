import express from "express";
import cors from "cors";
import { db } from './connection/index';
import { selectTable } from './services/selectTable'

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

const corsOptions = {
    origin: "*"
}

app.use(cors(corsOptions));

app.get("/", (req, res) => {
    res.status(200).json({ message: `Servidor backend encontrado na porta ${PORT}` });
})

app.get("/alunos", async (req, res) => {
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
});

app.get("/alunos/:id", async (req, res) => {
    const id = req.params.id;

    try {
        const aluno = await selectTable.ById('Alunos', id);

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
});

app.post('/alunos', (req, res) => { })
app.put('/alunos', (req, res) => { })
app.delete('/alunos', (req, res) => { })

app.get('/equipamentos', (req, res) => { })
app.post('/equipamentos', (req, res) => { })
app.put('/equipamentos', (req, res) => { })
app.delete('/equipamentos', (req, res) => { })

app.get('/devolucaos', (req, res) => { })
app.post('/devolucaos', (req, res) => { })
app.put('/devolucaos', (req, res) => { })
app.delete('/devolucaos', (req, res) => { })

app.get('/emprestimos', (req, res) => { })
app.post('/emprestimos', (req, res) => { })
app.put('/emprestimos', (req, res) => { })
app.delete('/emprestimos', (req, res) => { })



app.get("/equipamentos", async (req, res) => {

    try {
        const users = await db('Equipamentos')

        res.status(200).json({
            data: {
                message: 'Equipamentos Encontrados Com Sucesso!',
                data: users
            }
        });
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar equipamentos" });
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
