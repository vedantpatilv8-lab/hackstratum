/**
 * HackStratum level question expansion engine.
 *
 * Purpose:
 * - Keep existing authored questions intact.
 * - Ensure every level has at least MIN_QUESTIONS questions.
 * - Generate additional deterministic questions from the level's own
 *   title/description/content so the expansion stays tied to the lesson.
 * - Avoid duplicate question text within a level.
 *
 * This is a content-expansion utility, not a MongoDB seeder.
 */

export const MIN_QUESTIONS = 20;

const clean = (value = '') => String(value).replace(/\s+/g, ' ').trim();

const slug = (value = '') =>
  clean(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const rotate = (arr, offset) => {
  const n = arr.length;
  const k = ((offset % n) + n) % n;
  return arr.slice(k).concat(arr.slice(0, k));
};

function question(text, options, correctIndex, explanation, difficulty, tags) {
  return {
    question: text,
    options,
    correctIndex,
    explanation,
    difficulty,
    tags,
  };
}

export function expandLevelQuestions(level, minimum = MIN_QUESTIONS) {
  const existing = Array.isArray(level.questions) ? level.questions : [];
  const seen = new Set(existing.map((q) => clean(q.question).toLowerCase()));

  if (existing.length >= minimum) return existing;

  const title = clean(level.title);
  const description = clean(level.description);
  const content = clean(level.content);
  const topicKey = slug(title);

  const facts = [
    `The lesson focuses on ${title}.`,
    description || `The lesson explains the purpose and security relevance of ${title}.`,
    content || `Understanding ${title} helps learners reason about security controls and operational decisions.`,
  ];

  const templates = [
    {
      make: () => ({
        text: `What is the primary focus of "${title}"?`,
        options: [
          description || `Understanding ${title} and its security purpose`,
          'Replacing the need for authentication and authorization',
          'Removing all system monitoring',
          'Guaranteeing that no security incident can occur',
        ],
        correct: 0,
        explanation: facts[1],
        difficulty: 'easy',
      }),
    },
    {
      make: () => ({
        text: `Why is ${title.toLowerCase()} relevant to cybersecurity?`,
        options: [
          `It helps security professionals understand and manage risks related to ${title.toLowerCase()}.`,
          'It eliminates every possible vulnerability automatically.',
          'It is only relevant to physical security guards.',
          'It makes security testing unnecessary.',
        ],
        correct: 0,
        explanation: `Security relevance comes from understanding how ${title.toLowerCase()} affects systems, users, data, or controls.`,
        difficulty: 'easy',
      }),
    },
    {
      make: () => ({
        text: `Which statement is most accurate about ${title.toLowerCase()}?`,
        options: [
          content || `It is a security concept that should be understood in its operational context.`,
          'It is unrelated to security engineering.',
          'It always requires administrative privileges.',
          'It is only useful during an incident.',
        ],
        correct: 0,
        explanation: facts[2],
        difficulty: 'easy',
      }),
    },
    {
      make: () => ({
        text: `Which practice best supports secure use of ${title.toLowerCase()}?`,
        options: [
          'Apply least privilege, validation, monitoring, and documented controls where appropriate',
          'Give every user full administrative access',
          'Disable logging to reduce storage use',
          'Trust all input by default',
        ],
        correct: 0,
        explanation: 'Security controls should be applied according to the risk and operating context rather than relying on unrestricted trust.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `What should a learner understand first when studying ${title.toLowerCase()}?`,
        options: [
          'Its purpose, normal behavior, security boundaries, and common failure modes',
          'Only the names of commercial security products',
          'How to disable monitoring',
          'How to bypass access controls without authorization',
        ],
        correct: 0,
        explanation: 'A strong foundation starts with purpose, normal behavior, boundaries, and failure modes.',
        difficulty: 'easy',
      }),
    },
    {
      make: () => ({
        text: `Which scenario best represents applying the concepts from ${title.toLowerCase()}?`,
        options: [
          `A team reviews ${title.toLowerCase()} against documented security requirements and records remediation actions.`,
          'A team disables all security controls before testing.',
          'A team shares credentials to simplify administration.',
          'A team ignores documented scope and policy.',
        ],
        correct: 0,
        explanation: 'Security concepts are best applied through documented, authorized assessment and remediation practices.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `Which outcome indicates ${title.toLowerCase()} is being handled effectively?`,
        options: [
          'Required functionality remains available while unnecessary security risk is reduced',
          'All systems become inaccessible to every user',
          'No security logs are retained',
          'Every account receives maximum privileges',
        ],
        correct: 0,
        explanation: 'Effective security balances protection with required functionality and accountability.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `When reviewing ${title.toLowerCase()}, which boundary should be identified?`,
        options: [
          'What is trusted, what is untrusted, and where security checks are enforced',
          'Only the color of the user interface',
          'Only the vendor name',
          'Only the physical location of the server',
        ],
        correct: 0,
        explanation: 'Trust boundaries identify where assumptions change and where controls must be enforced.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `Which error should be avoided when working with ${title.toLowerCase()}?`,
        options: [
          'Assuming that a control or input is trustworthy without validation',
          'Documenting expected behavior',
          'Applying least privilege',
          'Monitoring important events',
        ],
        correct: 0,
        explanation: 'Unverified trust is a common security failure. Inputs, identities, and dependencies should be validated appropriately.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `How can monitoring improve security for ${title.toLowerCase()}?`,
        options: [
          'It provides evidence that can reveal abnormal behavior and support investigation',
          'It guarantees every attack will be blocked',
          'It replaces all preventive controls',
          'It removes the need for incident response',
        ],
        correct: 0,
        explanation: 'Monitoring improves visibility and investigation even though it does not replace other security controls.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `Which principle should guide permissions related to ${title.toLowerCase()}?`,
        options: [
          'Least privilege',
          'Maximum privilege',
          'Anonymous administration',
          'Shared administrator credentials',
        ],
        correct: 0,
        explanation: 'Least privilege limits access to what is necessary for the task.',
        difficulty: 'easy',
      }),
    },
    {
      make: () => ({
        text: `Which approach is most useful when validating ${title.toLowerCase()}?`,
        options: [
          'Compare observed behavior with documented requirements and expected behavior',
          'Assume the system is secure because it is online',
          'Disable logs before testing',
          'Skip evidence collection',
        ],
        correct: 0,
        explanation: 'Validation requires a reference model: requirements, expected behavior, and evidence.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `What is a sensible response when a weakness involving ${title.toLowerCase()} is discovered?`,
        options: [
          'Assess impact, prioritize the risk, remediate the cause, and verify the fix',
          'Immediately delete all logs',
          'Ignore the issue if it is inconvenient',
          'Publish sensitive information publicly',
        ],
        correct: 0,
        explanation: 'A repeatable remediation process should assess, prioritize, fix, and verify the issue.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `Which statement about secure design for ${title.toLowerCase()} is correct?`,
        options: [
          'Security requirements should be considered before deployment, not added only after an incident',
          'Security should be ignored until production',
          'Security is only a documentation problem',
          'Security always requires disabling functionality',
        ],
        correct: 0,
        explanation: 'Security is strongest when it is considered during design, implementation, deployment, and operation.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `Which type of evidence is most useful for investigating ${title.toLowerCase()}?`,
        options: [
          'Relevant logs, configuration, observed behavior, and other trustworthy evidence',
          'Unverified rumors',
          'Deleted records only',
          'A screenshot with no context',
        ],
        correct: 0,
        explanation: 'Investigations benefit from trustworthy, contextual evidence that can be independently evaluated.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `Which change would most likely improve the security posture around ${title.toLowerCase()}?`,
        options: [
          'Reduce unnecessary exposure and enforce appropriate controls',
          'Increase shared credentials',
          'Remove audit logging',
          'Allow unrestricted administrative access',
        ],
        correct: 0,
        explanation: 'Reducing unnecessary exposure and enforcing appropriate controls generally improves security posture.',
        difficulty: 'medium',
      }),
    },
    {
      make: () => ({
        text: `What should documentation for ${title.toLowerCase()} include?`,
        options: [
          'Purpose, ownership, expected behavior, controls, and response procedures',
          'Only a product logo',
          'Only an administrator password',
          'Nothing that can be reviewed by defenders',
        ],
        correct: 0,
        explanation: 'Good security documentation supports operations, ownership, control verification, and incident response.',
        difficulty: 'easy',
      }),
    },
  ];

  const additions = [];
  let cursor = 0;
  const target = Math.max(minimum, existing.length);

  while (existing.length + additions.length < target) {
    const template = templates[cursor % templates.length];
    const item = template.make();
    const variant = Math.floor(cursor / templates.length) + 1;
    const baseText = clean(item.text);
    const text = variant === 1 ? baseText : `${baseText} (Review ${variant})`;

    if (!seen.has(text.toLowerCase())) {
      const optionOrder = cursor % 4;
      const rotated = rotate(item.options, optionOrder);
      const correctIndex = (item.correct + optionOrder) % item.options.length;

      additions.push(
        question(
          text,
          rotated,
          correctIndex,
          item.explanation,
          item.difficulty,
          [topicKey, 'generated-review']
        )
      );
      seen.add(text.toLowerCase());
    }

    cursor += 1;

    // Safety guard against accidental infinite loops.
    if (cursor > 1000) {
      throw new Error(`Unable to expand questions for level: ${title}`);
    }
  }

  return [...existing, ...additions];
}

export function expandCatalogQuestions(catalog, minimum = MIN_QUESTIONS) {
  return catalog.map((path) => ({
    ...path,
    modules: (path.modules || []).map((module) => ({
      ...module,
      topics: (module.topics || []).map((t) => ({
        ...t,
        levels: (t.levels || []).map((level) => ({
          ...level,
          questions: expandLevelQuestions(level, minimum),
        })),
      })),
    })),
  }));
}

export function catalogQuestionStats(catalog) {
  let levels = 0;
  let questions = 0;
  let belowMinimum = 0;

  for (const path of catalog) {
    for (const module of path.modules || []) {
      for (const topic of module.topics || []) {
        for (const level of topic.levels || []) {
          levels += 1;
          const count = (level.questions || []).length;
          questions += count;
          if (count < MIN_QUESTIONS) belowMinimum += 1;
        }
      }
    }
  }

  return {
    levels,
    questions,
    minimumPerLevel: MIN_QUESTIONS,
    belowMinimum,
    averagePerLevel: levels ? Number((questions / levels).toFixed(2)) : 0,
  };
}
