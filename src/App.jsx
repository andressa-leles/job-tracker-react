import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [candidaturas, setCandidaturas] = useState([]);
  const [filtroStatus, setFiltroStatus] = useState('todos');

  // Campos do formulário
  const [nomeEmpresa, setNomeEmpresa] = useState('');
  const [vagasAfirmativas, setVagasAfirmativas] = useState(false);
  const [cargo, setCargo] = useState('');
  const [dataCandidatura, setDataCandidatura] = useState('');
  const [statusCandidatura, setStatusCandidatura] = useState('Pendente');
  const [linkVaga, setLinkVaga] = useState('');

  // Controle de edição, alerta e modal de exclusão
  const [editandoVaga, setEditandoVaga] = useState(null);
  const [alerta, setAlerta] = useState(null);
  const [idParaExcluir, setIdParaExcluir] = useState(null);

  const API_URL = 'http://localhost:8080';

  const exibirAlerta = (mensagem, tipo = 'sucesso') => {
    setAlerta({ mensagem, tipo });
    setTimeout(() => {
      setAlerta(null);
    }, 3000);
  };

  const carregarCandidaturas = async () => {
    try {
      const resposta = await fetch(`${API_URL}/candidaturas`);
      const dados = await resposta.json();
      setCandidaturas(dados);
    } catch (erro) {
      console.error('Erro ao buscar candidaturas:', erro);
    }
  };

  useEffect(() => {
    const buscarDadosIniciais = async () => {
      try {
        const resposta = await fetch(`${API_URL}/candidaturas`);
        const dados = await resposta.json();
        setCandidaturas(dados);
      } catch (erro) {
        console.error('Erro ao buscar candidaturas:', erro);
      }
    };

    buscarDadosIniciais();
  }, []);

  const limparFormulario = () => {
    setNomeEmpresa('');
    setVagasAfirmativas(false);
    setCargo('');
    setDataCandidatura('');
    setStatusCandidatura('Pendente');
    setLinkVaga('');
    setEditandoVaga(null);
  };

  const handlePrepararEdicao = (vaga) => {
    setEditandoVaga(vaga);
    setNomeEmpresa(vaga.empresa?.nome || '');
    setVagasAfirmativas(Boolean(vaga.empresa?.vagasAfirmativas));
    setCargo(vaga.cargo || '');
    setDataCandidatura(vaga.dataCandidatura || '');
    setStatusCandidatura(vaga.statusCandidatura || 'Pendente');
    setLinkVaga(vaga.linkVaga || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSalvarVaga = async (e) => {
    e.preventDefault();

    try {
      if (editandoVaga) {
        await fetch(`${API_URL}/candidaturas/${editandoVaga.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editandoVaga.id,
            usuario: { id: 1 },
            empresa: { id: editandoVaga.empresa?.id || 1 },
            cargo,
            dataCandidatura,
            statusCandidatura,
            linkVaga
          })
        });

        exibirAlerta('Vaga atualizada com sucesso!', 'informacao');
      } else {
        const respEmpresa = await fetch(`${API_URL}/empresas`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nome: nomeEmpresa,
            setor: 'Tecnologia',
            site: linkVaga,
            vagasAfirmativas
          })
        });
        const empresaCriada = await respEmpresa.json();

        await fetch(`${API_URL}/candidaturas`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            usuario: { id: 1 },
            empresa: { id: empresaCriada.id },
            cargo,
            dataCandidatura,
            statusCandidatura,
            linkVaga
          })
        });

        exibirAlerta('Vaga adicionada com sucesso!', 'sucesso');
      }

      limparFormulario();
      carregarCandidaturas();
    } catch (erro) {
      console.error('Erro ao salvar candidatura:', erro);
      exibirAlerta('Erro ao conectar com a API!', 'erro');
    }
  };

  const confirmarExclusao = async () => {
    if (!idParaExcluir) return;
    try {
      await fetch(`${API_URL}/candidaturas/${idParaExcluir}`, {
        method: 'DELETE'
      });
      setIdParaExcluir(null);
      exibirAlerta('Vaga removida com sucesso!', 'erro');
      carregarCandidaturas();
    } catch (erro) {
      console.error('Erro ao excluir:', erro);
    }
  };

  const getClasseStatus = (status) => {
    if (!status) return 'status-pendente';
    const normalizado = status
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-');
    return `status-${normalizado}`;
  };

  const vagasFiltradas = candidaturas.filter((vaga) => {
    if (filtroStatus === 'todos') return true;
    return vaga.statusCandidatura?.toLowerCase() === filtroStatus.toLowerCase();
  });

  //Cálculos automáticos para 4 cards de resumo

  const totalVagas = candidaturas.length;

  const totalEntrevistas = candidaturas.filter(
    (vaga) => vaga.statusCandidatura?.toLowerCase() === 'entrevista'
  ).length

  const totalAfirmativas = candidaturas.filter(
    (vaga) => vaga.empresa?.vagasAfirmativas === true
  ).length

  const totalContratado = candidaturas.filter(
    (vaga) => vaga.statusCandidatura?.toLowerCase() === 'contratado'
  ).length

  return (
    <>
      <div id="alertas-container">
        {alerta && (
          <div className={`alerta ${alerta.tipo} mostrar`}>
            {alerta.mensagem}
          </div>
        )}
      </div>

      {idParaExcluir && (
        <div className="modal">
          <div className="modal-content">
            <p>Tem certeza que deseja excluir esta candidatura?</p>
            <div className="modal-actions">
              <button
                type="button"
                className="modal-button confirm"
                onClick={confirmarExclusao}
              >
                Confirmar
              </button>
              <button
                type="button"
                className="modal-button cancel"
                onClick={() => setIdParaExcluir(null)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

    <header>
        <div className="header-conteudo">
          <div className="header-marca">
            <span className="header-icone">💼</span>
            <div>
              <h1>Job Tracker</h1>
              <p>Acompanhe suas candidaturas de forma simples e organizada</p>
            </div>
          </div>

          <div className="header-badge">
            <span>🌍 ODS 4, 5, 8 &amp; 10</span>
            <small>Carreira &amp; Vagas Afirmativas</small>
          </div>
        </div>
      </header>

      <main>
      <section className="resumo-cards">
          <div className="card-metrica metrica-total">
            <span className="metrica-numero">{totalVagas}</span>
            <span className="metrica-label">Total de Vagas</span>
          </div>

          <div className="card-metrica metrica-entrevista">
            <span className="metrica-numero">{totalEntrevistas}</span>
            <span className="metrica-label">Em Entrevista</span>
          </div>

          <div className="card-metrica metrica-afirmativa">
            <span className="metrica-numero">{totalAfirmativas}</span>
            <span className="metrica-label">Vagas Afirmativas</span>
          </div>

          <div className="card-metrica metrica-contratado">
            <span className="metrica-numero">{totalContratado}</span>
            <span className="metrica-label">Contratado</span>
          </div>
        </section>

        <section className="nova-vaga">
          <h2>{editandoVaga ? 'Editar Vaga' : 'Adicionar Nova Vaga'}</h2>
          <form id="form-vaga" onSubmit={handleSalvarVaga}>
            <div className="campo">
              <label htmlFor="empresa">Empresa:</label>
              <input
                type="text"
                id="empresa"
                value={nomeEmpresa}
                onChange={(e) => setNomeEmpresa(e.target.value)}
                disabled={Boolean(editandoVaga)}
                required
              />
            </div>

            <div className="campo-checkbox">
              <input
                type="checkbox"
                id="afirmativa"
                checked={vagasAfirmativas}
                onChange={(e) => setVagasAfirmativas(e.target.checked)}
                disabled={Boolean(editandoVaga)}
              />
              <label htmlFor="afirmativa">Empresa possui vagas afirmativas / diversidade</label>
            </div>

            <div className="campo">
              <label htmlFor="cargo">Cargo:</label>
              <input
                type="text"
                id="cargo"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="data">Data:</label>
              <input
                type="date"
                id="data"
                value={dataCandidatura}
                onChange={(e) => setDataCandidatura(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="status">Status:</label>
              <select
                id="status"
                value={statusCandidatura}
                onChange={(e) => setStatusCandidatura(e.target.value)}
                required
              >
                <option value="Pendente">Pendente</option>
                <option value="Aplicada">Aplicada</option>
                <option value="Entrevista">Entrevista</option>
                <option value="Em andamento">Em andamento</option>
                <option value="Recusado">Recusado</option>
                <option value="Contratado">Contratado</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="link">Link da Vaga (opcional):</label>
              <input
                type="url"
                id="link"
                placeholder="https://"
                value={linkVaga}
                onChange={(e) => setLinkVaga(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn-adicionar-vaga">
                {editandoVaga ? 'Salvar Alterações' : 'Adicionar'}
              </button>
              {editandoVaga && (
                <button
                  type="button"
                  className="btn-cancelar-edicao"
                  onClick={limparFormulario}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="filtro-vagas">
          <label htmlFor="filtro-status">Filtrar por status:</label>
          <select
            id="filtro-status"
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
          >
            <option value="todos">Todos</option>
            <option value="Pendente">Pendente</option>
            <option value="Aplicada">Aplicada</option>
            <option value="Entrevista">Entrevista</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Recusado">Recusado</option>
            <option value="Contratado">Contratado</option>
          </select>
        </section>

        <section>
          <h2>Minhas candidaturas</h2>
          <div id="vagas-container">
            {vagasFiltradas.length === 0 ? (
              <p>Nenhuma candidatura cadastrada.</p>
            ) : (
              vagasFiltradas.map((vaga) => (
                <div
                  key={vaga.id}
                  className={`vaga-card ${getClasseStatus(vaga.statusCandidatura)}`}
                >
                  <p><strong>Empresa:</strong> {vaga.empresa?.nome || 'Empresa'}</p>
                  <p><strong>Cargo:</strong> {vaga.cargo}</p>
                  <p><strong>Data:</strong> {vaga.dataCandidatura}</p>
                  <p><strong>Status:</strong> {vaga.statusCandidatura}</p>

                  {vaga.empresa?.vagasAfirmativas && (
                    <div>
                      <span className="badge-afirmativa">✨ Vaga Afirmativa</span>
                    </div>
                  )}

                  {vaga.linkVaga && (
                    <a href={vaga.linkVaga} target="_blank" rel="noreferrer">
                      Ver vaga
                    </a>
                  )}

                  <div className="botoes-card">
                    <button
                      type="button"
                      className="btn-editar"
                      onClick={() => handlePrepararEdicao(vaga)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn-deletar"
                      onClick={() => setIdParaExcluir(vaga.id)}
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <footer>
        <p>Desenvolvido por Andressa Leles</p>
      </footer>
    </>
  );
}

export default App;