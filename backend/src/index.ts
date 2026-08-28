import express from "express";
import cors from "cors";
import { db } from './connection/index';
import { selectTable } from './services/selectTable'
import { alunosController } from './controllers/alunosController';
import { equipamentosController } from './controllers/equipamentosController';
import { emprestimosController } from './controllers/emprestimosController';

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

const corsOptions = {
    origin: "*"
}

app.use(cors(corsOptions));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

app.get("/", (req, res) => {
    res.status(200).json({ message: `Servidor backend encontrado na porta ${PORT}` });
})

// ROTAS ALUNOS
app.get("/alunos", alunosController.list);
app.get("/alunos/:id", alunosController.listById);
app.post('/alunos', alunosController.create);
app.put('/alunos/:id', alunosController.update);
app.delete('/alunos/:id', alunosController.delete);

// ROTAS EQUIPAMENTOS
app.get("/equipamentos", equipamentosController.list);
app.get("/equipamentos/:id", equipamentosController.listById);
app.post('/equipamentos', equipamentosController.create);
app.put('/equipamentos/:id', equipamentosController.update);
app.delete('/equipamentos/:id', equipamentosController.delete);

// ROTAS EMPRÉSTIMOS
app.get("/emprestimos", emprestimosController.list);
app.get("/emprestimos/:id", emprestimosController.listById);
app.post('/emprestimos', emprestimosController.create);
app.put('/emprestimos/:id', emprestimosController.update);
app.delete('/emprestimos/:id', emprestimosController.delete);

