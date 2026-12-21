import type { Case } from "./data";

export function Flow({ flow }: { flow: NonNullable<Case["flow"]> }) {
  return (
    <figure className="flow">
      <ol>
        {flow.columns.map((nodes, i) => (
          <li key={i}>
            {nodes.map(([name, detail]) => (
              <div className="node" key={name}>
                <strong>{name}</strong>
                <span>{detail}</span>
              </div>
            ))}
          </li>
        ))}
      </ol>
      <figcaption>{flow.note}</figcaption>
    </figure>
  );
}
