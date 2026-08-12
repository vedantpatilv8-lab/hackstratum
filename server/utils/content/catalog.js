/**
 * HackStratum scalable content catalog.
 *
 * Keep this file as CONTENT ONLY. Do not put MongoDB calls here.
 * The seeder converts this normalized catalog into your existing:
 * LearningPath -> Module -> Topic -> Level -> QuizQuestion hierarchy.
 */

const q = (question, options, correctIndex, explanation, difficulty = 'easy', tags = []) => ({
  question,
  options,
  correctIndex,
  explanation,
  difficulty,
  tags,
});

const level = ({
  title,
  description,
  content,
  xp = 50,
  duration = 20,
  questions = [],
}) => ({ title, description, content, xp, duration, questions });

const topic = (title, order, levels, description = '') => ({
  title,
  order,
  description,
  levels: levels.map((item, index) => ({ levelNumber: index + 1, ...item })),
});

const moduleDef = ({
  title,
  slug,
  category,
  difficulty,
  icon,
  description,
  topics,
  estimatedHours,
}) => ({
  title,
  slug,
  category,
  difficulty,
  icon,
  description,
  topics,
  totalXP: topics.flatMap((t) => t.levels).reduce((sum, l) => sum + l.xp, 0),
  estimatedHours,
  published: true,
});

export const academyCatalog = [
  {
    title: 'Cybersecurity Foundations',
    slug: 'cybersecurity-foundations',
    category: 'foundation',
    difficulty: 'beginner',
    icon: '🛡️',
    description: 'Build the core knowledge required for a professional cybersecurity career.',
    estimatedHours: 25,
    modules: [
      moduleDef({
        title: 'Introduction to Cybersecurity',
        slug: 'introduction-to-cybersecurity',
        category: 'cybersecurity',
        difficulty: 'beginner',
        icon: '🛡️',
        description: 'Core security concepts, threats, vulnerabilities, risk and the CIA triad.',
        estimatedHours: 2,
        topics: [
          topic('Cybersecurity Fundamentals', 1, [
            level({
              title: 'What is Cybersecurity?',
              description: 'Understand cybersecurity, information security, threats, vulnerabilities and risk.',
              content: 'Cybersecurity is the practice of protecting systems, networks, applications and data from unauthorized access, disruption, modification or destruction.',
              xp: 50,
              duration: 15,
              questions: [
                q('What does the term "cybersecurity" primarily refer to?', [
                  'Protecting systems, networks and data from digital attacks',
                  'Writing code for websites',
                  'Designing computer hardware',
                  'Managing social media accounts',
                ], 0, 'Cybersecurity focuses on protecting digital systems, networks and data from attacks and unauthorized activity.', 'easy', ['cybersecurity', 'fundamentals']),
                q('Which statement best describes a vulnerability?', [
                  'A weakness that can be exploited by a threat',
                  'A completed security incident',
                  'A backup of a database',
                  'A network protocol',
                ], 0, 'A vulnerability is a weakness or condition that can be exploited.', 'easy', ['risk', 'vulnerability']),
                q('What does risk represent in cybersecurity?', [
                  'Only the existence of a vulnerability',
                  'The combination of likelihood and impact of a harmful event',
                  'Only the cost of antivirus software',
                  'A type of authentication protocol',
                ], 1, 'Risk combines the likelihood of an event with its potential impact.', 'easy', ['risk']),
                q('Which three principles form the CIA triad?', [
                  'Confidentiality, Integrity, Availability',
                  'Control, Inspection, Authorization',
                  'Confidentiality, Inspection, Authentication',
                  'Control, Integrity, Access',
                ], 0, 'CIA stands for Confidentiality, Integrity and Availability.', 'easy', ['cia-triad']),
                q('Why is cybersecurity important to organizations?', [
                  'Only to improve website appearance',
                  'To protect data, operations, trust and business continuity',
                  'Only to reduce hardware costs',
                  'Only to satisfy developers',
                ], 1, 'Security protects information, services, customers, reputation and continuity.', 'easy', ['business-risk']),
              ],
            }),
            level({
              title: 'CIA Triad',
              description: 'Learn confidentiality, integrity and availability.',
              content: 'The CIA triad is a fundamental security model consisting of Confidentiality, Integrity and Availability.',
              xp: 50,
              duration: 15,
              questions: [
                q('What does confidentiality protect?', [
                  'Information from unauthorized disclosure',
                  'Systems from power loss',
                  'Only application performance',
                  'Only network speed',
                ], 0, 'Confidentiality limits information access to authorized parties.', 'easy', ['cia', 'confidentiality']),
                q('Which scenario is primarily an integrity issue?', [
                  'A user changes a transaction amount without authorization',
                  'A server becomes unavailable',
                  'A file is encrypted for an authorized recipient',
                  'A user logs in with MFA',
                ], 0, 'Unauthorized modification is an integrity failure.', 'easy', ['cia', 'integrity']),
                q('Which scenario is primarily an availability issue?', [
                  'Sensitive data is exposed',
                  'A system is unavailable during business hours',
                  'A log entry is altered',
                  'A user views a public webpage',
                ], 1, 'Availability concerns timely and reliable access to systems and data.', 'easy', ['cia', 'availability']),
                q('Which control most directly supports confidentiality?', [
                  'Access control',
                  'Disk defragmentation',
                  'CPU overclocking',
                  'Screen brightness',
                ], 0, 'Access control helps prevent unauthorized information disclosure.', 'easy', ['cia', 'controls']),
                q('Which security property is most directly affected when audit records are modified?', [
                  'Integrity',
                  'Availability',
                  'Confidentiality',
                  'Usability',
                ], 0, 'Changing records without authorization compromises integrity.', 'easy', ['cia', 'integrity']),
              ],
            }),
            level({
              title: 'Threats, Vulnerabilities and Risk',
              description: 'Learn how threats exploit weaknesses and create risk.',
              content: 'A threat is a potential cause of harm. A vulnerability is a weakness. Risk represents the potential impact and likelihood associated with a threat exploiting a vulnerability.',
              xp: 50,
              duration: 20,
              questions: [
                q('A phishing campaign attempting to steal credentials is best described as a:', [
                  'Threat',
                  'Patch',
                  'Control',
                  'Backup',
                ], 0, 'The phishing campaign is a potential source of harm and therefore a threat.', 'easy', ['threats']),
                q('An unpatched web server flaw is primarily a:', [
                  'Vulnerability',
                  'Threat actor',
                  'Security policy',
                  'Business asset',
                ], 0, 'The unpatched flaw is a weakness that can be exploited.', 'easy', ['vulnerabilities']),
                q('What can reduce risk?', [
                  'Reducing likelihood or impact',
                  'Ignoring vulnerabilities',
                  'Removing monitoring',
                  'Sharing credentials',
                ], 0, 'Security controls can reduce the likelihood of exploitation, the resulting impact, or both.', 'easy', ['risk']),
                q('A threat actor exploiting a weak password demonstrates which relationship?', [
                  'Threat exploiting a vulnerability',
                  'Asset creating a control',
                  'Backup creating availability',
                  'Encryption creating a threat',
                ], 0, 'The weak password is the vulnerability and the actor is the threat source.', 'easy', ['risk-model']),
                q('Which is the best first response when a serious vulnerability is discovered?', [
                  'Assess and prioritize the risk',
                  'Delete all logs',
                  'Publish credentials',
                  'Disable every system permanently',
                ], 0, 'Organizations typically assess severity, exploitability and impact so remediation can be prioritized.', 'medium', ['risk-management']),
              ],
            }),
          ]),
        ],
      }),

      moduleDef({
        title: 'Computer & Operating System Fundamentals',
        slug: 'computer-os-fundamentals',
        category: 'cybersecurity',
        difficulty: 'beginner',
        icon: '💻',
        description: 'Processes, memory, storage and access control concepts used across security work.',
        estimatedHours: 3,
        topics: [
          topic('Operating System Fundamentals', 1, [
            level({
              title: 'Processes and Threads',
              description: 'Understand how operating systems execute programs.',
              content: 'Processes represent running programs. Threads are execution units within processes.',
              xp: 50,
              duration: 20,
              questions: [
                q('What is a process?', ['A running program with its own execution context', 'A file extension', 'A network cable', 'A database table'], 0, 'A process represents an executing program and its associated resources.', 'easy', ['os', 'processes']),
                q('What is a thread?', ['An execution unit within a process', 'A physical CPU', 'A disk partition', 'A password database'], 0, 'Threads are execution paths inside a process.', 'easy', ['os', 'threads']),
                q('Why are processes useful for isolation?', ['They provide separate execution contexts and resource boundaries', 'They remove all authentication', 'They encrypt every file', 'They disable networking'], 0, 'Processes create operating-system-managed execution contexts and resource boundaries.', 'medium', ['os', 'isolation']),
              ],
            }),
            level({
              title: 'Memory Fundamentals',
              description: 'Understand RAM, virtual memory and memory allocation.',
              content: 'Operating systems manage physical and virtual memory so applications can execute efficiently and securely.',
              xp: 50,
              duration: 20,
              questions: [
                q('What is RAM primarily used for?', ['Temporary storage for actively used data and instructions', 'Permanent archival storage', 'DNS resolution', 'User authentication'], 0, 'RAM provides fast temporary storage used during program execution.', 'easy', ['memory']),
                q('What is virtual memory?', ['An abstraction that allows processes to use an address space backed by physical memory and storage', 'A type of firewall', 'A password vault', 'A CPU instruction'], 0, 'Virtual memory presents processes with an address space while the OS manages physical backing.', 'medium', ['memory', 'virtual-memory']),
                q('Why is memory protection important?', ['To prevent unintended or unauthorized access between execution contexts', 'To increase monitor brightness', 'To replace backups', 'To remove file permissions'], 0, 'Memory isolation reduces the chance that one process can improperly affect another.', 'medium', ['memory', 'security']),
              ],
            }),
            level({
              title: 'Files and Permissions',
              description: 'Understand filesystem access control.',
              content: 'Operating systems use permissions and access-control mechanisms to determine who can read, modify or execute resources.',
              xp: 50,
              duration: 20,
              questions: [
                q('What is the purpose of file permissions?', ['Control who can access or modify a resource', 'Increase network bandwidth', 'Encrypt every filename', 'Replace authentication'], 0, 'Permissions define allowed operations for users and groups.', 'easy', ['permissions']),
                q('Which principle recommends granting only required access?', ['Least privilege', 'Open access', 'Default trust', 'Maximum privilege'], 0, 'Least privilege minimizes unnecessary access.', 'easy', ['least-privilege']),
                q('Why are permissions important in security?', ['They reduce unauthorized access to resources', 'They guarantee malware cannot execute', 'They eliminate backups', 'They replace logging'], 0, 'Permissions are a core preventive access-control mechanism.', 'easy', ['access-control']),
              ],
            }),
          ]),
        ],
      }),

      moduleDef({
        title: 'Networking Fundamentals',
        slug: 'networking-fundamentals',
        category: 'networking',
        difficulty: 'beginner',
        icon: '🌐',
        description: 'Learn the networking concepts required for system administration and cybersecurity.',
        estimatedHours: 4,
        topics: [
          topic('Network Architecture', 1, [
            level({
              title: 'OSI Model',
              description: 'Learn the seven-layer OSI networking model.',
              content: 'The OSI model describes networking using seven conceptual layers: Physical, Data Link, Network, Transport, Session, Presentation and Application.',
              xp: 75,
              duration: 25,
              questions: [
                q('Which OSI layer is responsible for routing packets between networks?', ['Network', 'Transport', 'Presentation', 'Physical'], 0, 'Layer 3, the Network layer, handles logical addressing and routing.', 'easy', ['osi', 'networking']),
                q('Which OSI layer is associated with TCP?', ['Transport', 'Session', 'Data Link', 'Physical'], 0, 'TCP operates at the Transport layer.', 'easy', ['osi', 'tcp']),
                q('Which OSI layer handles frames and MAC addressing?', ['Data Link', 'Network', 'Application', 'Session'], 0, 'The Data Link layer handles frames and MAC addresses on local links.', 'medium', ['osi', 'mac']),
                q('Which layer is closest to the end-user application?', ['Application', 'Physical', 'Data Link', 'Network'], 0, 'The Application layer provides network services to applications.', 'easy', ['osi', 'application']),
                q('Why is the OSI model useful?', ['It provides a conceptual framework for understanding network functions', 'It is a physical network cable standard', 'It replaces all protocols', 'It automatically encrypts traffic'], 0, 'The OSI model helps break networking into understandable functional layers.', 'easy', ['osi']),
              ],
            }),
            level({
              title: 'TCP/IP',
              description: 'Understand the protocols behind modern networks.',
              content: 'TCP/IP is the protocol suite used by the Internet and modern computer networks.',
              xp: 75,
              duration: 25,
              questions: [
                q('What does TCP provide that UDP generally does not?', ['Reliable, ordered delivery', 'Encryption by default', 'DNS resolution', 'IP addressing'], 0, 'TCP provides connection-oriented reliable and ordered transport.', 'easy', ['tcp', 'udp']),
                q('What is IP responsible for?', ['Logical addressing and packet delivery across networks', 'Rendering HTML', 'Managing user accounts', 'Encrypting passwords'], 0, 'IP provides addressing and routing of packets between networks.', 'easy', ['ip']),
                q('Which protocol translates domain names into IP addresses?', ['DNS', 'SSH', 'SMTP', 'ARP'], 0, 'DNS resolves domain names to IP addresses and other records.', 'easy', ['dns']),
              ],
            }),
            level({
              title: 'IP Addressing',
              description: 'Understand IPv4, IPv6 and subnetting.',
              content: 'IP addressing identifies network interfaces and enables routing between networks.',
              xp: 75,
              duration: 30,
              questions: [
                q('How many bits are in an IPv4 address?', ['32', '16', '64', '128'], 0, 'IPv4 uses 32-bit addresses.', 'easy', ['ipv4']),
                q('How many bits are in an IPv6 address?', ['128', '32', '64', '256'], 0, 'IPv6 uses 128-bit addresses.', 'easy', ['ipv6']),
                q('What is the purpose of a subnet mask?', ['Define the network and host portions of an IPv4 address', 'Encrypt the packet', 'Identify the CPU', 'Resolve a hostname'], 0, 'The subnet mask determines which bits identify the network and which identify hosts.', 'medium', ['subnetting']),
              ],
            }),
          ]),
        ],
      }),

      moduleDef({
        title: 'Linux Security Fundamentals',
        slug: 'linux-security-fundamentals',
        category: 'linux',
        difficulty: 'beginner',
        icon: '🐧',
        description: 'Command-line, permissions, users, groups and defensive Linux fundamentals.',
        estimatedHours: 4,
        topics: [
          topic('Linux Command Line', 1, [
            level({
              title: 'Linux Terminal',
              description: 'Learn how to navigate Linux from the command line.',
              content: 'The Linux terminal provides a command-line interface for interacting with the operating system.',
              xp: 50,
              duration: 20,
              questions: [
                q('Which command prints the current working directory?', ['pwd', 'cd', 'ls', 'cat'], 0, 'pwd prints the current working directory.', 'easy', ['linux', 'cli']),
                q('Which command lists directory contents?', ['ls', 'mkdir', 'rm', 'whoami'], 0, 'ls lists files and directories.', 'easy', ['linux', 'cli']),
                q('Which command changes directories?', ['cd', 'pwd', 'grep', 'ps'], 0, 'cd changes the current working directory.', 'easy', ['linux', 'cli']),
              ],
            }),
            level({
              title: 'Linux Permissions',
              description: 'Understand Linux file permissions.',
              content: 'Linux permissions control read, write and execute access for owners, groups and other users.',
              xp: 75,
              duration: 25,
              questions: [
                q('What does the x permission generally allow on a regular file?', ['Execution', 'Deletion only', 'Ownership transfer', 'Network access'], 0, 'The execute bit permits execution of a file when other conditions are satisfied.', 'easy', ['linux', 'permissions']),
                q('What does chmod modify?', ['File mode permissions', 'DNS records', 'Kernel versions', 'CPU frequency'], 0, 'chmod changes filesystem permission bits.', 'easy', ['chmod']),
                q('What does 755 commonly represent for a file?', ['Owner rwx; group r-x; others r-x', 'Owner rw-; group rw-; others rw-', 'Owner r--; group r--; others r--', 'Owner rwx; everyone rwx'], 0, '755 maps to rwx for owner and r-x for group and others.', 'medium', ['chmod', 'octal']),
              ],
            }),
            level({
              title: 'Users and Groups',
              description: 'Understand Linux identity and access management.',
              content: 'Linux uses users and groups to control access to system resources.',
              xp: 75,
              duration: 25,
              questions: [
                q('Which command displays the current username?', ['whoami', 'uname', 'idfile', 'passwdshow'], 0, 'whoami prints the effective current username.', 'easy', ['linux', 'users']),
                q('Why are groups useful?', ['They allow permissions to be assigned to sets of users', 'They disable all access controls', 'They replace the kernel', 'They encrypt logs'], 0, 'Groups make access management easier by assigning rights to collections of users.', 'easy', ['linux', 'groups']),
                q('What security principle is supported by separate service accounts?', ['Reducing unnecessary privileges and improving accountability', 'Making every account administrator', 'Disabling logging', 'Sharing passwords'], 0, 'Dedicated accounts help isolate privileges and improve auditability.', 'medium', ['iam', 'least-privilege']),
              ],
            }),
          ]),
        ],
      }),
    ],
  },

  {
    title: 'Web Application Security',
    slug: 'web-application-security',
    category: 'web-security',
    difficulty: 'intermediate',
    icon: '🌐',
    description: 'Understand how modern web applications work and how common vulnerabilities are identified and prevented.',
    estimatedHours: 40,
    modules: [
      moduleDef({
        title: 'Web Security Fundamentals',
        slug: 'web-security-fundamentals-pro',
        category: 'web-security',
        difficulty: 'beginner',
        icon: '🌐',
        description: 'HTTP, cookies, sessions and browser security boundaries.',
        estimatedHours: 3,
        topics: [
          topic('HTTP Security', 1, [
            level({
              title: 'HTTP Requests and Responses',
              description: 'Understand the structure of HTTP communication.',
              content: 'HTTP requests contain methods, URLs, headers and optional bodies. Servers respond with status codes, headers and content.',
              xp: 75,
              duration: 25,
              questions: [
                q('Which HTTP method is normally used to retrieve a resource?', ['GET', 'POST', 'PATCH', 'DELETE'], 0, 'GET is designed to retrieve a resource without requesting a state-changing operation.', 'easy', ['http']),
                q('What is the purpose of an HTTP response status code?', ['Describe the result of processing the request', 'Store a password', 'Encrypt a URL', 'Identify a CPU'], 0, 'Status codes communicate the outcome class of a request.', 'easy', ['http', 'status-codes']),
                q('Which header tells a server what content type the client can accept?', ['Accept', 'Host-Name', 'Execute', 'Browser-Key'], 0, 'The Accept header communicates acceptable response media types.', 'medium', ['http', 'headers']),
              ],
            }),
            level({
              title: 'Cookies and Sessions',
              description: 'Understand browser sessions and authentication state.',
              content: 'Cookies allow web applications to maintain state between HTTP requests.',
              xp: 75,
              duration: 25,
              questions: [
                q('What is a common use of a session cookie?', ['Associate requests with a server-side session', 'Compile JavaScript', 'Route IP packets', 'Replace DNS'], 0, 'A session cookie can hold or reference an identifier used to maintain authenticated state.', 'easy', ['cookies', 'sessions']),
                q('What does the HttpOnly cookie attribute help reduce?', ['Client-side script access to the cookie', 'Server CPU usage', 'DNS latency', 'Database size'], 0, 'HttpOnly prevents JavaScript from directly reading the cookie through standard browser APIs.', 'medium', ['cookies', 'xss']),
                q('What does the Secure cookie attribute require in modern browsers?', ['Transmission over HTTPS', 'A strong password', 'A VPN', 'A database trigger'], 0, 'Secure cookies are intended to be sent only over secure HTTPS connections.', 'easy', ['cookies', 'https']),
              ],
            }),
            level({
              title: 'Same-Origin Policy',
              description: 'Understand an important browser security boundary.',
              content: 'The Same-Origin Policy restricts how scripts from one origin interact with resources from another origin.',
              xp: 100,
              duration: 30,
              questions: [
                q('Which set defines a web origin?', ['Scheme, host and port', 'Username and password only', 'Path and query only', 'Cookie and header only'], 0, 'An origin is defined by scheme, host and port.', 'medium', ['sop', 'browser-security']),
                q('Why is the Same-Origin Policy important?', ['It limits unsafe cross-origin script interactions', 'It encrypts every web request', 'It prevents all phishing', 'It replaces HTTPS'], 0, 'SOP is a key browser isolation boundary.', 'easy', ['sop']),
                q('Which mechanism can intentionally allow certain cross-origin resource interactions?', ['CORS', 'FTP', 'NTP', 'ICMP'], 0, 'CORS provides controlled cross-origin access for supported browser requests.', 'medium', ['cors', 'sop']),
              ],
            }),
          ]),
        ],
      }),

      moduleDef({
        title: 'OWASP Web Vulnerabilities',
        slug: 'owasp-web-vulnerabilities',
        category: 'web-security',
        difficulty: 'intermediate',
        icon: '🔥',
        description: 'Core web vulnerability classes with prevention-first learning and safe lab-oriented concepts.',
        estimatedHours: 8,
        topics: [
          topic('Injection', 1, [
            level({
              title: 'SQL Injection Fundamentals',
              description: 'Understand the root cause and prevention of SQL injection.',
              content: 'SQL injection occurs when untrusted input is incorporated into SQL commands without proper separation between code and data.',
              xp: 100,
              duration: 30,
              questions: [
                q('What is the primary root cause of SQL injection?', ['Mixing untrusted data with SQL code', 'Using HTTPS', 'Using indexes', 'Using CSS'], 0, 'SQL injection occurs when input is treated as executable SQL rather than strictly as data.', 'easy', ['sqli']),
                q('Which defense is generally preferred against SQL injection?', ['Parameterized queries', 'String concatenation', 'Disabling backups', 'Removing logging'], 0, 'Parameterized queries keep SQL code separate from user-supplied values.', 'easy', ['sqli', 'prevention']),
                q('Why is input validation alone not sufficient as the only SQL injection defense?', ['Validation can miss malicious variants and cannot replace code/data separation', 'Validation increases CPU speed', 'Validation encrypts the database', 'Validation disables SQL'], 0, 'Robust defense relies on safe query construction; validation can supplement rather than replace it.', 'medium', ['sqli', 'defense']),
              ],
            }),
            level({
              title: 'XSS Fundamentals',
              description: 'Understand reflected, stored and DOM-based XSS.',
              content: 'Cross-site scripting occurs when attacker-controlled content is interpreted as executable browser-side code.',
              xp: 100,
              duration: 30,
              questions: [
                q('Which type of XSS is stored on the server and later served to users?', ['Stored XSS', 'Reflected XSS', 'DOM-only CSS', 'Transport XSS'], 0, 'Stored XSS persists attacker-controlled content and later delivers it to users.', 'easy', ['xss']),
                q('Which defense is broadly important for XSS prevention?', ['Context-aware output encoding', 'Disabling HTTPS', 'Using shared passwords', 'Removing CSP'], 0, 'Output encoding appropriate to the output context prevents data from being interpreted as executable markup or script.', 'medium', ['xss', 'prevention']),
                q('What browser feature can add defense in depth against some XSS impacts?', ['Content Security Policy', 'FTP', 'ARP', 'NAT'], 0, 'CSP can restrict which scripts and other content a browser is allowed to load or execute.', 'medium', ['xss', 'csp']),
              ],
            }),
            level({
              title: 'Broken Access Control',
              description: 'Understand authorization failures and secure object access.',
              content: 'Broken access control occurs when applications fail to properly enforce what authenticated users are permitted to access or perform.',
              xp: 100,
              duration: 30,
              questions: [
                q('What is the difference between authentication and authorization?', ['Authentication verifies identity; authorization determines allowed actions', 'They are identical', 'Authorization verifies passwords; authentication grants permissions', 'Neither relates to security'], 0, 'Authentication answers who the user is; authorization answers what they may do.', 'easy', ['access-control']),
                q('What is an IDOR-like issue generally associated with?', ['Improper authorization over direct object references', 'Weak compression', 'DNS caching', 'Browser rendering'], 0, 'Insecure direct object access commonly occurs when the application fails to authorize access to a referenced object.', 'medium', ['idor', 'access-control']),
                q('Where should authorization checks be enforced?', ['On trusted server-side logic before protected actions or data are returned', 'Only in client-side JavaScript', 'Only in CSS', 'Only in browser cookies'], 0, 'Server-side authorization is authoritative because clients can be modified or bypassed.', 'easy', ['authorization']),
              ],
            }),
          ]),
        ],
      }),
    ],
  },

  {
    title: 'Bug Bounty Hunter',
    slug: 'bug-bounty-hunter',
    category: 'bug-bounty',
    difficulty: 'intermediate',
    icon: '🎯',
    description: 'Build a responsible vulnerability research workflow from scope to reporting.',
    estimatedHours: 50,
    modules: [
      moduleDef({
        title: 'Bug Bounty Methodology',
        slug: 'bug-bounty-methodology',
        category: 'bug-bounty',
        difficulty: 'intermediate',
        icon: '🎯',
        description: 'Methodology, recon, scope analysis and professional reporting.',
        estimatedHours: 6,
        topics: [
          topic('Reconnaissance', 1, [
            level({
              title: 'Program Scope',
              description: 'Understand authorized targets and testing boundaries.',
              content: 'A bug bounty scope defines which assets and vulnerability classes are authorized for testing.',
              xp: 100,
              duration: 25,
              questions: [
                q('Why is scope essential in bug bounty testing?', ['It defines what you are authorized to test', 'It guarantees a bounty', 'It disables all vulnerabilities', 'It replaces reporting'], 0, 'Scope establishes the legal and programmatic boundary for research.', 'easy', ['bug-bounty', 'scope']),
                q('What should you do before testing an asset?', ['Verify that it is explicitly in scope', 'Assume it is allowed because it looks related', 'Disable monitoring', 'Publish credentials'], 0, 'Only explicitly authorized assets should be tested.', 'easy', ['scope', 'ethics']),
                q('What is an unsafe assumption?', ['A related domain must be in scope', 'The program rules define authorized assets', 'Out-of-scope systems should be avoided', 'Research should follow policy'], 0, 'Relationship to a target does not itself create authorization.', 'easy', ['scope']),
              ],
            }),
            level({
              title: 'Asset Discovery',
              description: 'Learn responsible methods of discovering in-scope assets.',
              content: 'Asset discovery identifies systems and applications belonging to an authorized target.',
              xp: 100,
              duration: 30,
              questions: [
                q('What is the goal of asset discovery?', ['Identify authorized systems and applications that belong to the target', 'Attack random public systems', 'Disable DNS', 'Remove logs'], 0, 'Discovery maps the authorized target attack surface.', 'easy', ['recon']),
                q('Why should discovery data be organized?', ['To prioritize authorized testing and track coverage', 'To hide incidents', 'To share credentials', 'To disable monitoring'], 0, 'Structured discovery helps researchers avoid blind spots and prioritize responsibly.', 'easy', ['recon']),
                q('Which practice is safest during reconnaissance?', ['Respect rate limits, program rules and authorization boundaries', 'Ignore program rules', 'Scan unrelated organizations', 'Use stolen accounts'], 0, 'Responsible reconnaissance follows the program policy and minimizes unnecessary impact.', 'easy', ['recon', 'ethics']),
              ],
            }),
            level({
              title: 'Attack Surface Mapping',
              description: 'Organize discovered assets into an attack-surface model.',
              content: 'Attack surface mapping helps researchers understand entry points and prioritize authorized testing.',
              xp: 100,
              duration: 30,
              questions: [
                q('What is an attack surface?', ['The collection of reachable assets and interfaces that may expose security risk', 'Only a firewall', 'Only a database', 'Only user passwords'], 0, 'Attack surface includes applications, APIs, services and other reachable interfaces.', 'medium', ['attack-surface']),
                q('Why prioritize attack-surface areas?', ['To focus effort where risk and authorization justify deeper testing', 'To scan everything indiscriminately', 'To avoid documentation', 'To remove logs'], 0, 'Prioritization makes research more efficient and controlled.', 'medium', ['methodology']),
                q('A newly discovered API endpoint should first be:', ['Checked against program authorization and documented', 'Immediately attacked with random payloads', 'Shared publicly', 'Ignored'], 0, 'Authorization and documentation should precede deeper testing.', 'easy', ['api', 'scope']),
              ],
            }),
          ]),
        ],
      }),
    ],
  },
];

export const labCatalog = [
  {
    title: 'HTTP Request Investigation',
    slug: 'http-request-investigation',
    category: 'web-security',
    difficulty: 'easy',
    type: 'investigation',
    moduleSlug: 'web-security-fundamentals-pro',
    description: 'Analyze a simulated HTTP request and identify important security properties.',
    instructions: 'Inspect the provided request and identify the HTTP method, path, headers, cookies and security-relevant information.',
    objectives: ['Identify HTTP request components', 'Understand cookies', 'Identify security-sensitive headers'],
    hints: ['Start with the request line.', 'Then inspect the headers.'],
    xp: 100,
    published: true,
  },
  {
    title: 'Scope Analysis',
    slug: 'scope-analysis',
    category: 'bug-bounty',
    difficulty: 'easy',
    type: 'scenario',
    moduleSlug: 'bug-bounty-methodology',
    description: 'Practice determining whether assets fall inside an authorized bug bounty scope.',
    instructions: 'Review a simulated bug bounty program policy and classify assets as in-scope or out-of-scope.',
    objectives: ['Understand scope', 'Identify authorized targets', 'Avoid unauthorized testing'],
    hints: ['Read the scope carefully.', 'Do not assume related domains are authorized.'],
    xp: 100,
    published: true,
  },
];

export const achievementCatalog = [
  { name: 'First Steps', slug: 'first-steps', description: 'Complete your first lesson.', icon: '🚀', xpReward: 25, requirement: 'complete_first_lesson', rarity: 'common' },
  { name: 'Quiz Initiate', slug: 'quiz-initiate', description: 'Complete your first quiz.', icon: '🧠', xpReward: 50, requirement: 'complete_first_quiz', rarity: 'common' },
  { name: 'Lab Initiate', slug: 'lab-initiate', description: 'Complete your first cybersecurity lab.', icon: '🧪', xpReward: 50, requirement: 'complete_first_lab', rarity: 'common' },
  { name: 'Cyber Explorer', slug: 'cyber-explorer', description: 'Earn 500 XP.', icon: '🧭', xpReward: 100, requirement: 'xp_500', rarity: 'rare' },
  { name: 'Security Apprentice', slug: 'security-apprentice', description: 'Earn 1000 XP.', icon: '🔐', xpReward: 200, requirement: 'xp_1000', rarity: 'rare' },
  { name: 'HackStratum Elite', slug: 'hackstratum-elite', description: 'Earn 5000 XP.', icon: '👑', xpReward: 1000, requirement: 'xp_5000', rarity: 'legendary' },
];

export function validateCatalog(catalog = academyCatalog) {
  const errors = [];
  const moduleSlugs = new Set();

  for (const path of catalog) {
    if (!path.slug) errors.push(`Learning path missing slug: ${path.title}`);
    for (const module of path.modules || []) {
      if (moduleSlugs.has(module.slug)) errors.push(`Duplicate module slug: ${module.slug}`);
      moduleSlugs.add(module.slug);

      for (const topicItem of module.topics || []) {
        for (const lesson of topicItem.levels || []) {
          if (!lesson.title || !lesson.content) errors.push(`Incomplete level in ${module.slug}: ${lesson.title || '(untitled)'}`);
          for (const question of lesson.questions || []) {
            if (!question.question) errors.push(`Question missing text in ${module.slug}/${lesson.title}`);
            if (!Array.isArray(question.options) || question.options.length < 2) errors.push(`Question needs >=2 options in ${module.slug}/${lesson.title}`);
            if (question.correctIndex < 0 || question.correctIndex >= question.options.length) errors.push(`Invalid correctIndex in ${module.slug}/${lesson.title}`);
          }
        }
      }
    }
  }

  return errors;
}

export default academyCatalog;
