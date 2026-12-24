"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { BookExercise } from "../book-02/book-exercises";
import { bookExerciseTopics } from "../content/book-02-topics";

type Item = BookExercise & { key: string };

/** Book 02 end-of-chapter exercises that belong to the open topic. Loaded only when needed. */
export default function TextbookExercises({ lessonId }: { lessonId: string }) {
  const keys = bookExerciseTopics[lessonId];
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let current = true;
    setItems([]);
    if (keys && open) {
      import("../book-02/book-exercises").then(({ bookExercises }) => {
        if (!current) return;
        setItems(keys.flatMap((key) => {
          const [chapter, n] = key.split(".").map(Number);
          const found = bookExercises[chapter]?.find((e) => e.n === n);
          return found ? [{ ...found, key }] : [];
        }));
      });
    }
    return () => { current = false; };
  }, [keys, open]);

  if (!keys) return null;
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)} className="mt-6 border border-gold/20 bg-panel/70 p-5">
      <summary className="cursor-pointer text-xs uppercase tracking-widest text-gold">Textbook exercises on this topic · {keys.length}</summary>
      <p className="mt-3 text-xs leading-6 text-dim">
        From Blitzstein and Hwang, <Link href="/book-02/" className="underline">Introduction to Probability</Link>. To attempt on paper; they are not marked here.
      </p>
      <ol className="mt-4 space-y-4">
        {items.map((e) => (
          <li key={e.key} className="border-t border-gold/10 pt-3">
            <div className="text-[10px] uppercase tracking-widest text-mutedgold">Exercise {e.key}</div>
            <p className="mt-1 whitespace-pre-line text-sm leading-7 text-body">{e.text}</p>
          </li>
        ))}
      </ol>
    </details>
  );
}
