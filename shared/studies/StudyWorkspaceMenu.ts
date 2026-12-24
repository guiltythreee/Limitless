type ElementFactory = (...args: any[]) => any;

export type StudyWorkspaceView = "archive" | "analysis" | "experiment";

const SECONDARY_VIEWS: readonly { id: Exclude<StudyWorkspaceView, "archive">; label: string }[] = [
  { id: "analysis", label: "Study progress" },
  { id: "experiment", label: "Experiments" },
];

/**
 * Keep Lessons as the default workspace. Progress remains one small,
 * explicit action; experiments and the other secondary view live under More.
 * This avoids rendering three equal-weight tabs above the chapter navigator.
 */
export function createStudyWorkspaceMenu(
  createElement: ElementFactory,
  {
    activeId,
    onSelect,
    className = "study-workspace-menu",
  }: {
    activeId: StudyWorkspaceView;
    onSelect: (id: StudyWorkspaceView) => void;
    className?: string;
  },
) {
  const h = createElement;
  const primaryId: StudyWorkspaceView = activeId === "archive" ? "analysis" : "archive";
  const primaryLabel = activeId === "archive" ? "Study progress" : "Back to lessons";
  const secondaryViews = SECONDARY_VIEWS.filter((item) => item.id !== activeId && item.id !== primaryId);

  return h(
    "div",
    {
      className,
      role: "group",
      "aria-label": "Study workspace navigation",
      "data-study-workspace-menu": "true",
    },
    h(
      "button",
      {
        type: "button",
        className: "study-workspace-menu__primary",
        onClick: (event: any) => {
          const disclosure = event?.currentTarget?.parentElement?.querySelector?.("details");
          if (disclosure) disclosure.open = false;
          onSelect(primaryId);
        },
      },
      primaryLabel,
    ),
    h(
      "details",
      { className: "study-workspace-menu__more" },
      h("summary", null, "More"),
      h(
        "div",
        {
          className: "study-workspace-menu__options",
          role: "group",
          "aria-label": "Other study views",
        },
        ...secondaryViews.map((item) =>
          h(
            "button",
            {
              key: item.id,
              type: "button",
              onClick: (event: any) => {
                const disclosure = event.currentTarget?.closest?.("details");
                if (disclosure) disclosure.open = false;
                onSelect(item.id);
              },
            },
            item.label,
          ),
        ),
      ),
    ),
  );
}
