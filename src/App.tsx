import Game from "./components/Game";
import Menu from "./components/Menu";
import Summary from "./components/Summary";
import { useGame } from "./hooks/useGame";

export default function App() {
  const { store, save, screen, setScreen, cfg, setCfg, g, time, toast, start, answer, next, fifty, skip } = useGame();
  const toMenu = () => setScreen("menu");
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#081021] to-[#0F1A2E]">
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
      <div className="relative z-10">
        {toast && (
          <div className="toast fixed left-1/2 z-50 px-5 py-3 rounded-xl bg-[#2563EB] shadow-xl font-bold text-sm sm:text-base"
            style={{ top: "calc(env(safe-area-inset-top, 0px) + 12px)" }}>{toast.e} {toast.t}</div>
        )}
        {screen === "menu" && <Menu store={store} cfg={cfg} setCfg={setCfg} start={start} save={save} />}
        {screen === "play" && g && <Game g={g} time={time} answer={answer} next={next} fifty={fifty} skip={skip} toMenu={toMenu} />}
        {screen === "summary" && g && <Summary g={g} store={store} cfg={cfg} start={start} toMenu={toMenu} />}
      </div>
    </div>
  );
}
