import type { ReactNode } from "react";

export default function SectionHead({
  index,
  kicker,
  title,
  desc,
  align = "left",
  action,
}: {
  index?: string;
  kicker: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div className={`section-head ${align === "center" ? "is-center" : ""}`}>
      <div className="section-kicker">
        {index && <span>{index}</span>}
        {kicker}
      </div>
      <h2 className="section-title">{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
      {action && <div className="section-action">{action}</div>}
    </div>
  );
}
