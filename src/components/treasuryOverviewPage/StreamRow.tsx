import { useNavigate } from "react-router-dom";
import StatusPill from "./StatusPill";
import { Stream } from "./Stream";

interface Props {
  stream: Stream;
}

export default function StreamRow({ stream }: Props) {
  const navigate = useNavigate();

  return (
    <tr 
      className="transition-colors duration-150 group"
      style={{ 
        borderBottom: `1px solid var(--border-subtle)`,
        backgroundColor: "var(--surface-base)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "var(--surface-elevated)";
        e.currentTarget.style.borderBottomColor = "var(--border-neutral)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "var(--surface-base)";
        e.currentTarget.style.borderBottomColor = "var(--border-subtle)";
      }}
    >
      <td 
        className="align-middle"
        style={{ padding: "var(--space-md) var(--space-md)" }}
      >
        <div 
          className="font-medium"
          style={{ 
            color: "var(--text-vivid)",
            font: "var(--font-body-md)",
            lineHeight: "1.4"
          }}
        >
          {stream.name}
        </div>
        <div 
          style={{ 
            color: "var(--text-muted)",
            font: "var(--font-body-sm)",
            marginTop: "var(--space-xs)"
          }}
        >
          {stream.id}
        </div>
      </td>

      <td 
        className="align-middle"
        style={{ 
          padding: "var(--space-md) var(--space-md)",
          color: "var(--text-secondary)",
          font: "var(--font-body-md)"
        }}
      >
        {stream.recipient}
      </td>

      <td 
        className="align-middle"
        style={{ 
          padding: "var(--space-md) var(--space-md)",
          color: "var(--text-vivid)",
          font: "var(--font-body-md)",
          fontWeight: "500"
        }}
      >
        {stream.rate}
      </td>

      <td 
        className="align-middle"
        style={{ padding: "var(--space-md) var(--space-md)" }}
      >
        <StatusPill status={stream.status} />
      </td>

      <td 
        className="align-middle"
        style={{ padding: "var(--space-md) var(--space-md)" }}
      >
        <button
          onClick={() => navigate(`/app/streams/${stream.id}`)}
          className="inline-flex items-center gap-1 transition-colors duration-200 focus:outline-none"
          style={{ 
            color: "var(--color-accent-primary)",
            font: "var(--font-label-md)",
            fontWeight: "500",
            padding: "var(--space-xs) var(--space-sm)",
            borderRadius: "var(--radius-sm)",
            backgroundColor: "var(--interactive-bg-default)",
            border: "1px solid transparent"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--color-accent-primary-dark)";
            e.currentTarget.style.backgroundColor = "var(--interactive-bg-hover)";
            e.currentTarget.style.borderColor = "var(--border-interactive)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--color-accent-primary)";
            e.currentTarget.style.backgroundColor = "var(--interactive-bg-default)";
            e.currentTarget.style.borderColor = "transparent";
          }}
          onFocus={(e) => {
            e.currentTarget.style.outline = "2px solid var(--interactive-focus-ring)";
            e.currentTarget.style.outlineOffset = "2px";
          }}
          onBlur={(e) => {
            e.currentTarget.style.outline = "none";
          }}
        >
          View ↗
        </button>
      </td>
    </tr>
  );
}
