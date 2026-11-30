/**
 * Representação demonstrativa de uma tela do tipo do SIC.
 * NÃO é captura real: dados e layout são fictícios, criados para o portfólio.
 */
const rows = [
  { client: 'Empresa Exemplo A', contract: 'CT-0001', sla: 'Em dia', status: 'Aprovado', tone: 'ok' },
  { client: 'Empresa Exemplo B', contract: 'CT-0002', sla: 'Atenção', status: 'Aguardando gestor', tone: 'wait' },
  { client: 'Empresa Exemplo C', contract: 'CT-0003', sla: 'Em dia', status: 'Aprovado', tone: 'ok' },
  { client: 'Empresa Exemplo D', contract: 'CT-0004', sla: 'Em dia', status: 'Em revisão', tone: 'wait' },
];

const menu = ['Clientes', 'Contratos', 'Atendimentos', 'Projetos', 'Relatórios'];

export function SicMock() {
  return (
    <figure className="mock">
      <div
        className="mock-window"
        role="img"
        aria-label="Interface ilustrativa: tela de contratos com menu lateral, filtros, tabela com status de SLA e aprovação, e ações de exportar PDF. Dados fictícios."
      >
        <div className="mock-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <p>Contratos</p>
        </div>
        <div className="mock-body" aria-hidden="true">
          <ul className="mock-menu">
            {menu.map((item) => (
              <li key={item} className={item === 'Contratos' ? 'is-active' : undefined}>
                {item}
              </li>
            ))}
          </ul>
          <div className="mock-main">
            <div className="mock-toolbar">
              <span className="mock-search">Buscar cliente ou contrato</span>
              <span className="mock-chip is-on">SLA</span>
              <span className="mock-chip">Status</span>
              <span className="mock-btn">Exportar PDF</span>
            </div>
            <div className="mock-table">
              <div className="mock-row mock-head">
                <span>Cliente</span>
                <span>Contrato</span>
                <span>SLA</span>
                <span>Aprovação</span>
              </div>
              {rows.map((row) => (
                <div key={row.contract} className="mock-row">
                  <span>{row.client}</span>
                  <span className="mono">{row.contract}</span>
                  <span className={`mock-sla mock-sla-${row.sla === 'Em dia' ? 'ok' : 'warn'}`}>{row.sla}</span>
                  <span className={`mock-status mock-status-${row.tone}`}>{row.status}</span>
                </div>
              ))}
            </div>
            <div className="mock-pager">
              <span>1–4 de 4</span>
              <span className="mock-pages">
                <i className="is-on">1</i>
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        <span className="pill">Interface ilustrativa</span>
        Representação demonstrativa com dados fictícios — não é uma captura real do SIC.
      </figcaption>
    </figure>
  );
}
