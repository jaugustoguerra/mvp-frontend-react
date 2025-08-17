// src/components/AlunoSearch.js
import React, { useState } from 'react';
import axios from 'axios';

function AlunoSearch({ apiUrl, onAlunoDeletado }) {
  const [cpfBusca, setCpfBusca] = useState('');
  const [alunoEncontrado, setAlunoEncontrado] = useState(null);
  const [mensagemErro, setMensagemErro] = useState('');

  const buscarAluno = async () => {
    if (!cpfBusca) {
      alert("Informe um CPF para buscar.");
      return;
    }
    try {
      setMensagemErro('');
      const response = await axios.get(`${apiUrl}/${cpfBusca}`);
      setAlunoEncontrado(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setMensagemErro('Aluno não encontrado.');
      } else {
        setMensagemErro('Erro ao buscar aluno.');
        console.error(error);
      }
      setAlunoEncontrado(null);
    }
  };

  const deletarAluno = async (cpf) => {
    if (window.confirm(`Tem certeza que deseja excluir o aluno com CPF ${cpf}?`)) {
      try {
        await axios.delete(`${apiUrl}/${cpf}`);
        alert('Aluno excluído com sucesso!');
        setAlunoEncontrado(null); // Limpa o resultado da busca
        onAlunoDeletado(); // Atualiza a lista principal
      } catch (error) {
        alert('Erro ao excluir aluno.');
        console.error(error);
      }
    }
  };
  
  // Função para formatar a data que vem no formato 'YYYY-MM-DD'
  const formatarData = (dataISO) => {
    if (!dataISO) return "";
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
  };


  return (
    <div>
      <div className="form buscar-form">
        <input
          type="text"
          value={cpfBusca}
          onChange={(e) => setCpfBusca(e.target.value)}
          placeholder="🔍 Digite o CPF do aluno"
        />
        <button type="button" onClick={buscarAluno}>Buscar</button>
      </div>

      <div id="resultadoBusca" className="card-container">
        {mensagemErro && <p style={{ color: 'red' }}>{mensagemErro}</p>}
        {alunoEncontrado && (
          <div className="card">
            <strong>{alunoEncontrado.nome}</strong><br />
            CPF: {alunoEncontrado.cpf}<br />
            Email: {alunoEncontrado.email}<br />
            Nascimento: {formatarData(alunoEncontrado.data_nascimento)}<br />
            <button
              onClick={() => deletarAluno(alunoEncontrado.cpf)}
              style={{ backgroundColor: '#e74c3c', marginTop: '10px' }}
            >
              Excluir Aluno
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AlunoSearch;