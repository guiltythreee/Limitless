/**
 * Optional, device-local sound feedback shared by question players and typing tools.
 * Audio is synthesized only after a user-triggered answer check or typing input.
 */

export const LEARNING_FEEDBACK_STORAGE_KEY = "limitless.learning-feedback.v1";
export const LEARNING_FEEDBACK_EVENT = "limitless:learning-feedback-change";

export interface LearningFeedbackPreferences {
  enabled: boolean;
  answerFeedback: boolean;
  typingSounds: boolean;
  volume: number;
}

export const DEFAULT_LEARNING_FEEDBACK_PREFERENCES: Readonly<LearningFeedbackPreferences> = Object.freeze({
  enabled: true,
  answerFeedback: true,
  typingSounds: true,
  volume: 35,
});

type StorageLike = Pick<Storage, "getItem" | "setItem">;
type AudioContextFactory = () => AudioContext | null;

function resolveStorage(storage?: StorageLike): StorageLike | undefined {
  if (storage) return storage;
  try {
    return typeof globalThis.localStorage === "undefined" ? undefined : globalThis.localStorage;
  } catch {
    return undefined;
  }
}

function clampVolume(value: unknown): number {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(100, Math.round(number))) : 35;
}

export function normalizeLearningFeedbackPreferences(value: unknown): LearningFeedbackPreferences {
  const record = value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
  return {
    enabled: typeof record.enabled === "boolean" ? record.enabled : DEFAULT_LEARNING_FEEDBACK_PREFERENCES.enabled,
    answerFeedback: typeof record.answerFeedback === "boolean" ? record.answerFeedback : DEFAULT_LEARNING_FEEDBACK_PREFERENCES.answerFeedback,
    typingSounds: typeof record.typingSounds === "boolean" ? record.typingSounds : DEFAULT_LEARNING_FEEDBACK_PREFERENCES.typingSounds,
    volume: clampVolume(record.volume),
  };
}

export function readLearningFeedbackPreferences(storage?: StorageLike): LearningFeedbackPreferences {
  const target = resolveStorage(storage);
  if (!target) return { ...DEFAULT_LEARNING_FEEDBACK_PREFERENCES };
  try {
    const raw = target.getItem(LEARNING_FEEDBACK_STORAGE_KEY);
    return raw ? normalizeLearningFeedbackPreferences(JSON.parse(raw)) : { ...DEFAULT_LEARNING_FEEDBACK_PREFERENCES };
  } catch {
    return { ...DEFAULT_LEARNING_FEEDBACK_PREFERENCES };
  }
}

export function writeLearningFeedbackPreferences(
  value: LearningFeedbackPreferences,
  storage?: StorageLike,
): LearningFeedbackPreferences {
  const next = normalizeLearningFeedbackPreferences(value);
  try {
    resolveStorage(storage)?.setItem(LEARNING_FEEDBACK_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sound remains optional when browser storage is unavailable.
  }
  if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") {
    window.dispatchEvent(new CustomEvent(LEARNING_FEEDBACK_EVENT, { detail: next }));
  }
  return next;
}

export function updateLearningFeedbackPreferences(
  patch: Partial<LearningFeedbackPreferences>,
  storage?: StorageLike,
): LearningFeedbackPreferences {
  return writeLearningFeedbackPreferences({
    ...readLearningFeedbackPreferences(storage),
    ...patch,
  }, storage);
}

export function subscribeLearningFeedbackPreferences(
  listener: (preferences: LearningFeedbackPreferences) => void,
  target: Window | undefined = typeof window === "undefined" ? undefined : window,
): () => void {
  if (!target) return () => undefined;
  const onChange = (event: Event) => {
    const detail = (event as CustomEvent<unknown>).detail;
    listener(detail ? normalizeLearningFeedbackPreferences(detail) : readLearningFeedbackPreferences());
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === LEARNING_FEEDBACK_STORAGE_KEY || event.key === null) {
      listener(readLearningFeedbackPreferences());
    }
  };
  target.addEventListener(LEARNING_FEEDBACK_EVENT, onChange);
  target.addEventListener("storage", onStorage);
  return () => {
    target.removeEventListener(LEARNING_FEEDBACK_EVENT, onChange);
    target.removeEventListener("storage", onStorage);
  };
}

function createBrowserAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const browser = window as Window & { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
    const Constructor = browser.AudioContext ?? browser.webkitAudioContext;
    return Constructor ? new Constructor() : null;
  } catch {
    return null;
  }
}

export function createLearningFeedbackAudioEngine(
  getPreferences: () => LearningFeedbackPreferences = readLearningFeedbackPreferences,
  createContext: AudioContextFactory = createBrowserAudioContext,
) {
  let context: AudioContext | null = null;
  let lastPlayedAt = -1;

  function playAnswer(status: "correct" | "partial" | "incorrect" | "unattempted"): boolean {
    const preferences = normalizeLearningFeedbackPreferences(getPreferences());
    if (!preferences.enabled || !preferences.answerFeedback || preferences.volume === 0 || status === "unattempted") {
      return false;
    }

    try {
      context ??= createContext();
      if (!context) return false;
      if (context.state === "suspended") void context.resume().catch(() => undefined);

      const now = context.currentTime;
      if (lastPlayedAt >= 0 && now - lastPlayedAt < 0.12) return false;
      lastPlayedAt = now;

      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const tone = status === "correct" ? 880 : status === "partial" ? 560 : 220;
      const duration = status === "incorrect" ? 0.16 : 0.11;
      oscillator.type = status === "incorrect" ? "triangle" : "sine";
      oscillator.frequency.setValueAtTime(tone, now);
      gain.gain.setValueAtTime((preferences.volume / 100) * 0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration + 0.02);
      return true;
    } catch {
      // Audio device/browser failures must never break answer submission.
      return false;
    }
  }

  function close(): void {
    if (context && context.state !== "closed") void context.close().catch(() => undefined);
    context = null;
    lastPlayedAt = -1;
  }

  return { playAnswer, close };
}

const sharedAudioEngine = createLearningFeedbackAudioEngine();

export function playLearningAnswerFeedback(
  status: "correct" | "partial" | "incorrect" | "unattempted",
): boolean {
  return sharedAudioEngine.playAnswer(status);
}

type ElementFactory = (...args: any[]) => any;

export function createLearningFeedbackSettingsControl(
  createElement: ElementFactory,
  className = "learning-feedback-settings",
) {
  const h = createElement;

  function syncControls(root: HTMLDetailsElement): void {
    const preferences = readLearningFeedbackPreferences();
    const controls = root.querySelectorAll<HTMLInputElement>("[data-feedback-control]");
    for (const control of Array.from(controls)) {
      const name = control.dataset.feedbackControl;
      if (name === "enabled") control.checked = preferences.enabled;
      else if (name === "answerFeedback") control.checked = preferences.answerFeedback;
      else if (name === "typingSounds") control.checked = preferences.typingSounds;
      else if (name === "volume") control.value = String(preferences.volume);
      if (name !== "enabled") control.disabled = !preferences.enabled;
    }
  }

  function update(event: any, patch: Partial<LearningFeedbackPreferences>): void {
    updateLearningFeedbackPreferences(patch);
    const root = event.currentTarget?.closest?.("details") as HTMLDetailsElement | null;
    if (root) syncControls(root);
  }

  const checkbox = (name: "enabled" | "answerFeedback" | "typingSounds", label: string) =>
    h("label", { className: "learning-feedback-settings__option" },
      h("span", null, label),
      h("input", {
        type: "checkbox",
        "data-feedback-control": name,
        onChange: (event: any) => update(event, { [name]: event.currentTarget.checked }),
      }),
    );

  return h("details", {
    className,
    "data-learning-feedback-settings": "true",
    onToggle: (event: any) => {
      if (event.currentTarget?.open) syncControls(event.currentTarget as HTMLDetailsElement);
    },
  },
  h("summary", { className: "learning-feedback-settings__summary" }, "Sound settings"),
  h("div", { className: "learning-feedback-settings__content" },
    checkbox("enabled", "Enable sound"),
    checkbox("answerFeedback", "Answer feedback"),
    checkbox("typingSounds", "Typing sounds"),
    h("label", { className: "learning-feedback-settings__option learning-feedback-settings__volume" },
      h("span", null, "Volume"),
      h("input", {
        type: "range", min: 0, max: 100, step: 5, value: 35,
        "data-feedback-control": "volume",
        onChange: (event: any) => update(event, { volume: Number(event.currentTarget.value) }),
      }),
    ),
  ));
}
