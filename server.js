const express = require("express");
const path = require("path");

const { Agente, Cidadao, Bairro, Ocorrencia } = require("./models/classes");

const app = express();
const porta = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

/* EXEMPLO DE ROTA PARA CADASTRO 
app.post("/cadastrar-professor", (req, res) => {
    const { nome, email, formacao } = req.body;

    const professor = new Professor(nome, email, formacao);

    professor.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar professor:", erro);
            return res.send("Erro ao cadastrar professor.");
        }
        res.redirect("/cadastro-professor.html?sucesso=true");
    });
});
*/

//------------------------------
// Rotas para cadastro
//------------------------------

app.post("/cadastrar-agente", (req, res) => {
    const { nome, cpf, email, telefone, matricula, cargo, turno } = req.body;

    const agente = new Agente(null, nome, cpf, email, telefone, matricula, cargo, turno);

    agente.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar agente:", erro);
            return res.send("Erro ao cadastrar agente.");
        }
        res.redirect("/cadastro-agente.html?sucesso=true");
    });
});

app.post("/cadastrar-cidadao", (req, res) => {
    const { nome, cpf, email, telefone, endereco, data_nascimento } = req.body;

    const cidadao = new Cidadao(null, nome, cpf, email, telefone, endereco, data_nascimento);

    cidadao.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar cidadao:", erro);
            return res.send("Erro ao cadastrar cidadao.");
        }
        res.redirect("/cadastro-cidadao.html?sucesso=true");
    });
});


app.post("/cadastrar-bairro", (req, res) => {
    const { nome_bairro, zona, populacao_estimada, observacoes } = req.body;
    
    const bairro = new Bairro(null, nome_bairro, zona, populacao_estimada, observacoes);

    bairro.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar bairro:", erro);
            return res.send("Erro ao cadastrar bairro.");
        }
        res.redirect("/cadastro-bairro.html?sucesso=true");
    });
});

//------------------------------
// Rotas para buscar Dados
//------------------------------
app.get("/api/buscar-cidadaos", (req, res) => {
    const cidadaos = new Cidadao();
    cidadaos.buscarDados((erro, cidadaos) => {
        if (erro) {
            console.log("Erro ao buscar cidadãos:", erro);
            return res.send("Erro ao buscar cidadãos.");
        }
        res.json(cidadaos);
    });
});

app.get("/api/buscar-agentes", (req, res) => {
    const agentes = new Agente();
    agentes.buscarDados((erro, agentes) => {
        if (erro) {
            console.log("Erro ao buscar agentes:", erro);
            return res.send("Erro ao buscar agentes.");
        }
        res.json(agentes);
    });
});

app.get("/api/buscar-bairros", (req, res) => {
    const bairros = new Bairro();
    bairros.buscarDados((erro, bairros) => {
        if (erro) {
            console.log("Erro ao buscar bairros:", erro);
            return res.send("Erro ao buscar bairros.");
        }
        res.json(bairros);
    });
});


//------------------------------
// Rotas para editar Dados
//------------------------------



//------------------------------
// Rotas para apagar Dados
//------------------------------




app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});