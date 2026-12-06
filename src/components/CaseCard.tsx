import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, Layers3 } from "lucide-react";
import type { DecisionCase } from "../data/types";

export default function CaseCard({
  item,
  index,
}: {
  item: DecisionCase;
  index: number;
}) {
  return (
    <Link to={`/verdict/${item.id}`} className="case-card reveal">
      <div className="case-card-top">
        <span className="case-no">CASE {String(index + 1).padStart(2, "0")}</span>
        <span className="case-code">{item.code}</span>
      </div>
      <h3>{item.question}</h3>
      <p className="case-persona">{item.persona}</p>
      <div className="case-tags">
        {item.tags.slice(0, 4).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <p className="case-verdict">
        <span>主方向 / THE CALL</span>
        {item.verdict.title}
      </p>
      <div className="case-card-foot">
        <span>
          <Layers3 size={14} /> {item.sources.length} 个信源
        </span>
        <span>
          <FileText size={14} /> {item.readTime}
        </span>
        <span className="case-go">
          读裁决 <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}
