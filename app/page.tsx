"use client";

import { useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { generateActivity, generateLessonPlan, generateWorksheet } from "@/lib/generate";
import { VisualStoryMaker } from "@/components/VisualStoryMaker";
import { EbookBuilder, EbookContent } from "@/components/EbookBuilder";

type Tab = "content" | "stories" | "ebook";

export default function Page() {
  const [tab, setTab] = useState<Tab>("content");
  return (
    <div className="grid grid-2">
      <div className="panel">
        <div className="tabbar" role="tablist" aria-label="Generators">
          <button
            className={clsx("tab", tab === "content" && "active")}
            onClick={() => setTab("content")}
            role="tab"
            aria-selected={tab === "content"}
          >
            Creative Content
          </button>
          <button
            className={clsx("tab", tab === "stories" && "active")}
            onClick={() => setTab("stories")}
            role="tab"
            aria-selected={tab === "stories"}
          >
            Visual Stories
          </button>
          <button
            className={clsx("tab", tab === "ebook" && "active")}
            onClick={() => setTab("ebook")}
            role="tab"
            aria-selected={tab === "ebook"}
          >
            Kids Ebook
          </button>
        </div>
      </div>

      <div className="panel">
        {tab === "content" && <CreativeContent />}
        {tab === "stories" && <VisualStoryMaker />}
        {tab === "ebook" && <EbookSuite />}
      </div>
    </div>
  );
}

function CreativeContent() {
  const [subject, setSubject] = useState("English");
  const [grade, setGrade] = useState("3");
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [style, setStyle] = useState("playful");
  const [output, setOutput] = useState("");

  const [type, setType] = useState<"lesson" | "worksheet" | "activity">(
    "lesson"
  );

  function go() {
    const base = {
      subject,
      grade: parseInt(grade || "1", 10),
      topic: topic || "Values and Good Habits",
      language,
      tone: style,
      region: "India",
    } as const;

    let text = "";
    if (type === "lesson") text = generateLessonPlan(base);
    if (type === "worksheet") text = generateWorksheet(base);
    if (type === "activity") text = generateActivity(base);
    setOutput(text);
  }

  return (
    <div className="grid">
      <div className="heading">Creative Classroom Content</div>
      <div className="subtle">
        Offline generator tailored for Indian primary classrooms. No sign-in, no
        APIs.
      </div>
      <div className="divider" />
      <div className="controls">
        <div className="row row-3">
          <div>
            <label>Content Type</label>
            <select value={type} onChange={(e) => setType(e.target.value as any)}>
              <option value="lesson">Lesson Plan</option>
              <option value="worksheet">Worksheet</option>
              <option value="activity">Activity</option>
            </select>
          </div>
          <div>
            <label>Subject</label>
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option>English</option>
              <option>Mathematics</option>
              <option>EVS</option>
              <option>Hindi</option>
              <option>General Knowledge</option>
            </select>
          </div>
          <div>
            <label>Grade</label>
            <select value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
            </select>
          </div>
        </div>
        <div className="row row-3">
          <div>
            <label>Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
            >
              <option value="en">English</option>
              <option value="hi">?????</option>
            </select>
          </div>
          <div>
            <label>Style</label>
            <select value={style} onChange={(e) => setStyle(e.target.value)}>
              <option value="playful">Playful</option>
              <option value="curious">Curious</option>
              <option value="story-led">Story-led</option>
              <option value="challenge-based">Challenge-based</option>
            </select>
          </div>
          <div>
            <label>Topic / Theme</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Water Cycle, Community Helpers"
            />
          </div>
        </div>
        <div className="btn-row">
          <button className="btn-accent" onClick={go}>
            Generate
          </button>
          <button
            className="btn-muted"
            onClick={() => navigator.clipboard.writeText(output || "")}
          >
            Copy
          </button>
          <button
            className="btn-muted"
            onClick={() => downloadText(output || "", `content-${Date.now()}.txt`)}
          >
            Download .txt
          </button>
        </div>
        <div className="output">
          <pre aria-live="polite">{output}</pre>
        </div>
      </div>
    </div>
  );
}

function EbookSuite() {
  const [title, setTitle] = useState("The Little Seed's Journey");
  const [author, setAuthor] = useState("Class 3 - Section A");
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [theme, setTheme] = useState("Nature & Values");
  const [age, setAge] = useState("7-9");
  const [chapters, setChapters] = useState(4);

  const content = useMemo<EbookContent>(
    () => ({
      title,
      author,
      language,
      theme,
      recommendedAge: age,
      chapters,
    }),
    [title, author, language, theme, age, chapters]
  );

  return (
    <div className="grid">
      <div className="heading">Kids Ebook Builder</div>
      <div className="subtle">
        Generate a short illustrated ebook and export as PDF.
      </div>
      <div className="divider" />
      <div className="controls">
        <div className="row row-2">
          <div>
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label>Author</label>
            <input value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>
        </div>
        <div className="row row-3">
          <div>
            <label>Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
            >
              <option value="en">English</option>
              <option value="hi">?????</option>
            </select>
          </div>
          <div>
            <label>Theme</label>
            <input
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g., Friendship, Environment, Curiosity"
            />
          </div>
          <div>
            <label>Age</label>
            <select value={age} onChange={(e) => setAge(e.target.value)}>
              <option>5-7</option>
              <option>7-9</option>
              <option>9-11</option>
            </select>
          </div>
        </div>
        <div className="row">
          <div>
            <label>Chapters</label>
            <input
              type="range"
              min={3}
              max={8}
              value={chapters}
              onChange={(e) => setChapters(parseInt(e.target.value, 10))}
            />
          </div>
        </div>
      </div>
      <EbookBuilder content={content} />
    </div>
  );
}

function downloadText(text: string, filename: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

