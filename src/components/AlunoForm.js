// src/components/AlunoForm.js
import React, { useState } from 'react';
import axios from 'axios';

function AlunoForm({ onAlunoCadastrado, apiUrl }) {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    data_nascimento: '',
    cpf: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(apiUrl, { aluno: formData });
      alert('Aluno cadastrado com sucesso!');
      setFormData({ nome: '', email: '', data_nascimento: '', cpf: '' }); // Limpa o form
      onAlunoCadastrado(); // Atualiza a lista
    } catch (error) {
      alert('Erro ao cadastrar aluno.');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="text" name="cpf" value={formData.cpf} onChange={handleChange} placeholder="🔢 CPF (somente números)" required />
      <input type="text" name="nome" value={formData.nome} onChange={handleChange} placeholder="👤 Nome completo" required />
      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="✉️ E-mail" required />
      <input type="date" name="data_nascimento" value={formData.data_nascimento} onChange={handleChange} required />
      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default AlunoForm;