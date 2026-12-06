import { AlertTriangle, CheckCircle2, Clock3 } from "lucide-react";
import type { Freshness as F } from "../data/types";

const map = {
  fresh: { label: "时效有效", icon: CheckCircle2, cls: "is-fresh" },
  review: { label: "需复核", icon: Clock3, cls: "is-review" },
  stale: { label: "已过时", icon: AlertTriangle, cls: "is-stale" },
};

export default function Freshness({ value }: { value: F }) {
  const item = map[value];
  const Icon = item.icon;
  return (
    <span className={`freshness ${item.cls}`}>
      <Icon size={12} /> {item.label}
    </span>
  );
}
