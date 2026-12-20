const CLASSES = {
  sucesso: 'alert-success',
  erro: 'alert-danger',
  carregando: 'alert-info'
};

const PREFIXOS = {
  sucesso: 'Sucesso: ',
  erro: 'Erro: ',
  carregando: 'Aguarde: '
};

export default function Aviso({ aviso }) {
  return (
    <div role="status" aria-live="polite">
      {aviso && (
        <div className={`alert ${CLASSES[aviso.tipo]}`}>
          <strong>{PREFIXOS[aviso.tipo]}</strong>
          {aviso.texto}
        </div>
      )}
    </div>
  );
}