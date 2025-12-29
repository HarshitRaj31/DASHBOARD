import { useState, useMemo } from "react";
import "./App.css";
import UseToggleDemo from "./lab/useToggleLab";
import UseStateLab from "./lab/useStateLab";
import UseEffectLab from "./lab/useEffectLab";
import UseRefLab from "./lab/useRefLab";
import UseMemoLab from "./lab/useMemoLab";
import UseCallbackLab from "./lab/UseCallbackLab";
import UseContextLab from "./lab/useContextLab";
import UseReducerLab from "./lab/UseReducer";
import UseInputDemo from "./lab/UseInput";
import UseDebounceDemo from "./lab/UseDebounce";
import UsePreviousDemo from "./lab/usePrevious";
const LABS = [
  {
    day: "Day 1",
    key: "useState",
    title: "State & Controlled Input",
    Comp: UseStateLab,
  },
  {
    day: "Day 1",
    key: "useEffect",
    title: "Timer + Cleanup",
    Comp: UseEffectLab,
  },
  {
    day: "Day 1",
    key: "useRef",
    title: "Focus + Previous Value",
    Comp: UseRefLab,
  },
  {
    day: "Day 2",
    key: "useMemo",
    title: "Cached Derived Value",
    Comp: UseMemoLab,
  }, 
  {
    day: "Day 2",
    key: "useCallback",
    title: "Stable Function Identity",
    Comp: UseCallbackLab,
  },
  {
    day: "Day 2",
    key: "useContext",
    title: "No Prop Drilling",
    Comp: UseContextLab,
  }, 
  {
    day: "Day 2",
    key: "useReducer",
    title: "State Machine",
    Comp: UseReducerLab,
  },
  {
    day: "Day 3",
    key: "useToggle",
    title: "Custom Hook: Toggle",
    Comp: UseToggleDemo,
  },
  {
    day: "Day 3",
    key: "useInput",
    title: "Custom Hook: Input",
    Comp: UseInputDemo,
  },
  {
    day: "Day 3",
    key: "useDebounce",
    title: "Custom Hook: Debounce",
    Comp: UseDebounceDemo,
  },
   {
    day: "Day 3",
    key: "usePrevious",
    title: "Custom Hook: Previous",
    Comp: UsePreviousDemo,
  },
  { day: "Day 1", key: "useId", title: "Accessible Form IDs" },
];

export default function App() {
  const [active, setActive] = useState("useState");
  const [q, setQ] = useState("");

  const filteredLabs = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return LABS;

    return LABS.filter((x) =>
      `${x.key} ${x.title} ${x.day}`.toLowerCase().includes(s)
    );
  }, [q]);

  const current = useMemo(() => {
    return LABS.find((x) => x.key === active) ?? LABS[0];
  }, [active]);

  const ActiveComp = current.Comp;

  return (
    <div className="shell">
      <header className="top glass">
        <div className="brand">
          <div className="logo">
          <img
  src="https://picsum.photos/seed/picsum/200/300"
  className="app-logo"
  alt="App logo"
/>

          </div>
          <div>
            <div className="title">React Hooks Interactive Lab</div>
            <div className="sub">Teach hooks in isolation (click → demo)</div>
          </div>
        </div>

        <input
          className="input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search hook… (ex: effect)"
        />
      </header>

      <div className="layout">
        <aside className="nav glass">
          {["Day 1", "Day 2", "Day 3"].map((day) => (
            <div key={day} className="group">
              <div className="groupTitle">{day}</div>

              {filteredLabs
                .filter((lab) => lab.day === day)
                .map((lab) => (
                  <button
                    key={lab.key}
                    className={`navBtn ${
                      active === lab.key ? "active" : ""
                    }`}
                    onClick={() => setActive(lab.key)}
                  >
                    <div className="navKey">{lab.key}</div>
                    <div className="navSub">{lab.title}</div>
                  </button>
                ))}
            </div>
          ))}
        </aside>

        <main className="main glass">
          <div className="mainHead">
            <div>
              <div className="mainKey">{current.key}</div>
              <div className="mainSub">{current.title}</div>
            </div>
            <div className="pill">{current.day}</div>
          </div>

          
          <div className="labBody">
            <ActiveComp />
          </div>
        </main>
      </div>
    </div>
  );
}
