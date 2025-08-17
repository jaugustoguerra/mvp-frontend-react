import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; 

import AlunoForm from './components/AlunoForm';
import AlunoList from './components/AlunoList';
import AlunoSearch from './components/AlunoSearch';

const API_URL = 'http://localhost:5000/api/v1/alunos'; 

function App() {
  const [alunos, setAlunos] = useState([]);

  const carregarAlunos = async () => {
    try {
      const response = await axios.get(API_URL);
      setAlunos(response.data);
    } catch (error) {
      console.error("Erro ao carregar alunos:", error);
    }
  };

  useEffect(() => {
    carregarAlunos();
  }, []);

  return (
    <div className="container">
      <h1>📘 Cadastro de Alunos</h1>
      <AlunoForm onAlunoCadastrado={carregarAlunos} apiUrl={API_URL} />
      <AlunoSearch apiUrl={API_URL} onAlunoDeletado={carregarAlunos}/>

      <h2 className="centralizado">🎓 Lista de Alunos</h2>
      <AlunoList alunos={alunos} />
    </div>
  );
}

export default App;