// src/components/AlunoList.js
import React from 'react';

function AlunoList({ alunos }) {
  // Função para formatar a data que vem no formato 'YYYY-MM-DD'
  const formatarData = (dataISO) => {
    if (!dataISO) return "";
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  return (
    <div id="alunos" className="card-container">
      {alunos.length === 0 ? (
        <p>Nenhum aluno cadastrado.</p>
      ) : (
        alunos.map(aluno => (
          <div className="card" key={aluno.id}>
            <strong>ID: {aluno.id}</strong><br />
            <strong>{aluno.nome}</strong><br />
            Email: {aluno.email}<br />
            Nascimento: {formatarData(aluno.data_nascimento)}<br />
            CPF: {aluno.cpf}<br />
          </div>
        ))
      )}
    </div>
  );
}

export default AlunoList;