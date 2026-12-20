import { useState } from 'react';

export default function FormCliente({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();

    const sucesso = onCadastrar({
      nome,
      cpf,
      telefone,
      email
    });

    if (sucesso) {
      setNome('');
      setCpf('');
      setTelefone('');
      setEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>

      <div className="mb-3">
        <label htmlFor="cli-nome" className="form-label">
          Nome completo *
        </label>

        <input
          id="cli-nome"
          type="text"
          className="form-control"
          autoComplete="name"
          value={nome}
          required
          onChange={(e) => setNome(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="cli-cpf" className="form-label">
          CPF *
        </label>

        <input
          id="cli-cpf"
          type="text"
          className="form-control"
          inputMode="numeric"
          placeholder="000.000.000-00"
          maxLength={14}
          value={cpf}
          required
          onChange={(e) => setCpf(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="cli-telefone" className="form-label">
          Telefone (opcional)
        </label>

        <input
          id="cli-telefone"
          type="tel"
          className="form-control"
          autoComplete="tel-national"
          placeholder="(83) 99999-9999"
          maxLength={15}
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="cli-email" className="form-label">
          E-mail (opcional)
        </label>

        <input
          id="cli-email"
          type="email"
          className="form-control"
          autoComplete="email"
          placeholder="cliente@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <p className="small text-muted">
        * Campos obrigatórios
      </p>

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        Cadastrar cliente
      </button>

    </form>
  );
}