"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";

type Scene = {
  id: string;
  title: string;
  caption: string;
  art: string;
  color: string;
};

const palettes = [
  ["#0ea5e9", "#22c55e"],
  ["#f59e0b", "#6366f1"],
  ["#ef4444", "#22d3ee"],
  ["#84cc16", "#f472b6"],
];

const emojiSets = {
  nature: ["??", "??", "??", "???", "??", "??"],
  values: ["??", "??", "??", "??", "??", "??"],
  school: ["??", "??", "??", "?????", "??", "??"],
  india: ["????", "??", "??", "??", "??", "??"],
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function VisualStoryMaker() {
  const [theme, setTheme] = useState("nature");
  const [idea, setIdea] = useState("A seed learns to grow with friends");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);

  function generate() {
    const em = (emojiSets as any)[theme] || emojiSets.nature;
    const pal = pick(palettes);
    const titles = [
      "Beginning",
      "Meeting",
      "Challenge",
      "Helping",
      "Learning",
      "Celebration",
    ];
    const prompts = [
      "A calm start in the school garden.",
      "Friends gather and share ideas.",
      "A small problem appears.",
      "Everyone helps together.",
      "They discover a smart way.",
      "They celebrate kindness.",
    ];
    const nextScenes: Scene[] = titles.map((t, i) => ({
      id: `${i}`,
      title: t,
      caption: `${prompts[i]} (${idea})`,
      art: `${pick(em)} ${pick(em)} ${pick(em)}`,
      color: pal[i % pal.length],
    }));
    setScenes(nextScenes);
  }

  async function exportBoard() {
    if (!boardRef.current) return;
    const node = boardRef.current;
    const dataUrl = await toPng(node, { backgroundColor: "#081225" });
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `visual-story-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return (
    <div className="grid">
      <div className="heading">Visual Stories</div>
      <div className="subtle">
        Compose a storyboard with emoji art. Export as a single image.
      </div>
      <div className="divider" />

      <div className="controls">
        <div className="row row-3">
          <div>
            <label>Theme</label>
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="nature">Nature</option>
              <option value="values">Values</option>
              <option value="school">School</option>
              <option value="india">India</option>
            </select>
          </div>
          <div className="row" style={{ gridColumn: "span 2" }}>
            <label>Story Idea</label>
            <input
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g., Helping a friend learn to read"
            />
          </div>
        </div>
        <div className="btn-row">
          <button className="btn-accent" onClick={generate}>
            Generate Storyboard
          </button>
          <button className="btn-muted" onClick={exportBoard}>
            Export PNG
          </button>
        </div>
      </div>

      <div ref={boardRef} className="storyboard">
        {scenes.map((s) => (
          <div key={s.id} className="scene" style={{ borderColor: s.color }}>
            <h4>{s.title}</h4>
            <div className="art" aria-hidden>
              {s.art}
            </div>
            <div className="caption">{s.caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

