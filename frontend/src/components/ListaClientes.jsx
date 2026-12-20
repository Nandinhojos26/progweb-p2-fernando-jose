import ItemCliente from './ItemCliente.jsx';

export default function ListaClientes({
  clientes,
  onRemover
}) {
  if (clientes.length === 0) {
    return (
      <div className="text-center py-5">
        <h3 className="h6">
          Nenhum cliente cadastrado
        </h3>

        <p className="text-muted mb-0">
          Utilize o formulário para cadastrar
          o primeiro cliente.
        </p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">

        <caption className="visually-hidden">
          Clientes cadastrados na Moral Cell
        </caption>

        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nome</th>
            <th scope="col">CPF</th>
            <th scope="col">Telefone</th>
            <th scope="col">E-mail</th>
            <th scope="col" className="text-end">
              Ações
            </th>
          </tr>
        </thead>

        <tbody>
          {clientes.map((cliente) => (
            <ItemCliente
              key={cliente.id}
              cliente={cliente}
              onRemover={onRemover}
            />
          ))}
        </tbody>

      </table>
    </div>
  );
}