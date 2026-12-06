import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultProfile } from "../data/profile";
import type { Profile } from "../data/types";

export interface StudioDoc {
  id: string;
  title: string;
  type: "简历" | "求职信" | "作品集" | "面试稿" | "转行说明";
  updatedAt: string;
  target: string;
}

interface AppState {
  profile: Profile;
  setProfile: (p: Profile) => void;
  saved: string[];
  toggleSave: (id: string) => void;
  docs: StudioDoc[];
  addDoc: (doc: StudioDoc) => void;
}

const AppContext = createContext<AppState | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const seedDocs: StudioDoc[] = [
  {
    id: "doc-1",
    title: "AI 应用交付工程师 · 中文简历",
    type: "简历",
    updatedAt: "2026-12-07 02:14",
    target: "AI 应用交付",
  },
  {
    id: "doc-2",
    title: "施工经验 → AI 交付 · 求职信",
    type: "求职信",
    updatedAt: "2026-12-07 01:48",
    target: "AI 应用交付",
  },
  {
    id: "doc-3",
    title: "工程验收智能核对 · 作品集",
    type: "作品集",
    updatedAt: "2026-12-06 23:31",
    target: "作品集",
  },
  {
    id: "doc-4",
    title: "转行面试 18 问 · 回答稿",
    type: "面试稿",
    updatedAt: "2026-12-06 22:05",
    target: "面试",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<Profile>(() =>
    read("zx.profile", defaultProfile)
  );
  const [saved, setSaved] = useState<string[]>(() =>
    read("zx.saved", ["construction-24", "pm-30"])
  );
  const [docs, setDocs] = useState<StudioDoc[]>(() => read("zx.docs", seedDocs));

  useEffect(() => {
    localStorage.setItem("zx.profile", JSON.stringify(profile));
  }, [profile]);
  useEffect(() => {
    localStorage.setItem("zx.saved", JSON.stringify(saved));
  }, [saved]);
  useEffect(() => {
    localStorage.setItem("zx.docs", JSON.stringify(docs));
  }, [docs]);

  const value = useMemo<AppState>(
    () => ({
      profile,
      setProfile: setProfileState,
      saved,
      toggleSave: (id) =>
        setSaved((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]
        ),
      docs,
      addDoc: (doc) => setDocs((prev) => [doc, ...prev]),
    }),
    [profile, saved, docs]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
