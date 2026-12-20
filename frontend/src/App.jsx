import { useState, useRef } from 'react';

import Cabecalho from './components/Cabecalho.jsx';
import Aviso from './components/Aviso.jsx';
import FormCliente from './components/FormCliente.jsx';
import ListaClientes from './components/ListaClientes.jsx';

import { clientesIniciais } from './data/clientes.js';
import { prepararCliente } from './services/clienteRegras.js';

export default function App() {
  const [clientes, setClientes] = useState(clientesIniciais);
  const [aviso, setAviso] = useState(null);

  const tituloListaRef = useRef(null);

  function cadastrar(campos) {
    try {
      const dados = prepararCliente(campos);

      const cpfDuplicado = clientes.some(
        (cliente) => cliente.cpf === dados.cpf
      );

      if (cpfDuplicado) {
        throw new Error(
          'Já existe um cliente cadastrado com este CPF.'
        );
      }

      const id =
        Math.max(0, ...clientes.map((c) => c.id)) + 1;

      setClientes([
        ...clientes,
        { id, ...dados }
      ]);

      setAviso({
        tipo: 'sucesso',
        texto: `Cliente ${dados.nome} cadastrado com sucesso.`
      });

      return true;

    } catch (erro) {
      setAviso({
        tipo: 'erro',
        texto: erro.message
      });

      return false;
    }
  }

  function remover(cliente) {
    const confirmou = window.confirm(
      `Deseja realmente remover o cliente ${cliente.nome}?`
    );

    if (!confirmou) return;

    setClientes(
      clientes.filter((c) => c.id !== cliente.id)
    );

    setAviso({
      tipo: 'sucesso',
      texto: `Cliente ${cliente.nome} removido com sucesso.`
    });

    // Preserva a melhoria de acessibilidade da Semana 6.
    tituloListaRef.current?.focus();
  }

  return (
    <>
      <Cabecalho
        titulo="Moral Cell"
        subtitulo="Sistema de gerenciamento de assistência técnica"
      />

      <main className="container pb-5">

        <h2 className="h4 mb-4">
          Gerenciamento de clientes
        </h2>

        <Aviso aviso={aviso} />

        <div className="row g-4">

          <section
            className="col-lg-4"
            aria-labelledby="titulo-form"
          >
            <div className="card shadow-sm">

              <div className="card-header">
                <h3 id="titulo-form" className="h5 mb-0">
                  Novo cliente
                </h3>
              </div>

              <div className="card-body">
                <FormCliente onCadastrar={cadastrar} />
              </div>

            </div>
          </section>

          <section
            className="col-lg-8"
            aria-labelledby="titulo-lista"
          >
            <div className="card shadow-sm">

              <div className="card-header">
                <h3
                  id="titulo-lista"
                  ref={tituloListaRef}
                  tabIndex={-1}
                  className="h5 mb-0"
                >
                  Clientes ({clientes.length})
                </h3>
              </div>

              <div className="card-body">
                <ListaClientes
                  clientes={clientes}
                  onRemover={remover}
                />
              </div>

            </div>
          </section>

        </div>

      </main>

      <footer className="text-center text-muted py-3">
        Moral Cell — Assistência Técnica
      </footer>
    </>
  );
}