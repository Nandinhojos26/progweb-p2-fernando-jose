import {
  formatarCpf,
  formatarTelefone
} from '../services/clienteRegras.js';

export default function ItemCliente({
  cliente,
  onRemover
}) {
  return (
    <tr>
      <td>{cliente.id}</td>

      <td>{cliente.nome}</td>

      <td className="text-nowrap">
        {formatarCpf(cliente.cpf)}
      </td>

      <td className="text-nowrap">
        {formatarTelefone(cliente.telefone)}
      </td>

      <td>{cliente.email ?? '—'}</td>

      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(cliente)}
          aria-label={`Remover ${cliente.nome}`}
        >
          Remover
        </button>
      </td>
    </tr>
  );
}