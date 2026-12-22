export const statisticsChapters = [
  { id: "chapter-01", title: "Descriptive Statistics and Heavy Tails", practice: true },
  { id: "chapter-02", title: "Random Variables: Expectation, Variance, Covariance and MGFs", practice: true },
  { id: "chapter-03", title: "Sampling Distributions: LLN, CLT, and the Chi-square, t and F Distributions", practice: true },
  { id: "chapter-04", title: "Point Estimation: Bias, Variance, MSE and Consistency", practice: true },
  { id: "chapter-05", title: "Maximum Likelihood Estimation", practice: false },
] as const;

export const statisticsSections = [
  { id: "theory", title: "Theory" },
  { id: "mcq-easy", title: "Easy MCQs" },
  { id: "mcq-medium-hard", title: "Medium and hard MCQs" },
  { id: "problems", title: "Long problems" },
  { id: "problem-solutions", title: "Problem solutions" },
] as const;

export function chapterSections(chapter: (typeof statisticsChapters)[number]) {
  return statisticsSections.filter(section => chapter.practice || !section.id.startsWith("mcq-"));
}
