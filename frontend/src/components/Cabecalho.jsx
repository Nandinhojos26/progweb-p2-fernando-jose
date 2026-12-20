export default function Cabecalho({ titulo, subtitulo }) {
  return (
    <header className="cabecalho py-4 mb-4">
      <div className="container">
        <h1 className="h3 mb-1">{titulo}</h1>

        <p className="mb-0">
          {subtitulo}
        </p>
      </div>
    </header>
  );
}