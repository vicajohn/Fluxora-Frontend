import { streams } from "./sample-streams.tsx"; 
import StreamRow from "./StreamRow";
import { Stream } from "./Stream";

export default function StreamsTable() {
  return (
    <div 
      className="overflow-x-auto"
      style={{ 
        border: `1px solid var(--border-neutral)`,
        borderRadius: "var(--radius-lg)",
        backgroundColor: "var(--surface-base)"
      }}
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr 
            style={{ 
              backgroundColor: "var(--surface-sunken)",
              color: "var(--text-muted)",
              borderBottom: `1px solid var(--border-neutral)`
            }}
          >
            <th 
              className="text-left align-middle"
              style={{ 
                padding: "var(--space-md) var(--space-md)",
                font: "var(--font-label-sm)",
                letterSpacing: "var(--letter-spacing-wide)",
                textTransform: "uppercase"
              }}
            >
              STREAM
            </th>
            <th 
              className="text-left align-middle"
              style={{ 
                padding: "var(--space-md) var(--space-md)",
                font: "var(--font-label-sm)",
                letterSpacing: "var(--letter-spacing-wide)",
                textTransform: "uppercase"
              }}
            >
              RECIPIENT
            </th>
            <th 
              className="text-left align-middle"
              style={{ 
                padding: "var(--space-md) var(--space-md)",
                font: "var(--font-label-sm)",
                letterSpacing: "var(--letter-spacing-wide)",
                textTransform: "uppercase"
              }}
            >
              RATE
            </th>
            <th 
              className="text-left align-middle"
              style={{ 
                padding: "var(--space-md) var(--space-md)",
                font: "var(--font-label-sm)",
                letterSpacing: "var(--letter-spacing-wide)",
                textTransform: "uppercase"
              }}
            >
              STATUS
            </th>
            <th 
              className="text-left align-middle"
              style={{ 
                padding: "var(--space-md) var(--space-md)",
                font: "var(--font-label-sm)",
                letterSpacing: "var(--letter-spacing-wide)",
                textTransform: "uppercase"
              }}
            >
              ACTION
            </th>
          </tr>
        </thead>

        <tbody>
          {streams.map((s: Stream, i: number) => (
            <StreamRow key={i} stream={s} />
          ))}
        </tbody>
      </table>
    </div>
  );
}