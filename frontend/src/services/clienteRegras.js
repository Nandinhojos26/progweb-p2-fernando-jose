// Formata o CPF para apresentação na tabela.
export function formatarCpf(cpf) {
  return (cpf ?? '').replace(
    /^(\d{3})(\d{3})(\d{3})(\d{2})$/,
    '$1.$2.$3-$4'
  );
}

// Formata telefones fixos e celulares.
export function formatarTelefone(telefone) {
  if (!telefone) return '—';

  const numeros = telefone.replace(/\D/g, '');

  if (numeros.length === 11) {
    return numeros.replace(
      /^(\d{2})(\d{5})(\d{4})$/,
      '($1) $2-$3'
    );
  }

  if (numeros.length === 10) {
    return numeros.replace(
      /^(\d{2})(\d{4})(\d{4})$/,
      '($1) $2-$3'
    );
  }

  return telefone;
}

// Limpa e valida os dados do formulário.
export function prepararCliente({
  nome, cpf, telefone, email
}) {
  const dados = {
    nome: (nome ?? '').trim(),
    cpf: (cpf ?? '').replace(/\D/g, ''),
    telefone: (telefone ?? '').replace(/\D/g, '') || null,
    email: (email ?? '').trim() || null
  };

  if (!dados.nome) {
    throw new Error('Informe o nome do cliente.');
  }

  if (dados.cpf.length !== 11) {
    throw new Error('O CPF precisa ter 11 dígitos.');
  }

  if (
    dados.telefone &&
    ![10, 11].includes(dados.telefone.length)
  ) {
    throw new Error('Informe um telefone válido com DDD.');
  }

  if (
    dados.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)
  ) {
    throw new Error('Informe um e-mail válido.');
  }

  return dados;
}