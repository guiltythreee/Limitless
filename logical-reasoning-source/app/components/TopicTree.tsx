"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { lessons, pathways, chapters, unitOf } from "../content";
import { createChapterNavigation } from "../../../shared/studies/ChapterNavigation";

const KEY = "lr-open-chapters-session";

/** Discipline-owned progress state with a shared, simple chapter presentation. */
export default function TopicTree({
  activeId,
  completed,
  onChoose,
  pathwayId,
  onPathwayChange,
}: {
  activeId: string;
  completed: string[];
  onChoose: (id: string) => void;
  pathwayId: string;
  onPathwayChange: (id: string) => void;
}) {
  const selectedPathway = pathways.find((pathway) => pathway.id === pathwayId);
  const visibleLessons = selectedPathway
    ? selectedPathway.lessonIds
        .map((id) => lessons.find((lesson) => lesson.id === id))
        .filter((lesson) => lesson !== undefined)
    : lessons;
  const activeRank = visibleLessons.find((lesson) => lesson.id === activeId)?.rank ?? 9;
  const [open, setOpen] = useState<number[]>([activeRank]);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (Array.isArray(saved)) setOpen([...new Set([...saved, activeRank])]);
    } catch {
      // Ignore unavailable or malformed session storage.
    }
  }, []);

  const save = (next: number[]) => {
    setOpen(next);
    try {
      sessionStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Chapter expansion is a convenience; navigation remains usable.
    }
  };

  const shownId = useRef(activeId);
  useEffect(() => {
    if (shownId.current === activeId) return;
    shownId.current = activeId;
    if (!open.includes(activeRank)) save([...open, activeRank]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  return createChapterNavigation(createElement, {
    navLabel: "Logical Reasoning course navigation",
    pathwayInputId: "logical-reasoning-pathway",
    idPrefix: "logical-reasoning",
    pathwayId,
    pathways,
    lessons,
    chapters,
    activeId,
    completed,
    unitOf,
    open,
    onSave: save,
    onChoose,
    onPathwayChange,
  });
}
