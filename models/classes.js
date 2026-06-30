const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "cidadao_seguro"
});

 /* EXEMPLO DE CLASSE PARA CADASTRO 
class Pagamento {
    constructor(numero, matricula_professor, horas_trabalhadas, valor_hora,data_pag, salario) {
        this.numero = numero;
        this.matricula_professor = matricula_professor;
        this.horas_trabalhadas = horas_trabalhadas;
        this.valor_hora = valor_hora;
        this.data_pag = data_pag;
        this.salario = salario;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO pag_professor (matricula_professor, horas_trabalhadas, valor_hora, data_pag, salario)
            VALUES (?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [
            this.matricula_professor,
            this.horas_trabalhadas,
            this.valor_hora,
            this.data_pag,
            this.salario
        ], callback);
    }

    buscarDados(callback) {
        const sql = `
            SELECT 
                pag_professor.*, professores.nome AS nome_professor
            FROM
                pag_professor
                    LEFT JOIN
                professores ON professores.matricula = pag_professor.matricula_professor
        `;

        conexao.query(sql, callback);
    }

    editarDados(callback) {
        const sql = `
            UPDATE pag_professor
            SET matricula_professor = ?, horas_trabalhadas = ?, valor_hora = ?, data_pag = ?, salario = ?
            WHERE numero = ?
        `;
        conexao.query(sql, [
            this.matricula_professor,
            this.horas_trabalhadas,
            this.valor_hora,
            this.data_pag,
            this.salario,
            this.numero
        ], callback);
    }

    apagarDados(callback) {
        const sql = `
            DELETE FROM pag_professor
            WHERE numero = ?
        `;
        conexao.query(sql, [this.numero], callback);
    }
}
*/

class Pessoa {
    constructor(nome, cpf, email, telefone) {
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
    }
}

class Agente extends Pessoa {
    constructor(id_agente, nome, cpf, email, telefone, matricula, cargo, turno) {
        super(nome, cpf, email, telefone);
        this.idAgente = id_agente;
        this.matricula = matricula;
        this.cargo = cargo;
        this.turno = turno; 
    }
    cadastrar(callback) {
        const sql = `
            INSERT INTO agente (nome, cpf, email, telefone, matricula, cargo, turno)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.matricula, this.cargo, this.turno], callback);
    }
    buscarDados(callback) {
        const sql = `
            SELECT * FROM agente
        `;
        conexao.query(sql, callback);
    }
    editarDados(callback) {
        const sql = `
            UPDATE agente
            SET nome = ?, cpf = ?, email = ?, telefone = ?, matricula = ?, cargo = ?, turno = ?
            WHERE id_agente = ?
        `;
        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.matricula, this.cargo, this.idAgente, this.turno], callback);
    }
    apagarDados(callback) {
        const sql = `
            DELETE FROM agente
            WHERE id_agente = ?
        `;
        conexao.query(sql, [this.idAgente], callback);
    }
}

class Cidadao extends Pessoa {
    constructor(id_cidadao, nome, cpf, email, telefone, endereco, data_nascimento) {
        super(nome, cpf, email, telefone);
        this.idCidadao = id_cidadao;
        this.endereco = endereco;
        this.dataNascimento = data_nascimento;
    }
    cadastrar(callback) {
        const sql = `
            INSERT INTO cidadao (nome, cpf, email, telefone, endereco, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.endereco, this.dataNascimento], callback);
    }
    buscarDados(callback) {
        const sql = `
            SELECT * FROM cidadao
        `;
        conexao.query(sql, callback);
    }
    editarDados(callback) {
        const sql = `
            UPDATE cidadao
            SET nome = ?, cpf = ?, email = ?, telefone = ?, endereco = ?, data_nascimento = ?
            WHERE id_cidadao = ?
        `;
        conexao.query(sql, [this.nome, this.cpf, this.email, this.telefone, this.endereco, this.dataNascimento, this.idCidadao], callback);
    }
    apagarDados(callback) {
        const sql = `
            DELETE FROM cidadao
            WHERE id_cidadao = ?
        `;
        conexao.query(sql, [this.idCidadao], callback);
    }
}

class Bairro {
    constructor(id_bairro, nome_bairro, zona, populacao_estimada, observacoes) {
        this.idBairro = id_bairro;
        this.nomeBairro = nome_bairro;
        this.zona = zona;
        this.popEstimada = populacao_estimada;
        this.obs = observacoes;
    }
    cadastrar(callback) {
        const sql = `
        INSERT INTO bairro (nome_bairro, zona, populacao_estimada, observacoes)
        VALUES (?, ?, ?, ?)
        `;
        conexao.query(sql, [this.nomeBairro, this.zona, this.popEstimada, this.obs], callback);
    }
    buscarDados(callback) {
        const sql = `
            SELECT * FROM bairro
        `;
        conexao.query(sql, callback);
    }
    editarDados(callback) {
        const sql = `
        UPDATE bairro
        SET nome_bairro = ?, zona = ?, populacao_estimada = ?, observacoes = ?
        WHERE id_bairro = ?
        `;
        conexao.query(sql, [this.idBairro, this.nomeBairro, this.zona, this.popEstimada, this.obs], callback);
    }
    apagarDados(callback) {
        const sql = `
            DELETE FROM bairro
            WHERE id_bairro = ?
        `;
        conexao.query(sql, [this.idBairro], callback);
    }
}

class Ocorrencia {
    constructor(id_ocorrencia, id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status) {
        this.idOcorrencia = id_ocorrencia;
        this.idCidadao = id_cidadao;
        this.idAgente = id_agente;
        this.idBairro = id_bairro;
        this.tipoOcorrencia = tipo_ocorrencia;
        this.descricao = descricao;
        this.dataHora = data_hora;
        this.status = status;
    }
    cadastrar(callback) {
        const sql = `
        INSERT INTO ocorrencia (id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        conexao.query(sql, [this.idCidadao, this.idAgente, this.idBairro, this.tipoOcorrencia, this.descricao, this.dataHora, this.status], callback);
    }
    buscarDados(callback) {
        const sql = `
        SELECT * FROM ocorrencia
        `;
        conexao.query(sql, callback)
    }
    editarDados(callback) {
        const sql = `
        UPDATE ocorrencia
        SET id_cidadao = ?, id_agente = ?, id_bairro = ?, tipo_ocorrencia = ?, descricao = ?, data_hora = ?, status =?
        WHERE id_ocorrencia = ?
        `;
        conexao.query(sql, [this.idOcorrencia, this.idCidadao, this.idAgente, this.idBairro, this.tipoOcorrencia, this.descricao, this.dataHora, this.status], callback)
    }
    apagarDados(callback) {
        const sql = `
            DELETE FROM ocorrencia
            WHERE id_ocorrencia = ?
        `;
        conexao.query(sql, [this.idOcorrencia], callback);
    }
}

module.exports = { 
    Agente, 
    Cidadao,
    Bairro,
    Ocorrencia
};