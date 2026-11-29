"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Braces, Cpu, GitBranch, PenTool, Terminal } from "lucide-react";

const skills = [
  { name: "Frontend", query: "React", icon: Braces, file: "interface.tsx" },
  { name: "Backend", query: "Python", icon: Terminal, file: "server.py" },
  { name: "Design", query: "Figma", icon: PenTool, file: "prototype.fig" },
  { name: "AI / ML", query: "PyTorch", icon: Cpu, file: "model.py" },
];

export function ForgeHeroVisual() {
  const [selected, setSelected] = useState(0);
  const skill = skills[selected];
  return (
    <section className="forge-console" aria-label="Find teams by skill">
      <div className="console-bar"><span><GitBranch size={15} /> team-finder</span><code>main</code></div>
      <div className="console-stage">
        <div className="console-caption"><span>Choose your skill</span><span>{String(selected + 1).padStart(2, "0")} / 04</span></div>
        <div className="skill-deck" role="group" aria-label="Skills">
          {skills.map(({name, icon: Icon}, i) => (
            <button key={name} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>
              <Icon aria-hidden="true" strokeWidth={1.7} /><span>{name}</span>
            </button>
          ))}
        </div>
        <code className="console-file">{skill.file}</code>
      </div>
      <Link className="console-action" href={'/teams?skill=' + encodeURIComponent(skill.query)}>
        Find teams using {skill.query}<ArrowUpRight size={19} />
      </Link>
    </section>
  );
}
