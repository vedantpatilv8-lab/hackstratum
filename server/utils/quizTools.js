/**
 * Utilities for scaling the quiz library without duplicating questions.
 */

export function fingerprintQuestion(question) {
  return [
    question.question?.trim().toLowerCase(),
    ...(question.options || []).map((option) => String(option).trim().toLowerCase()),
  ].join('|');
}

export function dedupeQuestions(questions = []) {
  const seen = new Set();
  const result = [];

  for (const question of questions) {
    const fingerprint = fingerprintQuestion(question);
    if (!fingerprint || seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    result.push(question);
  }

  return result;
}

export function quizStats(catalog) {
  let modules = 0;
  let topics = 0;
  let levels = 0;
  let questions = 0;

  for (const path of catalog) {
    for (const module of path.modules || []) {
      modules += 1;
      for (const topic of module.topics || []) {
        topics += 1;
        for (const level of topic.levels || []) {
          levels += 1;
          questions += (level.questions || []).length;
        }
      }
    }
  }

  return { learningPaths: catalog.length, modules, topics, levels, questions };
}
