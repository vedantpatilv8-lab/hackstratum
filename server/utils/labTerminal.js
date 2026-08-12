const commands = {
  help: () => `
HackStratum Lab Terminal

Available commands:
  help       Show available commands
  clear      Clear terminal
  whoami     Show current operator
  pwd        Show current directory
  ls         List files
  cat        Read a lab file
  grep       Search lab files
  nmap       Simulated network scan
  curl       Simulated HTTP request
  ping       Simulated connectivity test
  ip         Show simulated network configuration
  ifconfig   Show simulated interfaces
  netstat    Show simulated connections
`,

  whoami: () => 'analyst',

  pwd: () => '/home/analyst',

  ls: () => `
drwxr-xr-x  logs
drwxr-xr-x  evidence
-rw-r--r--  notes.txt
-rw-r--r--  target.txt
`,

  'ls -la': () => `
drwxr-xr-x  .
drwxr-xr-x  ..
drwxr-xr-x  logs
drwxr-xr-x  evidence
-rw-r--r--  notes.txt
-rw-r--r--  target.txt
`,

  'cat notes.txt': () => `
HackStratum investigation notes

Target: 10.10.10.20
Primary service: unknown
Web service detected.
Further enumeration required.
`,

  'cat target.txt': () => `
TARGET SYSTEM
IP: 10.10.10.20
STATUS: ONLINE
ENVIRONMENT: HACKSTRATUM-SIMULATION
`,

  'ip': () => `
Simulated network configuration

eth0
  inet 10.10.10.50/24
  gateway 10.10.10.1

lo
  inet 127.0.0.1
`,

  'ifconfig': () => `
eth0: 10.10.10.50
netmask: 255.255.255.0
gateway: 10.10.10.1

lo: 127.0.0.1
`,

  'nmap 10.10.10.20': () => `
Starting Nmap HackStratum Simulator

Nmap scan report for 10.10.10.20

PORT     STATE SERVICE
22/tcp   open  ssh
80/tcp   open  http
443/tcp  open  https

Simulation complete.
`,

  'nmap -sV 10.10.10.20': () => `
Starting Nmap HackStratum Simulator

PORT     STATE SERVICE VERSION
22/tcp   open  ssh     OpenSSH
80/tcp   open  http    HackStratum-Web
443/tcp  open  https   HackStratum-Web

Service detection complete.
`,

  'curl http://10.10.10.20': () => `
HTTP/1.1 200 OK
Server: HackStratum
Content-Type: text/html

<html>
HackStratum Target Server
</html>
`,

  'curl -I http://10.10.10.20': () => `
HTTP/1.1 200 OK
Server: HackStratum
Content-Type: text/html
Connection: simulated
`,

  'ping 10.10.10.20': () => `
PING 10.10.10.20

64 bytes from 10.10.10.20:
icmp_seq=1 ttl=64 time=2.1 ms

64 bytes from 10.10.10.20:
icmp_seq=2 ttl=64 time=1.8 ms

--- 10.10.10.20 ping statistics ---
2 packets transmitted
2 packets received
0% packet loss
`,

  netstat: () => `
Active simulated connections

Proto  Local Address       Foreign Address       State
tcp    10.10.10.50:49152   10.10.10.20:22       ESTABLISHED
tcp    10.10.10.50:49153   10.10.10.20:80       ESTABLISHED
`,
};

export const executeLabCommand = (input) => {
  const command = input.trim();

  if (!command) {
    return '';
  }

  if (command === 'clear') {
    return '__CLEAR__';
  }

  if (commands[command]) {
    return commands[command]();
  }

  if (command.startsWith('grep ')) {
    return `
grep: simulated search

Matching evidence:
authentication
security
target
`;
  }

  return `Command not available in HackStratum simulation: ${command}`;
};