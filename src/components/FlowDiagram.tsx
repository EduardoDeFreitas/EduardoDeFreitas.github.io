const inputs = [
  { x: 80, label: 'Planilhas' },
  { x: 220, label: 'Chamados' },
  { x: 360, label: 'Contratos' },
];
const outputs = [
  { x: 80, label: 'Relatórios' },
  { x: 220, label: 'Aprovações' },
  { x: 360, label: 'Notificações' },
];

const HUB_TOP = 196;
const HUB_BOTTOM = 284;

function curveDown(x1: number, y1: number, x2: number, y2: number) {
  const mid = (y1 + y2) / 2;
  return `M${x1} ${y1} C${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`;
}

/** Diagrama da apresentação: informação espalhada → sistema → processo organizado. */
export function FlowDiagram() {
  const inPaths = inputs.map((n) => curveDown(n.x, 62, 220, HUB_TOP));
  const outPaths = outputs.map((n) => curveDown(220, HUB_BOTTOM, n.x, 418));

  return (
    <figure className="flow">
      <svg
        className="flow-svg"
        viewBox="0 0 440 480"
        role="img"
        aria-labelledby="flow-title flow-desc"
      >
        <title id="flow-title">Do processo ao sistema</title>
        <desc id="flow-desc">
          Planilhas, chamados e contratos convergem para um sistema com validação, regras e
          integrações, que gera relatórios, aprovações e notificações.
        </desc>

        <g className="flow-lines">
          {[...inPaths, ...outPaths].map((d, i) => (
            <path key={`base-${i}`} d={d} className="flow-line" />
          ))}
          {[...inPaths, ...outPaths].map((d, i) => (
            <path
              key={`pulse-${i}`}
              d={d}
              className="flow-pulse"
              style={{ animationDelay: `${(i % 3) * 0.6 + (i > 2 ? 1.2 : 0)}s` }}
            />
          ))}
        </g>

        {inputs.map((n) => (
          <g key={n.label} className="flow-node flow-node-in" transform={`translate(${n.x - 58} 26)`}>
            <rect width="116" height="36" rx="18" />
            <text x="58" y="23" textAnchor="middle">{n.label}</text>
          </g>
        ))}

        <g className="flow-hub" transform={`translate(80 ${HUB_TOP})`}>
          <rect width="280" height={HUB_BOTTOM - HUB_TOP} rx="14" />
          <text x="140" y="38" textAnchor="middle" className="flow-hub-title">Sistema</text>
          <text x="140" y="62" textAnchor="middle" className="flow-hub-sub">
            validação · regras · integração
          </text>
        </g>

        {outputs.map((n) => (
          <g key={n.label} className="flow-node flow-node-out" transform={`translate(${n.x - 62} 418)`}>
            <rect width="124" height="36" rx="18" />
            <text x="62" y="23" textAnchor="middle">{n.label}</text>
          </g>
        ))}
      </svg>
      <figcaption>Da informação espalhada ao processo organizado.</figcaption>
    </figure>
  );
}
