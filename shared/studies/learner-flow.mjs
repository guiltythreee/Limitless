/** Navigation uses published lessons only. Stage metadata supplies ordering and labels. */
export function buildLessonGroups(lessons, stages) {
  const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const seen = new Set();
  const groups = [];
  for (const stage of stages) {
    const members = [];
    for (const id of stage.topicIds) {
      if (byId.has(id) && !seen.has(id)) {
        members.push(byId.get(id));
        seen.add(id);
      }
    }
    if (members.length) groups.push({ title: stage.title, lessons: members });
  }
  const remaining = lessons.filter(lesson => !seen.has(lesson.id));
  if (remaining.length) groups.push({ title: "Other lessons", lessons: remaining });
  return groups;
}

export function lessonPosition(lessons, id) {
  const index = lessons.findIndex(lesson => lesson.id === id);
  return {
    index,
    previous: index > 0 ? lessons[index - 1] : null,
    next: index >= 0 ? lessons[index + 1] ?? null : null,
  };
}
