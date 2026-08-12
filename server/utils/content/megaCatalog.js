const LEVEL_TEMPLATES = [
  ['Concepts and Terminology', 'Identify the core concepts, vocabulary, and purpose of this subject area.'],
  ['Architecture and Workflow', 'Understand the major components, relationships, and normal workflow used in this subject area.'],
  ['Security Practice and Pitfalls', 'Apply secure operational practices and recognize common mistakes in this subject area.'],
];

const MODULES = [
  // Networking and infrastructure
  ['enterprise-networking', 'Enterprise Networking', 'networking', '🌐', 'intermediate', ['Routing and Switching', 'Network Services']],
  ['advanced-tcp-ip', 'Advanced TCP/IP', 'networking', '📡', 'intermediate', ['IPv4 and IPv6 Operations', 'Transport and Network Behavior']],
  ['network-segmentation', 'Network Segmentation and Zero Trust', 'network-security', '🧱', 'intermediate', ['Segmentation Design', 'Zero Trust Networking']],
  ['wireless-security', 'Wireless Network Security', 'network-security', '📶', 'intermediate', ['Wi-Fi Security', 'Wireless Monitoring']],
  ['vpn-and-remote-access', 'VPN and Remote Access Security', 'network-security', '🔐', 'intermediate', ['VPN Technologies', 'Remote Access Controls']],
  ['firewall-engineering', 'Firewall Engineering', 'network-security', '🛡️', 'intermediate', ['Firewall Policy', 'Stateful Filtering']],
  ['network-access-control', 'Network Access Control', 'network-security', '🚪', 'intermediate', ['NAC Architecture', 'Device Trust']],
  ['load-balancers-and-proxies', 'Load Balancers and Proxies', 'infrastructure', '⚖️', 'intermediate', ['Reverse Proxies', 'Traffic Distribution']],
  ['email-security', 'Email Security', 'network-security', '✉️', 'intermediate', ['SPF DKIM DMARC', 'Mail Threat Detection']],
  ['dns-engineering', 'DNS Engineering and Defense', 'networking', '🗺️', 'intermediate', ['DNS Architecture', 'DNS Abuse Defense']],
  
  // Linux, Windows, endpoints
  ['linux-hardening', 'Linux Hardening', 'linux', '🐧', 'intermediate', ['Host Hardening', 'Service Minimization']],
  ['linux-auditing', 'Linux Auditing and Accountability', 'linux', '📜', 'intermediate', ['Audit Frameworks', 'System Accountability']],
  ['linux-network-security', 'Linux Network Security', 'linux', '🕸️', 'intermediate', ['Host Firewalling', 'Secure Network Services']],
  ['windows-hardening', 'Windows Hardening', 'windows', '🪟', 'intermediate', ['Windows Security Baselines', 'Local Security Controls']],
  ['windows-event-logging', 'Windows Event Logging', 'windows', '📋', 'intermediate', ['Event IDs and Channels', 'Log Collection']],
  ['windows-powershell-security', 'PowerShell for Defensive Security', 'windows', '💠', 'intermediate', ['PowerShell Concepts', 'Secure Automation']],
  ['endpoint-security', 'Endpoint Security Engineering', 'endpoint-security', '💻', 'intermediate', ['Endpoint Controls', 'EDR Concepts']],
  ['mobile-device-security', 'Mobile Device Security', 'endpoint-security', '📱', 'intermediate', ['Mobile Threats', 'MDM and Hardening']],
  ['macos-security', 'macOS Security Fundamentals', 'endpoint-security', '🍎', 'intermediate', ['macOS Security Model', 'Endpoint Administration']],
  ['virtualization-security', 'Virtualization Security', 'infrastructure', '🖥️', 'intermediate', ['Hypervisor Security', 'Virtual Machine Isolation']],

  // Web and application security
  ['web-session-security', 'Web Session Security', 'web-security', '🍪', 'intermediate', ['Session Management', 'Session Attack Defenses']],
  ['csrf-and-browser-attacks', 'CSRF and Browser Attack Defense', 'web-security', '🧩', 'intermediate', ['Cross-Site Request Forgery', 'Browser Security Controls']],
  ['ssrf-security', 'SSRF Security', 'web-security', '🔗', 'advanced', ['SSRF Concepts', 'Cloud Metadata Protection']],
  ['file-upload-security', 'Secure File Uploads', 'web-security', '📤', 'intermediate', ['Upload Validation', 'Storage and Processing Controls']],
  ['path-traversal-security', 'Path Traversal Defense', 'web-security', '📁', 'intermediate', ['Path Resolution', 'File Access Controls']],
  ['command-injection-defense', 'Command Injection Defense', 'web-security', '⌨️', 'advanced', ['OS Command Injection', 'Safe Process Invocation']],
  ['deserialization-security', 'Insecure Deserialization Defense', 'web-security', '📦', 'advanced', ['Serialization Concepts', 'Safe Object Handling']],
  ['template-injection-security', 'Server-Side Template Injection Defense', 'web-security', '🧾', 'advanced', ['Template Engines', 'Sandboxing and Encoding']],
  ['graphql-security', 'GraphQL Security', 'api-security', '◈', 'advanced', ['GraphQL Architecture', 'GraphQL Abuse Controls']],
  ['websocket-security', 'WebSocket Security', 'web-security', '🔌', 'advanced', ['WebSocket Architecture', 'Message Security']],
  ['content-security-policy', 'Content Security Policy', 'web-security', '🛡️', 'intermediate', ['CSP Directives', 'CSP Deployment']],
  ['secure-headers', 'HTTP Security Headers', 'web-security', '📨', 'intermediate', ['Security Header Families', 'Header Configuration']],
  ['oauth-security', 'OAuth Security', 'identity', '🎟️', 'advanced', ['OAuth Roles and Flows', 'OAuth Threat Defense']],
  ['oidc-security', 'OpenID Connect Security', 'identity', '🪪', 'advanced', ['OIDC Architecture', 'Token and Claim Security']],
  ['jwt-security', 'JWT Security', 'identity', '🔑', 'advanced', ['JWT Structure', 'JWT Validation']],
  ['api-gateway-security', 'API Gateway Security', 'api-security', '🚦', 'advanced', ['Gateway Controls', 'API Traffic Protection']],
  ['secure-api-design', 'Secure API Design', 'api-security', '🧭', 'intermediate', ['API Contracts', 'Abuse Prevention']],
  ['mobile-app-security', 'Mobile Application Security', 'appsec', '📱', 'advanced', ['Mobile App Architecture', 'Mobile Data Protection']],
  ['desktop-app-security', 'Desktop Application Security', 'appsec', '🖥️', 'advanced', ['Desktop Attack Surfaces', 'Local Data Protection']],
  
  // Offensive security and assessment
  ['ethical-hacking-methodology', 'Ethical Hacking Methodology', 'offensive-security', '🎯', 'intermediate', ['Assessment Phases', 'Rules of Engagement']],
  ['vulnerability-scanning', 'Vulnerability Scanning', 'vulnerability-management', '🔎', 'intermediate', ['Scanner Concepts', 'Scan Validation']],
  ['security-testing-methodology', 'Security Testing Methodology', 'offensive-security', '🧪', 'intermediate', ['Test Planning', 'Evidence and Reporting']],
  ['web-reconnaissance', 'Web Reconnaissance', 'offensive-security', '🛰️', 'intermediate', ['Passive Reconnaissance', 'Attack Surface Inventory']],
  ['asset-inventory', 'Asset Inventory and Attack Surface Management', 'security-operations', '🗂️', 'intermediate', ['Asset Discovery', 'Asset Ownership']],
  ['vulnerability-triage', 'Vulnerability Triage', 'vulnerability-management', '🚦', 'intermediate', ['Severity and Context', 'Remediation Prioritization']],
  ['secure-code-review', 'Secure Code Review', 'appsec', '🔍', 'advanced', ['Review Methodology', 'Finding Common Flaws']],
  ['threat-modeling', 'Threat Modeling', 'appsec', '🧠', 'intermediate', ['Threat Modeling Concepts', 'Mitigation Design']],
  ['attack-surface-management', 'Attack Surface Management', 'security-operations', '🌐', 'advanced', ['External Attack Surface', 'Continuous Discovery']],
  ['penetration-testing-reporting', 'Penetration Testing Reporting', 'offensive-security', '📝', 'intermediate', ['Finding Structure', 'Executive Reporting']],

  // Blue team, SOC, IR, forensics
  ['soc-workflow', 'SOC Workflow and Operations', 'soc', '🏢', 'beginner', ['SOC Roles', 'Alert Lifecycle']],
  ['security-alert-triage', 'Security Alert Triage', 'soc', '🚨', 'intermediate', ['Alert Validation', 'Prioritization']],
  ['detection-engineering', 'Detection Engineering', 'soc', '🧬', 'advanced', ['Detection Logic', 'Detection Quality']],
  ['threat-hunting', 'Threat Hunting', 'threat-hunting', '🔍', 'advanced', ['Hunting Hypotheses', 'Hunt Validation']],
  ['network-detection', 'Network Detection and Response', 'soc', '📡', 'advanced', ['Network Telemetry', 'Detection Analytics']],
  ['endpoint-detection', 'Endpoint Detection and Response', 'soc', '🖥️', 'advanced', ['Endpoint Telemetry', 'Response Actions']],
  ['identity-threat-detection', 'Identity Threat Detection', 'identity-security', '🪪', 'advanced', ['Identity Signals', 'Account Abuse Detection']],
  ['cloud-detection', 'Cloud Threat Detection', 'cloud-security', '☁️', 'advanced', ['Cloud Telemetry', 'Cloud Detection Rules']],
  ['incident-command', 'Incident Command and Coordination', 'incident-response', '🎛️', 'advanced', ['Incident Roles', 'Crisis Coordination']],
  ['ransomware-response', 'Ransomware Response', 'incident-response', '🔒', 'advanced', ['Ransomware Indicators', 'Recovery Planning']],
  ['phishing-response', 'Phishing Investigation and Response', 'incident-response', '🎣', 'intermediate', ['Phishing Analysis', 'Response Workflow']],
  ['threat-intelligence', 'Cyber Threat Intelligence', 'threat-intelligence', '🧠', 'intermediate', ['Intelligence Lifecycle', 'Indicator Context']],
  ['osint-for-defenders', 'OSINT for Defenders', 'threat-intelligence', '🕵️', 'intermediate', ['OSINT Sources', 'Defensive Intelligence']],
  ['digital-evidence', 'Digital Evidence Handling', 'forensics', '🧾', 'intermediate', ['Evidence Principles', 'Chain of Custody']],
  ['disk-forensics', 'Disk Forensics', 'forensics', '💾', 'advanced', ['Storage Evidence', 'Filesystem Artifacts']],
  ['memory-forensics', 'Memory Forensics', 'forensics', '🧠', 'advanced', ['Memory Acquisition', 'Volatile Artifacts']],

  // Cloud, DevSecOps, supply chain
  ['aws-security', 'AWS Security Fundamentals', 'cloud-security', '☁️', 'intermediate', ['AWS Identity and Access', 'AWS Network Security']],
  ['azure-security', 'Azure Security Fundamentals', 'cloud-security', '☁️', 'intermediate', ['Azure Identity', 'Azure Resource Security']],
  ['gcp-security', 'Google Cloud Security Fundamentals', 'cloud-security', '☁️', 'intermediate', ['GCP IAM', 'GCP Network Security']],
  ['serverless-security', 'Serverless Security', 'cloud-security', '⚡', 'advanced', ['Function Security', 'Event and Secret Security']],
  ['infrastructure-as-code-security', 'Infrastructure as Code Security', 'devsecops', '🏗️', 'advanced', ['IaC Risk', 'Secure Provisioning']],
  ['ci-cd-security', 'CI/CD Pipeline Security', 'devsecops', '🔄', 'advanced', ['Pipeline Threats', 'Secure Pipeline Controls']],
  ['software-supply-chain', 'Software Supply Chain Security', 'devsecops', '📦', 'advanced', ['Dependency Risk', 'Build Integrity']],
  ['dependency-security', 'Dependency and Package Security', 'devsecops', '🧩', 'intermediate', ['Dependency Management', 'Package Integrity']],
  ['secrets-management', 'Secrets Management', 'devsecops', '🗝️', 'intermediate', ['Secret Types', 'Secret Lifecycle']],
  ['sbom-fundamentals', 'SBOM Fundamentals', 'devsecops', '📋', 'intermediate', ['SBOM Concepts', 'Software Inventory']],

  // Identity and crypto
  ['identity-lifecycle', 'Identity Lifecycle Management', 'identity', '🔄', 'intermediate', ['Joiner Mover Leaver', 'Identity Governance']],
  ['privileged-access-management', 'Privileged Access Management', 'identity', '👑', 'advanced', ['Privileged Accounts', 'Just-in-Time Access']],
  ['single-sign-on', 'Single Sign-On Security', 'identity', '🔑', 'intermediate', ['SSO Concepts', 'SSO Failure Modes']],
  ['multi-factor-authentication', 'Multi-Factor Authentication Security', 'identity', '📲', 'beginner', ['Authentication Factors', 'MFA Risks and Recovery']],
  ['directory-services', 'Directory Services Security', 'identity', '📚', 'intermediate', ['Directory Architecture', 'Directory Hardening']],
  ['key-management', 'Cryptographic Key Management', 'cryptography', '🗝️', 'advanced', ['Key Lifecycle', 'Key Protection']],
  ['hashing-and-integrity', 'Hashing and Integrity', 'cryptography', '#️⃣', 'beginner', ['Hash Functions', 'Integrity Verification']],
  ['secure-randomness', 'Secure Randomness', 'cryptography', '🎲', 'intermediate', ['Entropy Sources', 'Randomness in Security']],

  // Governance, risk, privacy, compliance
  ['security-risk-assessment', 'Security Risk Assessment', 'grc', '📊', 'beginner', ['Risk Identification', 'Risk Analysis']],
  ['third-party-risk', 'Third-Party Security Risk', 'grc', '🤝', 'intermediate', ['Vendor Assessment', 'Supply-Chain Risk']],
  ['security-controls', 'Security Controls and Control Testing', 'grc', '🎛️', 'intermediate', ['Control Types', 'Control Effectiveness']],
  ['security-awareness', 'Security Awareness and Human Risk', 'grc', '🧑‍🏫', 'beginner', ['Human Risk', 'Awareness Programs']],
  ['privacy-fundamentals', 'Privacy Fundamentals', 'privacy', '🔏', 'beginner', ['Privacy Principles', 'Data Handling']],
  ['data-classification', 'Data Classification and Handling', 'grc', '🏷️', 'beginner', ['Classification Models', 'Handling Rules']],
  ['business-continuity', 'Business Continuity Security', 'grc', '🏢', 'intermediate', ['Continuity Planning', 'Critical Services']],
  ['disaster-recovery', 'Disaster Recovery Fundamentals', 'grc', '♻️', 'intermediate', ['Recovery Strategies', 'Recovery Testing']],
  ['security-metrics', 'Cybersecurity Metrics and KPIs', 'grc', '📈', 'intermediate', ['Security Metrics', 'Measurement Quality']],
  ['audit-fundamentals', 'Security Audit Fundamentals', 'grc', '📑', 'beginner', ['Audit Planning', 'Audit Evidence']],

  // Programming and secure engineering
  ['c-security', 'C Security Fundamentals', 'secure-programming', 'C', 'intermediate', ['Memory Safety in C', 'Safe C Practices']],
  ['python-secure-coding', 'Secure Python Coding', 'secure-programming', '🐍', 'intermediate', ['Python Security Patterns', 'Input and Error Handling']],
  ['javascript-secure-coding', 'Secure JavaScript Coding', 'secure-programming', 'JS', 'intermediate', ['JavaScript Attack Surfaces', 'Safe Coding Patterns']],
  ['typescript-security', 'TypeScript Security', 'secure-programming', 'TS', 'intermediate', ['Type Safety', 'Runtime Security']],
  ['secure-error-handling', 'Secure Error Handling', 'secure-programming', '⚠️', 'beginner', ['Error Design', 'Information Disclosure']],
  ['input-validation', 'Input Validation and Canonicalization', 'secure-programming', '✅', 'beginner', ['Validation Strategy', 'Canonicalization']],
  ['logging-for-developers', 'Secure Logging for Developers', 'secure-programming', '📝', 'intermediate', ['Application Logging', 'Sensitive Data in Logs']],
  ['secure-architecture-patterns', 'Secure Software Architecture Patterns', 'appsec', '🏛️', 'advanced', ['Trust Boundaries', 'Defense-in-Depth']],
];

const PATHS = {
  networking: ['Network Engineering', 'networking', '🌐', 'intermediate'],
  'network-security': ['Network Defense', 'network-security', '🛡️', 'intermediate'],
  infrastructure: ['Infrastructure Security', 'infrastructure', '🏗️', 'intermediate'],
  linux: ['Linux Security', 'linux', '🐧', 'intermediate'],
  windows: ['Windows Security', 'windows', '🪟', 'intermediate'],
  'endpoint-security': ['Endpoint Security', 'endpoint-security', '💻', 'intermediate'],
  'web-security': ['Advanced Web Security', 'web-security', '🌐', 'intermediate'],
  'api-security': ['API Security', 'api-security', '🔌', 'advanced'],
  identity: ['Identity and Access Security', 'identity', '🔐', 'intermediate'],
  appsec: ['Application Security Engineering', 'appsec', '🧪', 'advanced'],
  'offensive-security': ['Offensive Security', 'offensive-security', '🎯', 'intermediate'],
  'vulnerability-management': ['Vulnerability Management', 'vulnerability-management', '🔎', 'intermediate'],
  'security-operations': ['Security Operations', 'security-operations', '🏢', 'intermediate'],
  soc: ['SOC and Detection Engineering', 'soc', '🚨', 'intermediate'],
  'threat-hunting': ['Threat Hunting', 'threat-hunting', '🔍', 'advanced'],
  'identity-security': ['Identity Threat Detection', 'identity-security', '🪪', 'advanced'],
  'incident-response': ['Incident Response', 'incident-response', '🚨', 'advanced'],
  'threat-intelligence': ['Threat Intelligence', 'threat-intelligence', '🧠', 'intermediate'],
  forensics: ['Digital Forensics', 'forensics', '🧾', 'advanced'],
  'cloud-security': ['Cloud Security', 'cloud-security', '☁️', 'intermediate'],
  devsecops: ['DevSecOps and Supply Chain', 'devsecops', '🔄', 'advanced'],
  cryptography: ['Cryptography and Key Security', 'cryptography', '🔐', 'advanced'],
  grc: ['Governance Risk and Compliance', 'grc', '📊', 'intermediate'],
  privacy: ['Privacy and Data Protection', 'privacy', '🔏', 'beginner'],
  'secure-programming': ['Secure Programming', 'secure-programming', '💻', 'intermediate'],
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function questionSet(pathKey, moduleTitle, topicTitle, levelTitle, fact, levelIndex) {
  const correct = levelIndex === 0
    ? `It focuses on ${fact}`
    : levelIndex === 1
      ? `It helps organize or protect the ${topicTitle.toLowerCase()} workflow`
      : `It reduces security risk when applied appropriately`;

  const questions = [
    {
      question: `Which statement best describes ${levelTitle.toLowerCase()} in ${topicTitle.toLowerCase()}?`,
      options: [correct, 'It eliminates every possible security risk', 'It is unrelated to system security', 'It is only useful for physical equipment'],
      correctIndex: 0,
      explanation: fact,
      difficulty: 'easy',
      tags: [pathKey, slugify(topicTitle)],
    },
    {
      question: `What is the primary security goal when working with ${levelTitle.toLowerCase()}?`,
      options: ['Reduce risk while preserving required functionality', 'Disable all network communication', 'Avoid documentation and testing', 'Give every user maximum privileges'],
      correctIndex: 0,
      explanation: `Security controls should reduce relevant risk without unnecessarily breaking required functionality.`,
      difficulty: 'medium',
      tags: [pathKey, 'security-principles'],
    },
    {
      question: `Which practice is most appropriate for ${levelTitle.toLowerCase()}?`,
      options: ['Apply least privilege, validation, monitoring, and tested controls where applicable', 'Use shared administrator accounts everywhere', 'Ignore logs after deployment', 'Trust all input by default'],
      correctIndex: 0,
      explanation: `Least privilege, validation, monitoring, and tested controls are recurring defensive practices that help manage security risk.`,
      difficulty: 'medium',
      tags: [pathKey, 'best-practices'],
    },
    {
      question: `A team wants to improve ${levelTitle.toLowerCase()}. What is the best first step?`,
      options: ['Define the asset, trust boundary, expected behavior, and security objective', 'Deploy random tools without requirements', 'Remove all access controls', 'Skip testing because the design is theoretical'],
      correctIndex: 0,
      explanation: `Security improvements start with a clear understanding of the asset, trust boundary, expected behavior, and objective.`,
      difficulty: 'hard',
      tags: [pathKey, 'assessment'],
    },
  ];
  return questions;
}

function makePath(pathKey, modules) {
  const [title, category, icon, difficulty] = PATHS[pathKey];
  return {
    title,
    slug: slugify(title),
    category,
    icon,
    difficulty,
    description: `Professional ${title.toLowerCase()} curriculum with structured lessons and practice questions.`,
    estimatedHours: modules.length * 5,
    modules,
  };
}

function makeModule(spec, pathKey, index) {
  const [slugBase, title, category, icon, difficulty, topics] = spec;
  const topicObjects = topics.map((topicTitle, topicIndex) => ({
    title: topicTitle,
    description: `Learn the concepts, workflow, defensive controls, and operational considerations of ${topicTitle.toLowerCase()}.`,
    order: topicIndex + 1,
    levels: LEVEL_TEMPLATES.map((template, levelIndex) => {
      const [baseTitle, baseDescription] = template;
      const levelTitle = `${baseTitle}: ${topicTitle}`;
      const fact = `${topicTitle} is an important part of ${title} and should be understood in terms of purpose, normal behavior, security boundaries, and defensive controls.`;
      return {
        levelNumber: levelIndex + 1,
        title: levelTitle,
        description: `${baseDescription} Focus area: ${topicTitle}.`,
        content: `${baseDescription} ${fact}`,
        xp: difficulty === 'advanced' ? 100 : difficulty === 'intermediate' ? 75 : 50,
        duration: difficulty === 'advanced' ? 35 : difficulty === 'intermediate' ? 30 : 20,
        questions: questionSet(pathKey, title, topicTitle, levelTitle, fact, levelIndex),
      };
    }),
  }));
  return {
    title,
    slug: `${slugBase}`,
    description: `Professional ${title} training.`,
    category,
    difficulty,
    icon,
    topics: topicObjects,
    totalXP: topicObjects.reduce((sum, t) => sum + t.levels.reduce((s, l) => s + l.xp, 0), 0),
    estimatedHours: 5,
    published: true,
    _index: index,
  };
}

const grouped = new Map();
for (let i = 0; i < MODULES.length; i += 1) {
  const spec = MODULES[i];
  const [, , category] = spec;
  if (!grouped.has(category)) grouped.set(category, []);
  grouped.get(category).push(makeModule(spec, category, i));
}

export const megaAcademyCatalog = [...grouped.entries()].map(([pathKey, modules]) => makePath(pathKey, modules));
export const megaCatalogStats = {
  paths: megaAcademyCatalog.length,
  modules: megaAcademyCatalog.reduce((n, p) => n + p.modules.length, 0),
  topics: megaAcademyCatalog.reduce((n, p) => n + p.modules.reduce((m, mod) => m + mod.topics.length, 0), 0),
  levels: megaAcademyCatalog.reduce((n, p) => n + p.modules.reduce((m, mod) => m + mod.topics.reduce((t, topic) => t + topic.levels.length, 0), 0), 0),
  questions: megaAcademyCatalog.reduce((n, p) => n + p.modules.reduce((m, mod) => m + mod.topics.reduce((t, topic) => t + topic.levels.reduce((q, level) => q + level.questions.length, 0), 0), 0), 0),
};
