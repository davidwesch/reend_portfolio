import './index.css'
import { Code2, Cpu, Globe } from "lucide-react";
import {
  GlitchText,
  HUDOverlay,
  TacticalPanel,
  TacticalBadge,
  ScanDivider,
  HoloCard,
  Button,
} from "reend-components";

export default function App() {
  return (
    <div className=".bg-grid-pattern">
      <main className="mx-auto max-w-4xl space-y-10 px-6 py-16">
        <header className="space-y-3">
          <h1 className="text-5xl font-bold">
            <GlitchText>YOUR NAME</GlitchText>
          </h1>
          <p className="text-lg opacity-80">Software developer</p>
          <TacticalBadge variant="success">Open to work</TacticalBadge>
        </header>

        <ScanDivider label="ABOUT" />
        <TacticalPanel title="PROFILE" status="online">
          <p>Write a short intro about yourself here.</p>
        </TacticalPanel>

        <ScanDivider label="PROJECTS" />
        <div className="grid gap-4 sm:grid-cols-3">
          <HoloCard title="Project One" subtitle="Short description" icon={Code2} />
          <HoloCard title="Project Two" subtitle="Short description" icon={Cpu} />
          <HoloCard title="Project Three" subtitle="Short description" icon={Globe} />
        </div>
      </main>
    </div>
  );
}