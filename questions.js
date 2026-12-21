// GATE CSE questions. Official PYQs: question text from the official papers; explanations written for this app.
// Practice questions are original GATE-style questions. Format: see README.md
window.SUBJECTS = ["Programming & DS", "Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks", "Computer Organization", "Digital Logic", "Discrete Mathematics", "Engineering Mathematics", "General Aptitude"];
window.QUESTIONS = [
 {
  "id": "2025set2-q1",
  "year": "2025 Set 2",
  "qno": 1,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Despite his initial hesitation, Rehman's _________ to contribute to the success of the project never wavered.",
  "exp": "*Resolve* (firm determination) is what \"never wavered\" describes.",
  "options": [
   "ambivalence",
   "satisfaction",
   "resolve",
   "revolve"
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q2",
  "year": "2025 Set 2",
  "qno": 2,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Bird : Nest :: Bee : _______",
  "exp": "A bird lives in a nest, and a bee lives in a hive.",
  "options": [
   "Kennel",
   "Hammock",
   "Hive",
   "Lair"
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q3",
  "year": "2025 Set 2",
  "qno": 3,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "If $Pe^x = Qe^{-x}$ for all real values of x, which statement is true?",
  "exp": "$Pe^{2x} = Q$ for every x. The left side changes with x unless P = 0, and then Q = 0 too.",
  "options": [
   "P = Q = 0",
   "P = Q = 1",
   "P = 1; Q = −1",
   "$\\frac PQ = 0$"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q5",
  "year": "2025 Set 2",
  "qno": 5,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $p_1$ and $p_2$ be two arbitrary prime numbers. Which statement is correct for all values of $p_1$ and $p_2$?",
  "exp": "A product of two primes always has those primes as factors, so it isn't prime. Counter-examples for the others: 2 + 3 = 5, 3 + 5 + 1 = 9, and 3·5 + 1 = 16.",
  "options": [
   "$p_1 + p_2$ is not a prime number.",
   "$p_1p_2$ is not a prime number.",
   "$p_1 + p_2 + 1$ is a prime number.",
   "$p_1p_2 + 1$ is a prime number."
  ],
  "answer": 1
 },
 {
  "id": "2025set2-q6",
  "year": "2025 Set 2",
  "qno": 6,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "\"Even if I had known that you were in the hospital, I would not have gone there to see you\", Ramya told Josephine. Based only on this, which inference is logically correct?",
  "exp": "\"Even if I *had known*\" is a counterfactual, so she didn't actually know. Nothing supports C or D.",
  "options": [
   "Ramya knew that Josephine was in the hospital.",
   "Ramya did not know that Josephine was in the hospital.",
   "Ramya and Josephine were once close friends; but now, they are not.",
   "Josephine was in the hospital due to an injury to her leg."
  ],
  "answer": 1
 },
 {
  "id": "2025set2-q7",
  "year": "2025 Set 2",
  "qno": 7,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "If IMAGE and FIELD are coded as FHBNJ and EMFJG respectively, which is the most appropriate code for BEACH?",
  "exp": "Shift each letter by +1 and reverse: IMAGE → JNBHF → FHBNJ. BEACH → CFBDI → **IDBFC**.",
  "options": [
   "CEADP",
   "IDBFC",
   "JGIBC",
   "IBCEC"
  ],
  "answer": 1
 },
 {
  "id": "2025set2-q8",
  "year": "2025 Set 2",
  "qno": 8,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Which option fits the data?\n\n| i | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| Input I | 20 | −4 | 10 | 15 |\n| Output X | 20 | 16 | 26 | 41 |\n| Output Y | 20 | −80 | −800 | −12000 |",
  "exp": "X adds the input: 20 − 4 = 16, + 10 = 26, + 15 = 41. Y multiplies by it: 20 × −4 = −80, × 10 = −800, × 15 = −12000.",
  "options": [
   "X(i) = X(i−1) + I(i); Y(i) = Y(i−1)·I(i); i > 0",
   "X(i) = X(i−1)·I(i); Y(i) = Y(i−1) + I(i); i > 0",
   "X(i) = X(i−1)·I(i); Y(i) = Y(i−1)·I(i); i > 0",
   "X(i) = X(i−1) + I(i); Y(i) = Y(i−1)·I(i−1); i > 0"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q9",
  "year": "2025 Set 2",
  "qno": 9,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "PQRS is a square of side 2 cm and PLMN is a rectangle. Corner L of the rectangle lies on side QR, and side MN passes through corner S of the square. What is the area (in cm²) of rectangle PLMN?",
  "exp": "Triangle PLS has base PL and its apex S on the opposite side MN, so its area is half the rectangle. Seen from base PS, its height is the side of the square: ½ × 2 × 2 = 2. So the rectangle is **4**.",
  "options": [
   "$2\\sqrt2$",
   "2",
   "8",
   "4"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q11",
  "year": "2025 Set 2",
  "qno": 11,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "If $A = \\begin{pmatrix}1&2\\\\2&-1\\end{pmatrix}$, which is $A^8$?",
  "exp": "$A^2 = 5I$, so $A^8 = (5I)^4 = 625I$.",
  "options": [
   "$\\begin{pmatrix}25&0\\\\0&25\\end{pmatrix}$",
   "$\\begin{pmatrix}125&0\\\\0&125\\end{pmatrix}$",
   "$\\begin{pmatrix}625&0\\\\0&625\\end{pmatrix}$",
   "$\\begin{pmatrix}3125&0\\\\0&3125\\end{pmatrix}$"
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q12",
  "year": "2025 Set 2",
  "qno": 12,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "The value of $x > 1$ satisfying $\\int_1^x t\\ln t\\,dt = \\frac14$ is",
  "exp": "$\\int_1^x t\\ln t\\,dt = \\frac{x^2\\ln x}{2} - \\frac{x^2}{4} + \\frac14$. Setting this to ¼ gives $\\ln x = \\frac12$, so $x = \\sqrt e$.",
  "options": [
   "$\\sqrt e$",
   "e",
   "$e^2$",
   "e − 1"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q13",
  "year": "2025 Set 2",
  "qno": 13,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "In a binary tree T every node has either zero or two children, and T has n > 0 nodes. How many nodes have exactly two children?",
  "exp": "In a full binary tree, leaves = internal + 1. So n = 2I + 1 and $I = \\frac{n-1}{2}$.",
  "options": [
   "$\\frac{n-2}{2}$",
   "$\\frac{n-1}{2}$",
   "$\\frac n2$",
   "$\\frac{n+1}{2}$"
  ],
  "answer": 1
 },
 {
  "id": "2025set2-q14",
  "year": "2025 Set 2",
  "qno": 14,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "L, M and N are non-singular 3 × 3 matrices with $L^2 = L^{-1}$, $M = L^8$ and $N = L^2$. What is det(M − N)?",
  "exp": "$L^3 = I$, so $M = L^8 = L^6L^2 = L^2 = N$. Then M − N = 0, with determinant 0.",
  "options": [
   "0",
   "1",
   "2",
   "3"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q15",
  "year": "2025 Set 2",
  "qno": 15,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let P(x) be an arbitrary predicate over the natural numbers. Which statement is TRUE?",
  "exp": "That is mathematical induction. The others only reach numbers below or above a fixed point, not all naturals.",
  "options": [
   "$(P(0) \\wedge \\forall x[P(x) \\Rightarrow P(x+1)]) \\Rightarrow \\forall x\\,P(x)$",
   "$(P(0) \\wedge \\forall x[P(x) \\Rightarrow P(x-1)]) \\Rightarrow \\forall x\\,P(x)$",
   "$(P(1000) \\wedge \\forall x[P(x) \\Rightarrow P(x-1)]) \\Rightarrow \\forall x\\,P(x)$",
   "$(P(1000) \\wedge \\forall x[P(x) \\Rightarrow P(x+1)]) \\Rightarrow \\forall x\\,P(x)$"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q16",
  "year": "2025 Set 2",
  "qno": 16,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "(i) ARP maps an IP address to the corresponding hardware (link-layer) address. (ii) A single TCP segment from S to R cannot carry both data from S to R and an acknowledgement for a segment from R to S. Which is CORRECT?",
  "exp": "(i) is ARP's job. (ii) is false: TCP piggybacks ACKs on data segments.",
  "options": [
   "Both (i) and (ii) are TRUE",
   "(i) is TRUE and (ii) is FALSE",
   "(i) is FALSE and (ii) is TRUE",
   "Both (i) and (ii) are FALSE"
  ],
  "answer": 1
 },
 {
  "id": "2025set2-q17",
  "year": "2025 Set 2",
  "qno": 17,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Match: (i) Distance vector routing, (ii) Link state routing with (a) Bellman-Ford, (b) Dijkstra.",
  "exp": "Distance vector uses Bellman-Ford, and link state runs Dijkstra on the full map.",
  "options": [
   "(i)–(a) and (ii)–(b)",
   "(i)–(a) and (ii)–(a)",
   "(i)–(b) and (ii)–(a)",
   "(i)–(b) and (ii)–(b)"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q18",
  "year": "2025 Set 2",
  "qno": 18,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "A machine receives an IPv4 datagram whose protocol field holds the number of protocol X. Which is NOT a possible candidate for X?",
  "exp": "ICMP, IGMP and OSPF ride directly on IP with their own protocol numbers. RIP runs over UDP (port 520), so the field would say UDP.",
  "options": [
   "ICMP",
   "IGMP",
   "OSPF",
   "RIP"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q19",
  "year": "2025 Set 2",
  "qno": 19,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "What does this program print?\n```c\n#include <stdio.h>\nvoid stringcopy(char *, char *);\nint main(){\n    char a[30] = \"@#Hello World!\";\n    stringcopy(a, a + 2);\n    printf(\"%s\\n\", a);\n    return 0;\n}\nvoid stringcopy(char *s, char *t) {\n    while(*t)\n        *s++ = *t++;\n}\n```",
  "exp": "\"Hello World!\" (12 chars) is shifted 2 places left, but the loop stops before copying '\\0'. The old last two chars \"d!\" stay, giving **Hello World!d!**.",
  "options": [
   "@#Hello World!",
   "Hello World!",
   "ello World!",
   "Hello World!d!"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q20",
  "year": "2025 Set 2",
  "qno": 20,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "For an unordered list of N distinct integers, what is the minimum number of comparisons needed to find an integer that is NOT the largest?",
  "exp": "Compare any two elements: the smaller one can't be the largest.",
  "options": [
   "1",
   "N − 1",
   "N",
   "2N − 1"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q21",
  "year": "2025 Set 2",
  "qno": 21,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Backpatching in intermediate code generation: (I) can be used to generate code for Boolean expressions in one pass; (II) can be used to generate code for flow-of-control statements in one pass. Which is CORRECT?",
  "exp": "Backpatching leaves jump targets blank and fills them in later, which is exactly how both are done in one pass.",
  "options": [
   "Only (I) is correct.",
   "Only (II) is correct.",
   "Both (I) and (II) are correct.",
   "Neither (I) nor (II) is correct."
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q22",
  "year": "2025 Set 2",
  "qno": 22,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Syntax directed translation rules:\n- Rule 1: $R \\to AB$ { B.i = R.i − 1; A.i = B.i; R.i = A.i + 1; }\n- Rule 2: $P \\to CD$ { P.i = C.i + D.i; D.i = C.i + 2; }\n- Rule 3: $Q \\to EF$ { Q.i = E.i + F.i; }\n\nWhich option is CORRECT?",
  "exp": "- Rule 1: A takes its value from its *right* sibling B, so it is not L-attributed, and it has inherited attributes, so it is not S-attributed.\n- Rule 2: D inherits from its left sibling C, which is fine for L but not S.\n- Rule 3: only synthesized attributes, so it is both.",
  "options": [
   "Rule 1 is S- and L-attributed; Rule 2 is S-attributed and not L-attributed; Rule 3 is neither",
   "Rule 1 is neither; Rule 2 is S- and L-attributed; Rule 3 is S- and L-attributed",
   "Rule 1 is neither; Rule 2 is not S-attributed and is L-attributed; Rule 3 is S- and L-attributed",
   "Rule 1 is S-attributed and not L-attributed; Rule 2 is not S-attributed and is L-attributed; Rule 3 is S- and L-attributed"
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q23",
  "year": "2025 Set 2",
  "qno": 23,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "A network uses Ethernet (1500-byte max data field) and IPv4 with no options. A UDP segment carrying 7488 bytes of payload is transmitted. What are the total number of fragments and the size of the last fragment including its IPv4 header?",
  "exp": "IP payload = 7488 + 8 (UDP header) = 7496. Each fragment carries 1480 bytes (a multiple of 8): 5 × 1480 = 7400, leaving 96. That makes 6 fragments, and the last is 96 + 20 = **116** bytes.",
  "options": [
   "5 fragments, 1488 bytes",
   "6 fragments, 88 bytes",
   "6 fragments, 108 bytes",
   "6 fragments, 116 bytes"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q24",
  "year": "2025 Set 2",
  "qno": 24,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Which language is accepted by a deterministic pushdown automaton?",
  "exp": "A DPDA can simulate a DFA by ignoring its stack. DPDAs can't handle every CFL (e.g. even palindromes).",
  "options": [
   "Any regular language.",
   "Any context-free language.",
   "Any language accepted by a non-deterministic pushdown automaton.",
   "Any decidable language."
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q25",
  "year": "2025 Set 2",
  "qno": 25,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "G1 and G2 are context-free grammars and R is a regular expression. Which question is decidable?",
  "exp": "Emptiness of a CFG is decidable by checking whether the start symbol can derive a terminal string. The other three are undecidable.",
  "options": [
   "Is L(G1) = L(G2)?",
   "Is L(G1) ∩ L(G2) = ∅?",
   "Is L(G1) = L(R)?",
   "Is L(G1) = ∅?"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q26",
  "year": "2025 Set 2",
  "qno": 26,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "P1, P2, P3 and P4 arrive at 0, 1, 2 and 8 ms with execution times 10, 13, 6 and 9 ms. Under SRTF (ignore context switches), what is the average turnaround time in ms?",
  "exp": "P1 0–2, P3 2–8, P1 8–16, P4 16–25, P2 25–38. Turnaround times are 16, 37, 6 and 17, so the average is 76 / 4 = **19**.",
  "options": [
   "22",
   "15",
   "37",
   "19"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q27",
  "year": "2025 Set 2",
  "qno": 27,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Two joint holders of account A made simultaneous transfers of Rs. 10000 each from A to B. Both read A's balance as Rs. 11000 and both went through. B was credited twice, but A was debited only once and ended at Rs. 1000. Which properties were certainly violated?",
  "exp": "The two transactions interfered (a lost update), so isolation failed. Rs. 10000 was created from nothing, so consistency failed. Each transaction did complete fully and persist.",
  "options": [
   "Atomicity",
   "Consistency",
   "Isolation",
   "Durability"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2025set2-q28",
  "year": "2025 Set 2",
  "qno": 28,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of these are part of a processor's Instruction Set Architecture?",
  "exp": "The ISA is what programmers see: instructions, registers and addressing. Cache and clock speed are implementation details.",
  "options": [
   "The size of the cache memory",
   "The clock frequency of the processor",
   "The number of cache memory levels",
   "The total number of registers"
  ],
  "answer": [
   3
  ]
 },
 {
  "id": "2025set2-q29",
  "year": "2025 Set 2",
  "qno": 29,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 1,
  "q": "Which statements about BFS and DFS on an undirected simple graph G are TRUE?",
  "exp": "In an undirected DFS every non-tree edge joins an ancestor and a descendant. BFS levels of adjacent vertices differ by at most 1. Either search finds components. DFS paths can be long, so A is false.",
  "options": [
   "A DFS tree of G is a Shortest Path tree of G.",
   "Every non-tree edge of G with respect to a DFS tree is a forward/back edge.",
   "If (u, v) is a non-tree edge of G with respect to a BFS tree, then the distances from the source s to u and v in the BFS tree are within ±1 of each other.",
   "Both BFS and DFS can be used to find the connected components of G."
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2025set2-q30",
  "year": "2025 Set 2",
  "qno": 30,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 1,
  "q": "Match List I to List II: (i) Context free languages, (ii) Recursive languages, (iii) Regular languages; (a) Closed under union, (b) Not closed under complementation, (c) Closed under intersection.",
  "exp": "CFLs must take (b), since recursive and regular languages are closed under complement. Recursive and regular languages are closed under both union and intersection, so either assignment works.",
  "options": [
   "(i)–(a), (ii)–(b), (iii)–(c)",
   "(i)–(b), (ii)–(a), (iii)–(c)",
   "(i)–(b), (ii)–(c), (iii)–(a)",
   "(i)–(a), (ii)–(c), (iii)–(b)"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2025set2-q32",
  "year": "2025 Set 2",
  "qno": 32,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "Two signed 2's complement numbers are multiplied with Booth's algorithm: M = 1100 1101 1110 1101 and Q = 1010 0100 1010 1010. The total number of addition and subtraction operations performed is ______.",
  "exp": "Booth adds or subtracts whenever adjacent bits of Q (with an extra 0 appended on the right) differ. Q0 = 1010 0100 1010 1010 0 has **13** such changes.",
  "answer": [
   13,
   13
  ]
 },
 {
  "id": "2025set2-q33",
  "year": "2025 Set 2",
  "qno": 33,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "```c\nint x=126,y=105;\ndo {\n    if(x>y) x=x-y;\n    else y=y-x;\n} while(x!=y);\nprintf(\"%d\",x);\n```\nThe output is ______.",
  "exp": "This is the subtraction form of Euclid's algorithm: gcd(126, 105) = **21**.",
  "answer": [
   21,
   21
  ]
 },
 {
  "id": "2025set2-q34",
  "year": "2025 Set 2",
  "qno": 34,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "In a 4-bit ripple counter, the waveform at the last flip-flop has a period of 64 µs. The frequency of the ripple counter (clock) in kHz is ______.",
  "exp": "Each stage halves the frequency, so the last stage's period is 16 × the clock period. The clock period is 4 µs, which is **250 kHz**.",
  "answer": [
   250,
   250
  ]
 },
 {
  "id": "2025set2-q35",
  "year": "2025 Set 2",
  "qno": 35,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "The values 10, −4, 15, 30, 20, 5, 60, 19 are inserted in that order into an empty binary search tree T. The number of edges on the path from the node containing 19 to the root is ______.",
  "exp": "The path is 10 → 15 → 30 → 20 → 19: **4** edges.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2025set2-q36",
  "year": "2025 Set 2",
  "qno": 36,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "Stop-and-Wait sends 3000-bit frames on a 2000 bps channel with 100 ms propagation delay (negligible processing and ACK size). What is the channel utilization in percent?",
  "exp": "Transmission time is 1.5 s. Utilization = 1.5 / (1.5 + 2 × 0.1) = **88.23%**.",
  "options": [
   "88.23",
   "93.75",
   "85.44",
   "66.67"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q37",
  "year": "2025 Set 2",
  "qno": 37,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "G is an edge-weighted undirected graph with positive weights, and a positive constant α is added to every edge. Which is TRUE about MSTs and shortest paths before and after?",
  "exp": "Every spanning tree has V − 1 edges, so all grow by the same amount. Paths with more edges grow more, so a shortest path can change.",
  "options": [
   "Every MST remains an MST, and every SP remains an SP.",
   "MSTs need not remain MSTs, and every SP remains an SP.",
   "Every MST remains an MST, and SPs need not remain SPs.",
   "MSTs need not remain MSTs, and SPs need not remain SPs."
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q38",
  "year": "2025 Set 2",
  "qno": 38,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "A meld combines two instances of a data structure into one. What are the worst-case meld times for size-n instances of: P, an unsorted doubly linked list with head and tail pointers; Q, an array min-heap; R, a binary search tree?",
  "exp": "- Lists: link tail to head, Θ(1).\n- Heaps: concatenate the arrays and run build-heap, Θ(n).\n- BSTs: merge the two inorder lists and build a balanced tree, Θ(n).",
  "options": [
   "P: Θ(1), Q: Θ(n), R: Θ(n)",
   "P: Θ(1), Q: Θ(n log n), R: Θ(n)",
   "P: Θ(n), Q: Θ(n log n), R: Θ($n^2$)",
   "P: Θ(1), Q: Θ(n), R: Θ(n log n)"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q39",
  "year": "2025 Set 2",
  "qno": 39,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "A direct-mapped cache uses 4 tag bits and 12 index bits, with 1-byte blocks (byte addressable, nothing else stored). What are the sizes of main memory and the cache?",
  "exp": "The address is 4 + 12 + 0 = 16 bits, so memory is $2^{16}$ = 64 KB. The cache has $2^{12}$ one-byte lines = 4 KB.",
  "options": [
   "64 KB and 4 KB",
   "128 KB and 16 KB",
   "64 KB and 8 KB",
   "128 KB and 6 KB"
  ],
  "answer": 0
 },
 {
  "id": "2025set2-q40",
  "year": "2025 Set 2",
  "qno": 40,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Grammar G: $S \\to Aa \\mid bAc \\mid dc \\mid bda$, $A \\to d$. Which statement is TRUE?",
  "exp": "After reading d from the start, SLR has a conflict: reduce $A \\to d$ (FOLLOW(A) = {a, c}) or shift for $S \\to d\\bullet c$.\nAfter reading \"bd\", it must choose between reducing $A \\to d$ and shifting a for $bda$.\nLR(1) lookaheads separate these cases (a after the first, c after \"b\"), and merging states adds no conflict. So G is LALR(1) but not SLR(1).",
  "options": [
   "G is neither LALR(1) nor SLR(1)",
   "G is CLR(1), not LALR(1)",
   "G is LALR(1), not SLR(1)",
   "G is LALR(1), also SLR(1)"
  ],
  "answer": 2
 },
 {
  "id": "2025set2-q41",
  "year": "2025 Set 2",
  "qno": 41,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "An array of n distinct elements is bitonic if it increases up to some index i and decreases after it. What is the best worst-case bound on comparisons to search for an element in a bitonic array?",
  "exp": "Binary search for the peak, then binary search each sorted half: a few log n searches, which is Θ(log n).",
  "options": [
   "Θ(n)",
   "Θ(1)",
   "Θ($\\log^2 n$)",
   "Θ(log n)"
  ],
  "answer": 3
 },
 {
  "id": "2025set2-q42",
  "year": "2025 Set 2",
  "qno": 42,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "F is the set of all functions from {1, …, n} to {0, 1}. Define f ≼ g iff f(x) ≤ g(x) for every x. Which statements are TRUE?",
  "exp": "Each function is a bit-vector (a subset), and ≼ is subset inclusion. That is a partial order, and the Boolean lattice has meet = AND and join = OR. It isn't symmetric.",
  "options": [
   "≼ is a symmetric relation",
   "(F, ≼) is a partial order",
   "(F, ≼) is a lattice",
   "≼ is an equivalence relation"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2025set2-q44",
  "year": "2025 Set 2",
  "qno": 44,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "PX = Q with P ∈ ℝ³ˣ³ has an LU decomposition P = LU, where L is unit lower triangular and U is upper triangular. Which statements are TRUE?",
  "exp": "det P = det L · det U = product of U's diagonal, so B and C follow. A is the standard forward and back substitution. Triangular matrices aren't symmetric in general.",
  "options": [
   "The system PX = Q can be solved by first solving LY = Q and then UX = Y.",
   "If P is invertible, then both L and U are invertible.",
   "If P is singular, then at least one of the diagonal elements of U is zero.",
   "If P is symmetric, then both L and U are symmetric."
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2025set2-q45",
  "year": "2025 Set 2",
  "qno": 45,
  "subject": "Programming & DS",
  "type": "MSQ",
  "marks": 2,
  "q": "A stack holds records with distinct positive keys. We want an O(1) MIN operation that returns a pointer to the smallest-key record without deleting it and without slowing the standard stack operations. Which approaches work?",
  "exp": "With A, each push stores min(new, below-min) in O(1), and a pop restores the old min for free. A single pointer (B) is lost when the min is popped. A sorted array or a heap makes push or pop cost more than O(1).",
  "options": [
   "Keep with every record in the stack, a pointer to the record with the smallest key below it.",
   "Keep a pointer to the record with the smallest key in the stack.",
   "Keep an auxiliary array in which the key values of the records in the stack are maintained in sorted order.",
   "Keep a Min-Heap in which the key values of the records in the stack are maintained."
  ],
  "answer": [
   0
  ]
 },
 {
  "id": "2025set2-q46",
  "year": "2025 Set 2",
  "qno": 46,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 2,
  "q": "R1(A, B, C, D, E) with {D → E, EA → B, EB → C}; R2(A, B, C, D) with {A → D, A → B, C → A}. Which statements are TRUE?",
  "exp": "- R1: the key is AD. D → E has a non-key left side and non-prime E, so R1 is not in 3NF.\n- R2: the key is C. A → D (and A → B) has a non-key left side and non-prime right side, so R2 is not in 3NF.",
  "options": [
   "R1 is in 3NF",
   "R2 is in 3NF",
   "R1 is NOT in 3NF",
   "R2 is NOT in 3NF"
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2025set2-q47",
  "year": "2025 Set 2",
  "qno": 47,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 2,
  "q": "A demand paging system with three frames gets the reference string 1 2 3 4 5 4 1 6 4 5 1 3 2. The frames after each reference are:\n\n| Ref | 1* | 2* | 3* | 4* | 5* | 4 | 1 | 6* | 4 | 5 | 1* | 3* | 2* |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| F1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 6 | 6 | 6 | 6 | 6 | 2 |\n| F2 | - | 2 | 2 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 1 | 1 | 1 |\n| F3 | - | - | 3 | 3 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 3 | 3 |\n\n(* marks references that cause a fault or replacement.) Which page replacement policies could be in use?",
  "exp": "When 4 arrives, LRU would evict 1 (the oldest use), but 2 was evicted. That is the page used farthest in the future. Each later eviction (3, then 1, …) also matches Optimal.",
  "options": [
   "Least Recently Used",
   "Least Frequently Used",
   "Most Frequently Used",
   "Optimal"
  ],
  "answer": [
   3
  ]
 },
 {
  "id": "2025set2-q48",
  "year": "2025 Set 2",
  "qno": 48,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 2,
  "q": "P = {P1, P2, P3, P4}, and R1–R4 are single-instance resources.\n- Assignment edges: R1 → P1, R2 → P2, R3 → P3, R4 → P4.\n- Request edges: P1 → R2, P2 → R3, P3 → R1, P2 → R4, P4 → R2.\n\nWhich statements are CORRECT?",
  "exp": "There are two cycles: P1 → P2 → P3 → P1 (via R2, R3, R1) and P2 → P4 → P2 (via R4, R2). P2 is in both, so aborting it breaks both. Aborting P1 and P4 also breaks both, while P1 or P3 alone leaves the P2–P4 cycle.",
  "options": [
   "Aborting P1 makes the system deadlock free.",
   "Aborting P3 makes the system deadlock free.",
   "Aborting P2 makes the system deadlock free.",
   "Aborting P1 and P4 makes the system deadlock free."
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2025set2-q49",
  "year": "2025 Set 2",
  "qno": 49,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 2,
  "q": "Registers hold IEEE 754 single-precision values: RX = 0xC1100000, RY = 0x40C00000, RZ = 0x41400000 (X, Y, Z). Which options are CORRECT?",
  "exp": "X = −1.125 × 2³ = −9, Y = 1.5 × 2² = 6 and Z = 1.5 × 2³ = 12. Then 4(−3) + 12 = 0, 12 − 12 = 0 and −36 + 36 = 0, but X + Y + Z = 9.",
  "options": [
   "4(X + Y) + Z = 0",
   "2Y − Z = 0",
   "4X + 3Z = 0",
   "X + Y + Z = 0"
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2025set2-q50",
  "year": "2025 Set 2",
  "qno": 50,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 2,
  "q": "Which Boolean equations are CORRECT?",
  "exp": "- B is the consensus theorem.\n- C: expanding gives $AB + \\bar AC + BC$, which is B.\n- D checks out on a truth table.\n- A fails: the left side includes $A\\bar BC$, but the right side gives 0 there.",
  "options": [
   "$\\bar ABC + A\\bar B\\bar C + \\bar A\\bar B\\bar C + A\\bar BC + ABC = BC + \\bar B\\bar C + \\bar A\\bar B$",
   "$AB + \\bar AC + BC = AB + \\bar AC$",
   "$(A + C)(\\bar A + B) = AB + \\bar AC$",
   "$\\overline{(A + \\bar B + \\bar D)(C + D)(\\bar A + C + D)(A + B + \\bar D)} = \\bar AD + \\bar C\\bar D$"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2025set2-q51",
  "year": "2025 Set 2",
  "qno": 51,
  "subject": "Compiler Design",
  "type": "MSQ",
  "marks": 2,
  "q": "$G_1$: $S \\to \\textbf{if } E \\textbf{ then } S \\mid \\textbf{if } E \\textbf{ then } S \\textbf{ else } S \\mid a$, $E \\to b$\n$G_2$: $S \\to \\textbf{if } E \\textbf{ then } S \\mid M$, $M \\to \\textbf{if } E \\textbf{ then } M \\textbf{ else } S \\mid c$, $E \\to b$\nWhich options are CORRECT?",
  "exp": "Both have two productions starting with \"if\", so neither is LL(1). Both still have the dangling-else ambiguity: in $G_2$, \"if b then if b then c else c\" has two parse trees.",
  "options": [
   "$G_1$ is not LL(1) and $G_2$ is LL(1).",
   "$G_1$ is LL(1) and $G_2$ is not LL(1).",
   "$G_1$ and $G_2$ are not LL(1).",
   "$G_1$ and $G_2$ are ambiguous."
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2025set2-q52",
  "year": "2025 Set 2",
  "qno": 52,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 2,
  "q": "Σ = {a, b, c}, and $\\#_\\alpha(x)$ counts occurrences of α in x. Which define regular languages?",
  "exp": "- A is $a^*b^*$, which is regular.\n- C needs only a 7 × 9 product DFA.\n- B: with no c's, m − n = 0, so it is $\\{a^nb^n\\}$, which is not regular.\n- D needs equal counts of a and b, which is not regular.",
  "options": [
   "$\\{a^mb^n \\mid m, n \\ge 0\\}$",
   "$\\{a,b\\}^* \\cap \\{a^mb^nc^{m-n} \\mid m \\ge n \\ge 0\\}$",
   "$\\{w \\in \\{a,b\\}^* \\mid \\#_a(w) \\equiv 2 \\pmod 7,\\ \\#_b(w) \\equiv 3 \\pmod 9\\}$",
   "$\\{w \\in \\{a,b\\}^* \\mid \\#_a(w) \\equiv 2 \\pmod 7,\\ \\#_a(w) = \\#_b(w)\\}$"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2025set2-q53",
  "year": "2025 Set 2",
  "qno": 53,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 2,
  "q": "Transactions T1 and T2 access data items X and Y. Which of these schedules are conflict serializable?",
  "exp": "In B every conflict goes T2 before T1, so there is no cycle. A and C have R1(X) before W2(X) (T1 → T2) and W2(X) before the second R1(X) (T2 → T1): a cycle. D has W1(Y) before W2(Y) (T1 → T2) and W2(X) before R1(X) (T2 → T1).",
  "options": [
   "R1(X), W2(X), W1(Y), W2(Y), R1(X), W1(X), COMMIT(T2), COMMIT(T1)",
   "W2(X), R1(X), W2(Y), W1(Y), R1(X), COMMIT(T2), W1(X), COMMIT(T1)",
   "R1(X), W1(Y), W2(X), W2(Y), R1(X), W1(X), COMMIT(T1), COMMIT(T2)",
   "W2(X), R1(X), W1(Y), W2(Y), R1(X), COMMIT(T2), W1(X), COMMIT(T1)"
  ],
  "answer": [
   1
  ]
 },
 {
  "id": "2025set2-q54",
  "year": "2025 Set 2",
  "qno": 54,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 2,
  "q": "Students(rollno, name, age, cgpa), Courses(courseno, cname, credits) and Enrolled(rollno, courseno, grade). Which SQL queries retrieve the names of students enrolled in course 1470?\n(A) `SELECT S.name FROM Students S WHERE EXISTS (SELECT * FROM Enrolled E WHERE E.courseno = 1470 AND E.rollno = S.rollno);`\n(B) `SELECT S.name FROM Students S WHERE SIZEOF (SELECT * FROM Enrolled E WHERE E.courseno = 1470 AND E.rollno = S.rollno) > 0;`\n(C) `SELECT S.name FROM Students S WHERE 0 < (SELECT COUNT(*) FROM Enrolled E WHERE E.courseno = 1470 AND E.rollno = S.rollno);`\n(D) `SELECT S.name FROM Students S NATURAL JOIN Enrolled E WHERE E.courseno = 1470;`",
  "exp": "EXISTS, COUNT(*) > 0 and a natural join on rollno all work. SIZEOF isn't an SQL function.",
  "options": [
   "Query (A)",
   "Query (B)",
   "Query (C)",
   "Query (D)"
  ],
  "answer": [
   0,
   2,
   3
  ]
 },
 {
  "id": "2025set2-q55",
  "year": "2025 Set 2",
  "qno": 55,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A system has L1 and L2 caches plus main memory. L1 access time is 1 ns with a 90% hit rate. L2 has an 80% hit rate and a 10 ns miss penalty for moving data from L2 to L1. The miss penalty from main memory to L2 is 100 ns. The average memory access time in ns is ______ (one decimal place).",
  "exp": "AMAT = 1 + 0.1 × (10 + 0.2 × 100) = 1 + 0.1 × 30 = **4.0 ns**.",
  "answer": [
   4.0,
   4.0
  ]
 },
 {
  "id": "2025set2-q56",
  "year": "2025 Set 2",
  "qno": 56,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A 5-stage pipeline has stage delays of 180, 250, 150, 170 and 250 ns, and each inter-stage latch adds 10 ns. With no stalls, the time to process 1000 instructions in microseconds is ______ (two decimal places).",
  "exp": "The cycle is 250 + 10 = 260 ns. Time = (5 + 999) × 260 ns = 261,040 ns = **261.04 µs**.",
  "answer": [
   260.2,
   261.2
  ]
 },
 {
  "id": "2025set2-q57",
  "year": "2025 Set 2",
  "qno": 57,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "A B+ tree node holds at most four keys. A root-to-leaf path is A = (49, 77, 83, -), B = (7, 19, 33, 44), C = (20*, 22*, 25*, 26*), where * marks data entries in a leaf. A pointer between keys k1 and k2 leads to keys in [k1, k2), and a new leaf's smallest key is copied up into its parent.\nA record with key 23 is inserted. The smallest key value in the parent of the leaf that contains 25* is ______.",
  "exp": "- Leaf C overflows (20, 22, 23, 25, 26) and splits into (20, 22) and (23, 25, 26). 23 is copied up.\n- B becomes 7, 19, 23, 33, 44 and splits too: 23 moves up to A, leaving (7, 19) and (33, 44).\n- The leaf (23, 25, 26) is the first child of (33, 44), so the answer is **33**.",
  "answer": [
   33,
   33
  ]
 },
 {
  "id": "2025set2-q58",
  "year": "2025 Set 2",
  "qno": 58,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A system has a $2^{32}$-byte logical address space and two-level paging with 4096-byte pages. A logical address is split into a b-bit outer-table index, an inner-table offset and a page offset. Each inner page table entry is 8 bytes, and all pages are the same size. The value of b is ______.",
  "exp": "The page offset is 12 bits. One inner-table page holds 4096 / 8 = 512 entries, which is 9 bits. b = 32 − 12 − 9 = **11**.",
  "answer": [
   11,
   11
  ]
 },
 {
  "id": "2025set2-q60",
  "year": "2025 Set 2",
  "qno": 60,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Σ = {1, 2, 3, 4}, and prod(x) is the product of the symbols of x modulo 7 (prod(ε) = 1). For L = {x | prod(x) = 2}, the number of states in a minimum DFA for L is ______.",
  "exp": "Track the product mod 7. It can never be 0 (no symbol is a multiple of 7), and 3 generates every non-zero residue, so all 6 states 1–6 are reachable. Multiplying by a non-zero residue is a bijection, so no two states are equivalent: **6**.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2025set2-q61",
  "year": "2025 Set 2",
  "qno": 61,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "An application executes 6.4 × 10⁸ instructions in 6.3 seconds:\n\n| Type | CPI | Count |\n|---|---|---|\n| Branch | 2 | 2.25 × 10⁸ |\n| Load | 5 | 1.20 × 10⁸ |\n| Store | 4 | 1.65 × 10⁸ |\n| Arithmetic | 3 | 1.30 × 10⁸ |\n\nThe clock cycle duration in nanoseconds is ______ (one decimal place).",
  "exp": "Cycles = (4.5 + 6.0 + 6.6 + 3.9) × 10⁸ = 2.1 × 10⁹. Cycle time = 6.3 s / 2.1 × 10⁹ = **3.0 ns**.",
  "answer": [
   3.0,
   3.0
  ]
 },
 {
  "id": "2025set2-q62",
  "year": "2025 Set 2",
  "qno": 62,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "```c\n#include <stdio.h>\nint main(){\n    int a;\n    int arr[5] = {30,50,10};\n    int *ptr;\n    ptr = &arr[0] + 1;\n    a = *ptr;\n    (*ptr)++;\n    ptr++;\n    printf(\"%d\", a + (*ptr) + arr[1]);\n    return 0;\n}\n```\nThe output is ______.",
  "exp": "ptr starts at arr[1], so a = 50. Then arr[1] becomes 51 and ptr moves to arr[2] = 10. Total 50 + 10 + 51 = **111**.",
  "answer": [
   111,
   111
  ]
 },
 {
  "id": "2025set2-q63",
  "year": "2025 Set 2",
  "qno": 63,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "```c\n#include <stdio.h>\nint g(int n) {\n    return (n+10);\n}\nint f(int n) {\n    return g(n*2);\n}\nint main() {\n    int sum, n;\n    sum=0;\n    for (n=1; n<3; n++)\n        sum += g(f(n));\n    printf (\"%d\", sum);\n    return 0;\n}\n```\nThe output is ______.",
  "exp": "n = 1: f = 12, g = 22. n = 2: f = 14, g = 24. Sum = **46**.",
  "answer": [
   46,
   46
  ]
 },
 {
  "id": "2025set2-q64",
  "year": "2025 Set 2",
  "qno": 64,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "A quadratic $(x - \\alpha)(x - \\beta)$ over the complex numbers is *square invariant* if $(x - \\alpha)(x - \\beta) = (x - \\alpha^2)(x - \\beta^2)$. One square-invariant quadratic is chosen at random. The probability that its roots are equal is ______ (one decimal place).",
  "exp": "The root set must equal its set of squares.\n- Each root fixed ($\\alpha^2 = \\alpha$): roots from {0, 1}, giving (0,0), (1,1) and (0,1).\n- Roots swapped ($\\alpha^2 = \\beta$, $\\beta^2 = \\alpha$): $\\alpha^3 = 1$ with $\\alpha \\ne 1$, giving $(\\omega, \\omega^2)$.\n\nThat is 4 polynomials, 2 of them with equal roots: **0.5**.",
  "answer": [
   0.5,
   0.5
  ]
 },
 {
  "id": "2025set2-q65",
  "year": "2025 Set 2",
  "qno": 65,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The interval (0, 1) is split at a uniformly random point into two subintervals. The expected length of the subinterval containing 0.4 is ______ (two decimal places).",
  "exp": "If the cut U < 0.4, the piece is (U, 1) with length 1 − U; otherwise it is (0, U). $E = \\int_0^{0.4}(1-u)\\,du + \\int_{0.4}^1 u\\,du = 0.32 + 0.42 = 0.74$.",
  "answer": [
   0.7,
   0.8
  ]
 },
 {
  "id": "2025set1-q1",
  "year": "2025 Set 1",
  "qno": 1,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Ravi had ______ younger brother who taught at ______ university. He was widely regarded as ______ honorable man. Select the correct sequence of articles.",
  "exp": "*University* starts with a \"yoo\" sound, so it takes *a*. *Honorable* has a silent h, so it takes *an*: a; a; an.",
  "options": [
   "a; a; an",
   "the; an; a",
   "a; an; a",
   "an; an; a"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q2",
  "year": "2025 Set 1",
  "qno": 2,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The CEO's decision to downsize the workforce was considered *myopic* because it sacrificed long-term stability to accommodate short-term gains. Which word can replace \"myopic\" without changing the meaning?",
  "exp": "*Myopic* literally means short-sighted, and here it means lacking foresight.",
  "options": [
   "visionary",
   "shortsighted",
   "progressive",
   "innovative"
  ],
  "answer": 1
 },
 {
  "id": "2025set1-q3",
  "year": "2025 Set 1",
  "qno": 3,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A class average was calculated as 30.8. One student's marks were entered as 24 instead of 42. After correcting, the average becomes 31.4. How many students does the class have?",
  "exp": "The total rose by 18 and the average by 0.6, so n = 18 / 0.6 = **30**.",
  "options": [
   "25",
   "28",
   "30",
   "32"
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q4",
  "year": "2025 Set 1",
  "qno": 4,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Relationships: P is the brother of Q. S is the daughter of Q. T is the sister of S. R is the mother of Q.\nStatements: (1) R is the grandmother of S. (2) P is the uncle of S and T. (3) R has only one son. (4) Q has only one daughter.\nWhich option is correct?",
  "exp": "R is Q's mother, so she is S's grandmother. P is Q's brother, so he is the uncle of Q's daughters S and T. Q's gender is unknown, so (3) can't be confirmed, and (4) is false because S and T are both daughters.",
  "options": [
   "Both (1) and (2) are true.",
   "Both (1) and (3) are true.",
   "Only (3) is true.",
   "Only (4) is true."
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q6",
  "year": "2025 Set 1",
  "qno": 6,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "\"I put the brown paper in my pocket along with the chalks, and possibly other things. I suppose every one must have reflected how primeval and how poetical are the things that one carries in one's pocket: the pocket-knife, for instance the type of all human tools, the infant of the sword. Once I planned to write a book of poems entirely about the things in my pocket. But I found it would be too long: and the age of the great epics is past.\" (G.K. Chesterton, \"A Piece of Chalk\")\n\nBased only on this passage, which statement is true?",
  "exp": "The passage calls the pocket-knife \"the infant of the sword\" directly. *Reflected* means thought about, not a mirror.",
  "options": [
   "The author of the passage carries a mirror in his pocket to reflect upon things.",
   "The author of the passage had decided to write a poem on epics.",
   "The pocket-knife is described as the infant of the sword.",
   "Epics are described as too inconvenient to write."
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q7",
  "year": "2025 Set 1",
  "qno": 7,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Triangle PQR has lines QR and ST parallel, with S on PQ and T on PR. The distance between ST and QR is half the distance from P to QR. What is the ratio of the area of triangle PST to the area of trapezium SQRT?",
  "exp": "ST is halfway between P and QR, so triangle PST is similar to PQR with ratio 1/2 and area 1/4. The trapezium is the remaining 3/4, so the ratio is $\\frac{1/4}{3/4} = \\frac13$.",
  "options": [
   "$\\frac13$",
   "$\\frac14$",
   "$\\frac25$",
   "$\\frac12$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q8",
  "year": "2025 Set 1",
  "qno": 8,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A fair six-faced die is rolled thrice. What is the probability of rolling '6' exactly once?",
  "exp": "$3 \\times \\frac16 \\times \\left(\\frac56\\right)^2 = \\frac{75}{216}$.",
  "options": [
   "$\\frac{75}{216}$",
   "$\\frac16$",
   "$\\frac{1}{18}$",
   "$\\frac{25}{216}$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q10",
  "year": "2025 Set 1",
  "qno": 10,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A shop has 4 distinct flavors of ice-cream. One can buy any number of scoops of any flavor, and order doesn't matter. In how many ways can one buy 3 scoops?",
  "exp": "This is choosing 3 with repetition from 4 kinds: $\\binom{4+3-1}{3} = \\binom63 = 20$.",
  "options": [
   "4",
   "20",
   "24",
   "48"
  ],
  "answer": 1
 },
 {
  "id": "2025set1-q11",
  "year": "2025 Set 1",
  "qno": 11,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "A program runs on a non-pipelined processor when an external device raises an interrupt. Steps: (i) the processor saves the program counter, (ii) the PC is loaded with the ISR start address, (iii) the processor finishes the present instruction. Which is the CORRECT sequence?",
  "exp": "Finish the current instruction, save the PC, then jump to the ISR.",
  "options": [
   "(iii), (i), (ii)",
   "(i), (iii), (ii)",
   "(i), (ii), (iii)",
   "(iii), (ii), (i)"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q12",
  "year": "2025 Set 1",
  "qno": 12,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which ONE of the following statements is FALSE regarding the symbol table?",
  "exp": "Semantic analysis and code generation still need types, scopes and addresses from the symbol table.",
  "options": [
   "Symbol table is responsible for keeping track of the scope of variables.",
   "Symbol table can be implemented using a binary search tree.",
   "Symbol table is not required after the parsing phase.",
   "Symbol table is created during the lexical analysis phase."
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q13",
  "year": "2025 Set 1",
  "qno": 13,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which ONE of the following compiler optimization techniques uses live variable analysis?",
  "exp": "Register allocation needs to know which variables are live at the same time, so they can't share a register.",
  "options": [
   "Run-time function call management",
   "Register assignment to variables",
   "Strength reduction",
   "Constant folding"
  ],
  "answer": 1
 },
 {
  "id": "2025set1-q14",
  "year": "2025 Set 1",
  "qno": 14,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "A demand paging system has 32-bit logical addresses, 20-bit physical addresses and a page size of 2048 bytes (byte addressable). What is the maximum number of entries in the page table?",
  "exp": "One entry per virtual page: $2^{32}/2^{11} = 2^{21}$.",
  "options": [
   "$2^{21}$",
   "$2^{20}$",
   "$2^{22}$",
   "$2^{24}$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q15",
  "year": "2025 Set 1",
  "qno": 15,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Schedule: $R_1(X)\\ W_1(Y)\\ R_2(X)\\ R_2(Y)\\ R_3(Y)\\ ABORT(T_1)$. T1 aborts at the end. Which other transaction(s) must be rolled back?",
  "exp": "T2 and T3 both read Y after T1 wrote it, so both read uncommitted (dirty) data. A cascading rollback undoes both.",
  "options": [
   "Only $T_2$",
   "Only $T_3$",
   "Both $T_2$ and $T_3$",
   "Neither $T_2$ nor $T_3$"
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q16",
  "year": "2025 Set 1",
  "qno": 16,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the OSI layers with functionalities: (a) Network layer, (b) Transport layer, (c) Datalink layer; (I) Packet routing, (II) Framing and error handling, (III) Host to host communication.",
  "exp": "The network layer routes packets, the transport layer gives end-to-end host communication, and the data link layer does framing and error handling.",
  "options": [
   "(a)-(I), (b)-(II), (c)-(III)",
   "(a)-(I), (b)-(III), (c)-(II)",
   "(a)-(II), (b)-(I), (c)-(III)",
   "(a)-(III), (b)-(II), (c)-(I)"
  ],
  "answer": 1
 },
 {
  "id": "2025set1-q17",
  "year": "2025 Set 1",
  "qno": 17,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "g is a function from A to B, f is a function from B to C, and f(g(·)) maps A to C. If f and f(g(·)) are onto, which statement is TRUE about g?",
  "exp": "Example: B = {1, 2}, C = {c} and f maps both to c. A g that sends everything to 1 is neither one-to-one nor onto, yet f∘g is onto.",
  "options": [
   "g must be an onto (surjective) function.",
   "g must be a one-to-one (injective) function.",
   "g must be a bijective function.",
   "g is not required to be a one-to-one or onto function."
  ],
  "answer": 3
 },
 {
  "id": "2025set1-q18",
  "year": "2025 Set 1",
  "qno": 18,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Let G be an undirected graph with positive edge weights and T a minimum spanning tree of G. For vertices u and v, let $d_1(u, v)$ and $d_2(u, v)$ be the shortest distances in G and in T. Which is CORRECT for all G, T, u and v?",
  "exp": "T is a subgraph of G, so any path in T is also a path in G. An MST needn't preserve shortest paths, so they can be equal or G can be shorter.",
  "options": [
   "$d_1(u,v) = d_2(u,v)$",
   "$d_1(u,v) \\le d_2(u,v)$",
   "$d_1(u,v) \\ge d_2(u,v)$",
   "$d_1(u,v) \\ne d_2(u,v)$"
  ],
  "answer": 1
 },
 {
  "id": "2025set1-q19",
  "year": "2025 Set 1",
  "qno": 19,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Grammar G: $S \\to aaB \\mid Abb$, $A \\to a \\mid aA$, $B \\to b \\mid bB$. Which language is generated by G?",
  "exp": "$aaB$ gives $aab^n$ ($n \\ge 1$), and $Abb$ gives $a^nbb$ ($n \\ge 1$).",
  "options": [
   "$\\{a^2b^n \\mid n \\ge 1\\} \\cup \\{a^nb^2 \\mid n \\ge 1\\}$",
   "$\\{a^nb^{2n} \\mid n \\ge 1\\} \\cup \\{a^{2n}b^n \\mid n \\ge 1\\}$",
   "$\\{a^nb^n \\mid n \\ge 1\\}$",
   "$\\{a^{2n}b^{2n} \\mid n \\ge 1\\}$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q20",
  "year": "2025 Set 1",
  "qno": 20,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider $T(n) = 2T(n-1) + n2^n$ for $n > 0$, and $T(0) = 1$. Which option is CORRECT?",
  "exp": "Let $S(n) = T(n)/2^n$. Then $S(n) = S(n-1) + n$, so $S(n) = \\Theta(n^2)$ and $T(n) = \\Theta(n^22^n)$.",
  "options": [
   "$T(n) = \\Theta(n^22^n)$",
   "$T(n) = \\Theta(n2^n)$",
   "$T(n) = \\Theta((\\log n)^22^n)$",
   "$T(n) = \\Theta(4^n)$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q22",
  "year": "2025 Set 1",
  "qno": 22,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "In TCP's 3-way handshake, let P1, P2 and P3 be the three packets exchanged, in order. Which statements about the TCP header flags are TRUE?",
  "exp": "P1 is SYN, P2 is SYN + ACK, and P3 is ACK only (SYN = 0).",
  "options": [
   "P3: SYN = 1, ACK = 1",
   "P2: SYN = 1, ACK = 1",
   "P2: SYN = 0, ACK = 1",
   "P1: SYN = 1"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2025set1-q23",
  "year": "2025 Set 1",
  "qno": 23,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 1,
  "q": "Consider the system $x + ky = 1$, $kx + y = -1$ (k a real constant). Which options are CORRECT?",
  "exp": "The determinant is $1 - k^2$, so every $k \\ne \\pm1$ gives a unique solution.\n- $k = 1$: $x + y = 1$ and $x + y = -1$, so there is no solution.\n- $k = -1$: $x - y = 1$ appears twice, so there are infinitely many solutions.",
  "options": [
   "There is exactly one value of k for which the system has no solution.",
   "There exist an infinite number of values of k for which the system has no solution.",
   "There exists exactly one value of k for which the system has exactly one solution.",
   "There exists exactly one value of k for which the system has an infinite number of solutions."
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2025set1-q24",
  "year": "2025 Set 1",
  "qno": 24,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 1,
  "q": "Let X be the 3-variable Boolean function that outputs 1 when at least two inputs are 1 (majority). Which statements are CORRECT (a, b, c, d, e Boolean)?",
  "exp": "Checking all inputs: B holds (if a = b, both sides are a; otherwise both are c). D holds since X(a, c, c) = c. A fails at a = b = 1 with c = d = e = 0, and C fails similarly.",
  "options": [
   "X(a, b, X(c, d, e)) = X(X(a, b, c), d, e)",
   "X(a, b, X(a, b, c)) = X(a, b, c)",
   "X(a, b, X(a, c, d)) = (X(a, b, a) AND X(c, d, c))",
   "X(a, b, c) = X(a, X(a, b, c), X(a, c, c))"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2025set1-q25",
  "year": "2025 Set 1",
  "qno": 25,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 1,
  "q": "The number −6 is 1010 in 4-bit 2's complement. Which are CORRECT 2's complement representations of −6?",
  "exp": "Sign extension copies the sign bit (1) into all the new high bits.",
  "options": [
   "1000 1010 in 8-bits",
   "1111 1010 in 8-bits",
   "1000 0000 0000 1010 in 16-bits",
   "1111 1111 1111 1010 in 16-bits"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2025set1-q26",
  "year": "2025 Set 1",
  "qno": 26,
  "subject": "Programming & DS",
  "type": "MSQ",
  "marks": 1,
  "q": "Which statements are TRUE for any binary search tree with n distinct integers?",
  "exp": "Even a chain has at most n − 1 edges, and inorder is always sorted. A skewed BST makes search O(n), and BST order isn't heap order.",
  "options": [
   "The maximum length of a path from the root node to any other node is (n − 1).",
   "An inorder traversal will always produce a sorted sequence of elements.",
   "Finding an element takes $O(\\log_2 n)$ time in the worst case.",
   "Every BST is also a Min-Heap."
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2025set1-q28",
  "year": "2025 Set 1",
  "qno": 28,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 1,
  "q": "A regular language L is accepted by an NFA with n states. Which statements are FALSE?",
  "exp": "The subset construction always gives a DFA with at most $2^n$ states, so D is false. Smaller machines may well exist.",
  "options": [
   "L may have an accepting NFA with < n states.",
   "L may have an accepting DFA with < n states.",
   "There exists a DFA with $\\le 2^n$ states that accepts L.",
   "Every DFA that accepts L has $> 2^n$ states."
  ],
  "answer": [
   3
  ]
 },
 {
  "id": "2025set1-q29",
  "year": "2025 Set 1",
  "qno": 29,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "In a multiprogramming environment, this C program runs. A process goes into the I/O queue whenever it performs an I/O operation, and there is always a context switch when it requests I/O and when it returns from I/O. The number of times the process enters the ready queue during its lifetime (not counting the initial entry) is ______.\n```c\nint main()\n{\n    int x=0,i=0;\n    scanf(\"%d\",&x);\n    for(i=0; i<20; i++)\n    {\n        x = x+20;\n        printf(\"%d\\n\",x);\n    }\n    return 0;\n}\n```",
  "exp": "There is 1 scanf plus 20 printf calls, so 21 I/O operations. After each one the process returns to the ready queue: **21**.",
  "answer": [
   21,
   21
  ]
 },
 {
  "id": "2025set1-q30",
  "year": "2025 Set 1",
  "qno": 30,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Consider strings over {a, b, c}. The number of strings of length 5 that contain at least one occurrence of two equal consecutive symbols (\"aa\", \"bb\" or \"cc\") is ______.",
  "exp": "There are $3^5 = 243$ strings in total. Those with no equal neighbours number $3 \\times 2^4 = 48$. So $243 - 48 = 195$.",
  "answer": [
   195,
   195
  ]
 },
 {
  "id": "2025set1-q31",
  "year": "2025 Set 1",
  "qno": 31,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let $f(x) = ax + b$ for $x < 1$ and $f(x) = x^3 + x^2 + 1$ for $x \\ge 1$. If f is differentiable everywhere, the value of b must be ______ (one decimal place).",
  "exp": "Matching slopes at 1: $a = 3 + 2 = 5$. Continuity: $a + b = 3$, so $b = -2$.",
  "answer": [
   -2.1,
   -1.9
  ]
 },
 {
  "id": "2025set1-q32",
  "year": "2025 Set 1",
  "qno": 32,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "A box contains 4 regular coins and 1 fake coin. A regular coin gives heads with probability 0.5; the fake coin always gives heads. You pick a coin at random, toss it twice and get two heads. The probability that the coin is the fake one is ______ (two decimal places).",
  "exp": "$P = \\frac{0.2 \\times 1}{0.2 \\times 1 + 0.8 \\times 0.25} = \\frac{0.2}{0.4} = 0.5$.",
  "answer": [
   0.49,
   0.51
  ]
 },
 {
  "id": "2025set1-q33",
  "year": "2025 Set 1",
  "qno": 33,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 1,
  "q": "The pseudocode of fun() is:\n```\nfun(int A[0,...,n-1]){\n  for i=0 to n-2\n    for j=0 to n-i-2\n      if (A[j]>A[j+1])\n        then swap A[j] and A[j+1]\n}\n```\nA[0..29] stores 30 distinct integers in descending order. The number of swaps performed by fun(A) is ______.",
  "exp": "This is bubble sort. A reversed array has every pair inverted: $\\binom{30}{2} = 435$ swaps.",
  "answer": [
   435,
   435
  ]
 },
 {
  "id": "2025set1-q34",
  "year": "2025 Set 1",
  "qno": 34,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "```c\n#include <stdio.h>\nvoid foo(int *p, int x){\n    *p=x;\n}\nint main(){\n    int *z;\n    int a = 20, b = 25;\n    z = &a;\n    foo(z,b);\n    printf(\"%d\",a);\n    return 0;\n}\n```\nThe output of the given C program is ______.",
  "exp": "z points to a, and foo writes b's value (25) through that pointer.",
  "answer": [
   25,
   25
  ]
 },
 {
  "id": "2025set1-q35",
  "year": "2025 Set 1",
  "qno": 35,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "The height of a rooted tree is the maximum number of edges on a path from the root to a leaf. A Min-Heap T stores 32 keys. The height of T is ______.",
  "exp": "A heap is a complete binary tree: levels 0–4 hold 31 keys, and the 32nd starts level 5. Height = $\\lfloor \\log_2 32 \\rfloor = 5$.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2025set1-q36",
  "year": "2025 Set 1",
  "qno": 36,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "A memory system has 1M bytes of main memory, a 16K-byte direct-mapped cache, 20-bit addresses and 16-byte blocks (byte addressable). How many bits are required to store all the tag values?",
  "exp": "There are $2^{14}/2^4 = 2^{10}$ lines, and tag = 20 − 14 = 6 bits. Total $6 \\times 2^{10}$ bits.",
  "options": [
   "$6 \\times 2^{10}$",
   "$8 \\times 2^{10}$",
   "$2^{12}$",
   "$2^{14}$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q37",
  "year": "2025 Set 1",
  "qno": 37,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "A processor has 64 general-purpose registers and 50 distinct instruction types, with 32-bit instructions. What is the maximum number of bits that can be used for the immediate operand in an instruction like ADD R1, #25 (R1 = R1 + 25)?",
  "exp": "Opcode needs 6 bits (50 types) and the register needs 6 bits: 32 − 12 = **20**.",
  "options": [
   "16",
   "20",
   "22",
   "24"
  ],
  "answer": 1
 },
 {
  "id": "2025set1-q38",
  "year": "2025 Set 1",
  "qno": 38,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Two processors M1 and M2 run four processes P1, P2, P3, P4 with CPU bursts 20, 16, 25 and 10 ms, all arriving together. Non-preemptive priority scheduling:\n- M1's priority order: P1 > P3 > P2 > P4\n- M2's priority order: P2 > P3 > P4 > P1\nA process goes to a free processor if no higher-priority (for that processor) process is waiting. What is the average waiting time (ms)?",
  "exp": "At t = 0, M1 takes P1 and M2 takes P2. M2 frees at 16 and takes P3 (16–41). M1 frees at 20 and takes P4 (20–30). Waits are 0, 0, 16 and 20, so the average is **9**.",
  "options": [
   "9.00",
   "8.75",
   "6.50",
   "7.50"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q39",
  "year": "2025 Set 1",
  "qno": 39,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Relations teams(tid, tname) and players(pid, pname, tid). Which tuple relational calculus query returns the names of players who play for the team named 'MI'?",
  "exp": "p must range over players and t over teams, with the join condition p.tid = t.tid. C forgets the join, and B and D mix up the relations.",
  "options": [
   "$\\{p.pname \\mid p \\in players \\wedge \\exists t(t \\in teams \\wedge p.tid = t.tid \\wedge t.tname = 'MI')\\}$",
   "$\\{p.pname \\mid p \\in teams \\wedge \\exists t(t \\in players \\wedge p.tid = t.tid \\wedge t.tname = 'MI')\\}$",
   "$\\{p.pname \\mid p \\in players \\wedge \\exists t(t \\in teams \\wedge t.tname = 'MI')\\}$",
   "$\\{p.pname \\mid p \\in teams \\wedge \\exists t(t \\in players \\wedge t.tname = 'MI')\\}$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q41",
  "year": "2025 Set 1",
  "qno": 41,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $A = \\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$. What are the eigenvalues of $A^{13}$?",
  "exp": "The eigenvalues of A are $\\pm\\sqrt2$, so $A^{13}$ has $(\\pm\\sqrt2)^{13} = \\pm 2^6\\sqrt2 = \\pm64\\sqrt2$.",
  "options": [
   "1, −1",
   "$2\\sqrt2, -2\\sqrt2$",
   "$4\\sqrt2, -4\\sqrt2$",
   "$64\\sqrt2, -64\\sqrt2$"
  ],
  "answer": 3
 },
 {
  "id": "2025set1-q42",
  "year": "2025 Set 1",
  "qno": 42,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "$F(b_3, b_2, b_1, b_0) = \\sum(0, 2, 4, 8, 10, 11, 12)$, with $b_3$ the most significant bit and no don't cares. Which is the CORRECT minimized expression for F?",
  "exp": "- $\\bar b_1\\bar b_0$ covers 0, 4, 8, 12.\n- $\\bar b_2\\bar b_0$ covers 0, 2, 8, 10.\n- Minterm 11 (1011) needs $b_3\\bar b_2b_1$.\n\nOption A matches F exactly.",
  "options": [
   "$\\bar b_1\\bar b_0 + \\bar b_2\\bar b_0 + b_1\\bar b_2b_3$",
   "$\\bar b_1\\bar b_0 + \\bar b_2\\bar b_0$",
   "$\\bar b_2\\bar b_0 + b_1b_2b_3$",
   "$\\bar b_0\\bar b_2 + \\bar b_3$"
  ],
  "answer": 0
 },
 {
  "id": "2025set1-q43",
  "year": "2025 Set 1",
  "qno": 43,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "G is an undirected, unweighted graph with 100 vertices whose largest shortest-path distance (diameter) is 30. Let T be any BFS tree of G. Which option is CORRECT for every such G?",
  "exp": "Two vertices at distance 30 must both be within height h of the BFS root, so 30 ≤ 2h and h ≥ 15. The exact height depends on which vertex is the root.",
  "options": [
   "The height of T is exactly 15.",
   "The height of T is exactly 30.",
   "The height of T is at least 15.",
   "The height of T is at least 30."
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q44",
  "year": "2025 Set 1",
  "qno": 44,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Over {a, b}: $L_1 = \\{\\alpha\\beta\\alpha \\mid \\alpha \\in \\{a,b\\}^+, \\beta \\in \\{a,b\\}^+\\}$ and $L_2 = \\{\\alpha\\beta\\alpha \\mid \\alpha \\in \\{a\\}^+, \\beta \\in \\{a,b\\}^+\\}$. Which statement is CORRECT?",
  "exp": "$L_2 = a^+(a+b)^+a^+$, which is regular (any a-block at both ends will do).\n$L_1$ is not regular. Intersect it with the regular set $ab^+ab^+$: a word $ab^iab^j$ is in $L_1$ only when the border is $\\alpha = ab^j$, which needs $i > j$. $\\{ab^iab^j \\mid i > j\\}$ is not regular, so $L_1$ can't be either.",
  "options": [
   "Both $L_1$ and $L_2$ are regular languages.",
   "$L_1$ is a regular language but $L_2$ is not a regular language.",
   "$L_1$ is not a regular language but $L_2$ is a regular language.",
   "Neither $L_1$ nor $L_2$ is a regular language."
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q45",
  "year": "2025 Set 1",
  "qno": 45,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Over {a, b, c}: $L_1 = \\{a^mb^mc^{m+n} \\mid m, n \\ge 1\\}$ and $L_2 = \\{a^mb^nc^{m+n} \\mid m, n \\ge 1\\}$. Which statement is CORRECT?",
  "exp": "$L_2$: push for every a and b, then pop one per c. $L_1$ needs a = b *and* c ≥ that count, i.e. two comparisons, which a single stack can't do.",
  "options": [
   "Both $L_1$ and $L_2$ are context-free languages.",
   "$L_1$ is a context-free language but $L_2$ is not.",
   "$L_1$ is not a context-free language but $L_2$ is.",
   "Neither $L_1$ nor $L_2$ are context-free languages."
  ],
  "answer": 2
 },
 {
  "id": "2025set1-q46",
  "year": "2025 Set 1",
  "qno": 46,
  "subject": "Compiler Design",
  "type": "MSQ",
  "marks": 2,
  "q": "Which statements are TRUE while computing First and Follow during top-down parsing?",
  "exp": "ε goes into FIRST sets, never FOLLOW sets. The end marker ＄ goes into FOLLOW(start symbol).",
  "options": [
   "For a production $A \\to \\epsilon$, ε will be added to First(A).",
   "If there is any input right end marker, it will be added to First(S), where S is the start symbol.",
   "For a production $A \\to \\epsilon$, ε will be added to Follow(A).",
   "If there is any input right end marker, it will be added to Follow(S), where S is the start symbol."
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2025set1-q47",
  "year": "2025 Set 1",
  "qno": 47,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 2,
  "q": "Schema team(name, city, owner) with FDs {name → city, name → owner} is decomposed into t1(name, city) and t2(name, owner). Which statements are TRUE?",
  "exp": "name is a key of team, so team is already in BCNF (and 3NF). Both parts are in BCNF, and they share name, which is a key of each, so the join is lossless.",
  "options": [
   "The relation team is NOT in BCNF.",
   "The relations t1 and t2 are in BCNF.",
   "The decomposition constitutes a lossless join.",
   "The relation team is NOT in 3NF."
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2025set1-q48",
  "year": "2025 Set 1",
  "qno": 48,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Which predicate logic formulae correctly represent \"Everyone has exactly one mother\"? (mother(y, x): y is the mother of x; noteq(x, y): x and y are not equal)",
  "exp": "B and D both say each x has some mother y and no one other than y is x's mother. A only says some z isn't a mother, and C is trivially true.",
  "options": [
   "$\\forall x\\exists y\\exists z(mother(y,x) \\wedge \\lnot mother(z,x))$",
   "$\\forall x\\exists y[mother(y,x) \\wedge \\forall z(noteq(z,y) \\to \\lnot mother(z,x))]$",
   "$\\forall x\\forall y[mother(y,x) \\to \\exists z(mother(z,x) \\wedge \\lnot noteq(z,y))]$",
   "$\\forall x\\exists y[mother(y,x) \\wedge \\lnot\\exists z(noteq(z,y) \\wedge mother(z,x))]$"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2025set1-q49",
  "year": "2025 Set 1",
  "qno": 49,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "A = {0, 1, 2, 3, …} and F is the set of functions from A to A. For f1, f2 ∈ F, define (f1 ⊙ f2)(n) = f1(n) + f2(n). Which is CORRECT about (F, ⊙)?",
  "exp": "Pointwise addition is closed, associative and commutative, and the zero function is the identity. Values are non-negative, so there are no inverses: it is a commutative monoid, not a group.",
  "options": [
   "(F, ⊙) is an Abelian group.",
   "(F, ⊙) is an Abelian monoid.",
   "(F, ⊙) is a non-Abelian group.",
   "(F, ⊙) is a non-Abelian monoid."
  ],
  "answer": [
   1
  ]
 },
 {
  "id": "2025set1-q51",
  "year": "2025 Set 1",
  "qno": 51,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A 512 MB disk is divided into 64 KB blocks. A file is stored with linked allocation, where each block reserves 4 bytes for the next-block pointer (the last holds a 4-byte NULL). A 1 MB file is stored. With 1K = $2^{10}$ and 1M = $2^{20}$, the space in bytes wasted due to internal fragmentation is ______.",
  "exp": "Each block holds 65536 − 4 = 65532 data bytes. 1 MB = 1,048,576 bytes needs ⌈1048576 / 65532⌉ = 17 blocks.\nWasted space = 17 × 65532 − 1048576 = **65468** bytes.",
  "answer": [
   65468,
   65468
  ]
 },
 {
  "id": "2025set1-q52",
  "year": "2025 Set 1",
  "qno": 52,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "The 3-address code below is split into basic blocks. The number of basic blocks is ______.\n```\n1001: i = 1\n1002: j = 1\n1003: t1 = 10*i\n1004: t2 = t1+j\n1005: t3 = 8*t2\n1006: t4 = t3-88\n1007: a[t4] = 0.0\n1008: j = j+1\n1009: if j <= 10 goto 1003\n1010: i = i+1\n1011: if i <= 10 goto 1002\n1012: i = 1\n1013: t5 = i-1\n1014: t6 = 88*t5\n1015: a[t6] = 1.0\n1016: i = i+1\n1017: if i <= 10 goto 1013\n```",
  "exp": "Leaders are 1001 (first), the jump targets 1002, 1003 and 1013, and the instructions after jumps, 1010 and 1012. That gives **6** blocks.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2025set1-q54",
  "year": "2025 Set 1",
  "qno": 54,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A modified optimal page replacement policy predicts only the next 4 page references (including the current one) when choosing a victim. The reference string is 1, 3, 2, 4, 2, 3, 1, 2, 4, 3, 1, 4, with three initially empty frames. The number of page faults is ______.",
  "exp": "- 1, 3, 2 fault (frames fill): 3 faults.\n- 4 faults. The window is 4, 2, 3, 1, and 1 is needed latest, so evict 1. Frames: 4, 3, 2.\n- 2 and 3 hit.\n- 1 faults. The window is 1, 2, 4, 3, and 3 is farthest, so evict 3. Frames: 4, 1, 2.\n- 2 and 4 hit.\n- 3 faults. The window is 3, 1, 4, and 2 isn't in it, so evict 2.\n- 1 and 4 hit.\n\nTotal: **6** faults.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2025set1-q56",
  "year": "2025 Set 1",
  "qno": 56,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "A 5-bit message is sent over a noisy channel where each bit flips independently with probability 0.01. The probability that the message is delivered error-free is ______ (three decimal places).",
  "exp": "$0.99^5 \\approx 0.951$.",
  "answer": [
   0.949,
   0.952
  ]
 },
 {
  "id": "2025set1-q58",
  "year": "2025 Set 1",
  "qno": 58,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "A probability density is $P(x) = Cx^2$ for $1 \\le x \\le 4$ and 0 otherwise. The probability $P(2 \\le x \\le 3)$ is ______ (three decimal places).",
  "exp": "$C \\cdot \\frac{4^3 - 1}{3} = 1$, so $C = \\frac{1}{21}$. Then $P = \\frac{1}{21} \\cdot \\frac{27 - 8}{3} = \\frac{19}{63} \\approx 0.302$.",
  "answer": [
   0.3,
   0.302
  ]
 },
 {
  "id": "2025set1-q59",
  "year": "2025 Set 1",
  "qno": 59,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 2,
  "q": "A finite state machine with input X and output f has this state table (next state for X=0, X=1; output for X=0, X=1):\n\n| State | Next (X=0) | Next (X=1) | f (X=0) | f (X=1) |\n|---|---|---|---|---|\n| A | F | B | 0 | 0 |\n| B | D | C | 0 | 0 |\n| C | F | E | 0 | 0 |\n| D | G | A | 1 | 0 |\n| E | D | C | 0 | 0 |\n| F | F | B | 1 | 1 |\n| G | G | H | 0 | 1 |\n| H | G | A | 1 | 0 |\n\nThe minimum number of states required to realize this FSM is ______.",
  "exp": "B and E have identical rows, so they merge. D and H then also match (both go to G and A with outputs 1, 0). After that, A and C behave the same. That leaves {A, C}, {B, E}, {D, H}, F and G: **5** states.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2025set1-q61",
  "year": "2025 Set 1",
  "qno": 61,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "```c\n#include <stdio.h>\nint foo(int S[],int size){\n    if(size == 0) return 0;\n    if(size == 1) return 1;\n    if(S[0] != S[1]) return 1+foo(S+1,size-1);\n    return foo(S+1,size-1);\n}\nint main(){\n    int A[]={0,1,2,2,2,0,0,1,1};\n    printf(\"%d\",foo(A,9));\n    return 0;\n}\n```\nThe value printed by the program is ______.",
  "exp": "foo counts runs of equal neighbours: 0 | 1 | 2 2 2 | 0 0 | 1 1, which is **5** runs.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2025set1-q63",
  "year": "2025 Set 1",
  "qno": 63,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "```c\n#include <stdio.h>\nint gate (int n) {\n    int d, t, newnum, turn;\n    newnum = turn = 0; t=1;\n    while (n>=t) t *= 10;\n    t /=10;\n    while (t>0) {\n        d = n/t;\n        n = n%t;\n        t /= 10;\n        if (turn) newnum = 10*newnum + d;\n        turn = (turn + 1) % 2;\n    }\n    return newnum;\n}\nint main () {\n    printf (\"%d\", gate(14362));\n    return 0;\n}\n```\nThe value printed by the program is ______.",
  "exp": "It reads the digits left to right (1, 4, 3, 6, 2) and keeps every second one, starting with the 2nd: 4 and 6, giving **46**.",
  "answer": [
   46,
   46
  ]
 },
 {
  "id": "2025set1-q65",
  "year": "2025 Set 1",
  "qno": 65,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "In double hashing, $h_1(k) = k \\bmod 11$ and $h_2(k) = 1 + (k \\bmod 7)$, with table size m = 11 and probe $i$ at $[h_1(k) + i\\,h_2(k)] \\bmod 11$. The keys 63, 50, 25, 79, 67, 24 are inserted in that order. The slot where key 24 is stored is ______.",
  "exp": "- 63 → slot 8, 50 → slot 6, 25 → slot 3, 79 → slot 2.\n- 67 → slot 1 is free, so it goes there.\n- 24: h₁ = 2 (taken). h₂ = 1 + 3 = 4, so it probes 6 (taken), then 10, which is free. Slot **10**.",
  "answer": [
   10,
   11
  ]
 },
 {
  "id": "2024set2-q1",
  "year": "2024 Set 2",
  "qno": 1,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "If '→' denotes increasing order of intensity, then the meaning of the words [walk → jog → sprint] is analogous to [bothered → ________ → daunted]. Which option fills the blank?",
  "exp": "Bothered, then *fazed* (unsettled), then daunted (intimidated) shows increasing intensity.",
  "options": [
   "phased",
   "phrased",
   "fazed",
   "fused"
  ],
  "answer": 2
 },
 {
  "id": "2024set2-q2",
  "year": "2024 Set 2",
  "qno": 2,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Two wizards try to create a spell using all four elements (water, air, fire and earth), mixing them in all possible orders and working independently. After trying all possible orders, they conclude the spell does not work. How many attempts does each wizard make?",
  "exp": "Each wizard tries every order of 4 elements: 4! = **24**.",
  "options": [
   "24",
   "48",
   "16",
   "12"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q3",
  "year": "2024 Set 2",
  "qno": 3,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "In a college of 10,000 students, 1,500 like neither their core branches nor other branches. The number who like their core branches is 1/4th of the number who like other branches. 500 like both. The number of students who like their core branches is",
  "exp": "8,500 like at least one. With core = c and other = 4c: c + 4c − 500 = 8500, so c = **1,800**.",
  "options": [
   "1,800",
   "3,500",
   "1,600",
   "1,500"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q4",
  "year": "2024 Set 2",
  "qno": 4,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "For positive real x and y, if $\\ln\\left(\\frac{x+y}{2}\\right) = \\frac12[\\ln x + \\ln y]$, then $\\frac xy + \\frac yx$ is",
  "exp": "$\\frac{x+y}{2} = \\sqrt{xy}$, i.e. the arithmetic mean equals the geometric mean, which happens only when $x = y$. Then the sum is 1 + 1 = **2**.",
  "options": [
   "1",
   "1/2",
   "2",
   "4"
  ],
  "answer": 2
 },
 {
  "id": "2024set2-q5",
  "year": "2024 Set 2",
  "qno": 5,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "In the sequence 6, 9, 14, x, 30, 41, a possible value of x is",
  "exp": "The differences are 3, 5, 7, 9, 11, so x = 14 + 7 = **21** (and 21 + 9 = 30 ✓).",
  "options": [
   "25",
   "21",
   "18",
   "20"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q6",
  "year": "2024 Set 2",
  "qno": 6,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Sequence the following sentences in a coherent passage.\nP: This fortuitous geological event generated a colossal amount of energy and heat that resulted in the rocks rising to an average height of 4 km across the contact zone.\nQ: Thus, the geophysicists tend to think of the Himalayas as an active geological event rather than as a static geological feature.\nR: The natural process of the cooling of this massive edifice absorbed large quantities of atmospheric carbon dioxide, altering the earth's atmosphere and making it better suited for life.\nS: Many millennia ago, a breakaway chunk of bedrock from the Antarctic Plate collided with the massive Eurasian Plate.",
  "exp": "S (the collision), then P (*this event* raised the rocks), then R (*this edifice* cooled), then Q (*thus*, the conclusion).",
  "options": [
   "QPSR",
   "QSPR",
   "SPRQ",
   "SRPQ"
  ],
  "answer": 2
 },
 {
  "id": "2024set2-q7",
  "year": "2024 Set 2",
  "qno": 7,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A person sold two different items at the same price. He made 10% profit on one and 10% loss on the other. In selling these two items, the person made a total of",
  "exp": "With selling price S, the costs are $\\frac{S}{1.1}$ and $\\frac{S}{0.9}$, totalling $\\frac{2S}{0.99}$. Revenue is 2S, so it is a **1% loss**.",
  "options": [
   "1% profit",
   "2% profit",
   "1% loss",
   "2% loss"
  ],
  "answer": 2
 },
 {
  "id": "2024set2-q9",
  "year": "2024 Set 2",
  "qno": 9,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A cube is to be cut into 8 pieces of equal size and shape. Each cut must be straight and must go all the way to the other end of the cube. The minimum number of such cuts required is",
  "exp": "One cut through the middle along each of the three axes gives 2 × 2 × 2 = 8 equal cubes.",
  "options": [
   "3",
   "4",
   "7",
   "8"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q11",
  "year": "2024 Set 2",
  "qno": 11,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "A computer has a 4 MHz processor. Its DMA controller can transfer 8 bytes in 1 cycle from a device to main memory through cycle stealing at regular intervals. What is the data transfer rate (in bits per second) of the DMA controller if 1% of the processor cycles are used for DMA?",
  "exp": "1% of 4 × 10⁶ cycles is 40,000 cycles/s, each moving 8 bytes: 320,000 B/s = **25,60,000 bits/s**.",
  "options": [
   "2,56,000",
   "3,200",
   "25,60,000",
   "32,000"
  ],
  "answer": 2
 },
 {
  "id": "2024set2-q12",
  "year": "2024 Set 2",
  "qno": 12,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let p: \"Fail grade can be given.\" and q: \"Student scores more than 50% marks.\" Represent: \"Fail grade cannot be given when student scores more than 50% marks.\"",
  "exp": "*When* q holds, a fail grade can't be given: $q \\to \\lnot p$.",
  "options": [
   "$q \\to \\lnot p$",
   "$q \\to p$",
   "$p \\to q$",
   "$\\lnot p \\to q$"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q13",
  "year": "2024 Set 2",
  "qno": 13,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C program. Assume parameters to a function are evaluated from right to left.\n```c\n#include <stdio.h>\nint g(int p) { printf(\"%d\", p); return p; }\nint h(int q) { printf(\"%d\", q); return q; }\nvoid f(int x, int y) {\n    g(x);\n    h(y);\n}\nint main() {\n    f(g(10), h(20));\n}\n```\nWhich is the CORRECT output?",
  "exp": "Arguments go right to left: h(20) prints 20, then g(10) prints 10. Inside f, g(10) prints 10 and h(20) prints 20. Output: **20101020**.",
  "options": [
   "20101020",
   "10202010",
   "20102010",
   "10201020"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q14",
  "year": "2024 Set 2",
  "qno": 14,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "IEEE 754 single precision is: Sign (1 bit), Exponent (8 bits), Mantissa (23 bits). Choose the largest floating-point number:\n(A) 0 | 0111 1111 | 111…1\n(B) 0 | 1111 1110 | 111…1\n(C) 0 | 1111 1111 | 111…1\n(D) 0 | 0111 1111 | 000…0",
  "exp": "An all-ones exponent with a non-zero mantissa (C) is NaN, which isn't a number. (B) has the largest finite exponent with the largest mantissa, about $2^{128}$. A and D are around 1–2.",
  "options": [
   "Option (A)",
   "Option (B)",
   "Option (C)",
   "Option (D)"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q15",
  "year": "2024 Set 2",
  "qno": 15,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $T(0) = 1$, $T(1) = 2$ and $T(n) = 5T(n-1) - 6T(n-2)$ for $n \\ge 2$. Which statement is TRUE?",
  "exp": "The roots are 2 and 3, so $T(n) = a2^n + b3^n$. From $a + b = 1$ and $2a + 3b = 2$: $b = 0$ and $a = 1$, so $T(n) = 2^n$ exactly.",
  "options": [
   "$T(n) = \\Theta(2^n)$",
   "$T(n) = \\Theta(n2^n)$",
   "$T(n) = \\Theta(3^n)$",
   "$T(n) = \\Theta(n3^n)$"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q16",
  "year": "2024 Set 2",
  "qno": 16,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let f be a continuous function from ℝ to ℝ such that $f(x) = 1 - f(2 - x)$. What is $\\int_0^2 f(x)\\,dx$?",
  "exp": "Substituting $x \\to 2 - x$ gives $\\int_0^2 f = \\int_0^2 (1 - f) = 2 - \\int_0^2 f$. So the integral is **1**.",
  "options": [
   "0",
   "1",
   "2",
   "−1"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q17",
  "year": "2024 Set 2",
  "qno": 17,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let A be the adjacency matrix of a simple undirected graph G. Suppose A is its own inverse. Which statement is always TRUE?",
  "exp": "$A^2 = I$ means each diagonal entry, the degree, is 1, and no two vertices share a neighbour. Every vertex has exactly one neighbour: a perfect matching.",
  "options": [
   "G is a cycle",
   "G is a perfect matching",
   "G is a complete graph",
   "There is no such graph G"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q18",
  "year": "2024 Set 2",
  "qno": 18,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "When six unbiased dice are rolled simultaneously, the probability of getting all distinct numbers (1, 2, 3, 4, 5 and 6) is",
  "exp": "$\\frac{6!}{6^6} = \\frac{720}{46656} = \\frac{5}{324}$.",
  "options": [
   "$\\frac{1}{324}$",
   "$\\frac{5}{324}$",
   "$\\frac{7}{324}$",
   "$\\frac{11}{324}$"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q19",
  "year": "2024 Set 2",
  "qno": 19,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Once the DBMS informs the user that a transaction has been successfully completed, its effect should persist even if the system crashes before all its changes are reflected on disk. This property is called",
  "exp": "Committed changes survive crashes (through the log). That is durability.",
  "options": [
   "durability",
   "atomicity",
   "consistency",
   "isolation"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q20",
  "year": "2024 Set 2",
  "qno": 20,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "In the context of owner and weak entity sets in the ER model, which statement is TRUE?",
  "exp": "A weak entity can't exist without its owner, so it participates totally. An owner may have no weak entities.",
  "options": [
   "The weak entity set MUST have total participation in the identifying relationship",
   "The owner entity set MUST have total participation in the identifying relationship",
   "Both weak and owner entity sets MUST have total participation in the identifying relationship",
   "Neither weak entity set nor owner entity set MUST have total participation in the identifying relationship"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q21",
  "year": "2024 Set 2",
  "qno": 21,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Match Set X to Set Y: P. Lexical Analyzer, Q. Syntax Analyzer, R. Intermediate Code Generator, S. Code Optimizer; 1. Abstract Syntax Tree, 2. Token, 3. Parse Tree, 4. Constant Folding.",
  "exp": "The lexer produces tokens, the parser builds the parse tree, intermediate code is built from the AST, and the optimiser does constant folding.",
  "options": [
   "P–4; Q–1; R–3; S–2",
   "P–2; Q–3; R–1; S–4",
   "P–2; Q–1; R–3; S–4",
   "P–4; Q–3; R–2; S–1"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q23",
  "year": "2024 Set 2",
  "qno": 23,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "Node X has a TCP connection to node Y through IP router R. Ethernet switch S is the first switch between X and R. For a packet from X to Y, which statements are TRUE about its destination IP and MAC addresses when it leaves X?",
  "exp": "The IP destination is always the final host, Y. The MAC destination is the next IP hop, router R. A switch is transparent and has no MAC address in the path.",
  "options": [
   "The destination IP address is the IP address of R",
   "The destination IP address is the IP address of Y",
   "The destination MAC address is the MAC address of S",
   "The destination MAC address is the MAC address of Y"
  ],
  "answer": [
   1
  ]
 },
 {
  "id": "2024set2-q24",
  "year": "2024 Set 2",
  "qno": 24,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which tasks are the responsibility of the memory management unit (MMU) in a system with paging?",
  "exp": "The MMU is hardware: it translates addresses and raises page-fault or protection traps. Allocating page tables is the operating system's job.",
  "options": [
   "Allocate a new page table for a newly created process",
   "Translate a virtual address to a physical address using the page table",
   "Raise a trap when a virtual address is not found in the page table",
   "Raise a trap when a process tries to write to a page marked with read-only permission in the page table"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2024set2-q25",
  "year": "2024 Set 2",
  "qno": 25,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "A process P is running. Which events will always trigger a context switch that moves P to a non-running state (e.g. ready or blocked)?",
  "exp": "P must wait for the disk in both A and B. The disk interrupt (C) and the timer (D) may just be handled and return to P, for example if its time slice isn't over.",
  "options": [
   "P makes a blocking system call to read a block of data from the disk",
   "P tries to access a page that is in the swap space, triggering a page fault",
   "An interrupt is raised by the disk to deliver data requested by some other process",
   "A timer interrupt is raised by the hardware"
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2024set2-q26",
  "year": "2024 Set 2",
  "qno": 26,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Which file organizations are I/O efficient for the scan operation in a DBMS?",
  "exp": "Sorted and heap files store records contiguously, so a scan reads each page once. Unclustered indexes jump to a random page for every record.",
  "options": [
   "Sorted",
   "Heap",
   "Unclustered tree index",
   "Unclustered hash index"
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2024set2-q27",
  "year": "2024 Set 2",
  "qno": 27,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Which statements about the Two Phase Locking (2PL) protocol are TRUE?",
  "exp": "2PL has a growing phase, then a shrinking phase: no new locks after the first release. This guarantees conflict serializability but does not prevent deadlocks. (B) describes releasing locks immediately, which is not 2PL.",
  "options": [
   "2PL permits only serializable schedules",
   "With 2PL, a transaction always locks the data item being read or written just before every operation and always releases the lock just after the operation",
   "With 2PL, once a lock is released on any data item inside a transaction, no more locks on any data item can be obtained inside that transaction",
   "A deadlock is possible with 2PL"
  ],
  "answer": [
   0,
   2,
   3
  ]
 },
 {
  "id": "2024set2-q28",
  "year": "2024 Set 2",
  "qno": 28,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "Which statements about IPv4 fragmentation are TRUE?",
  "exp": "In IPv4 any router can fragment a datagram, but only the destination reassembles it.",
  "options": [
   "The fragmentation of an IP datagram is performed only at the source of the datagram",
   "The fragmentation of an IP datagram is performed at any IP router which finds that the size of the datagram to be transmitted exceeds the MTU",
   "The reassembly of fragments is performed only at the destination of the datagram",
   "The reassembly of fragments is performed at all intermediate routers along the path from the source to the destination"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set2-q29",
  "year": "2024 Set 2",
  "qno": 29,
  "subject": "Compiler Design",
  "type": "MSQ",
  "marks": 1,
  "q": "Which statements are FALSE?",
  "exp": "L-attributed definitions can always be evaluated in a single left-to-right depth-first pass, so B is false. Bottom-up parsing can't handle every L-attributed definition on an LR(1) grammar, so D is false.",
  "options": [
   "An attribute grammar is a syntax-directed definition (SDD) in which the functions in the semantic rules have no side effects",
   "The attributes in a L-attributed definition cannot always be evaluated in a depth-first order",
   "Synthesized attributes can be evaluated by a bottom-up parser as the input is parsed",
   "All L-attributed definitions based on LR(1) grammar can be evaluated using a bottom-up parsing strategy"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2024set2-q30",
  "year": "2024 Set 2",
  "qno": 30,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 1,
  "q": "For a Boolean variable x, which statements are FALSE?",
  "exp": "$x + 1 = 1$ (not x), and $x \\cdot x = x$ (not 0).",
  "options": [
   "$x \\cdot 1 = x$",
   "$x + 1 = x$",
   "$x \\cdot x = 0$",
   "$x + \\bar x = 1$"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set2-q31",
  "year": "2024 Set 2",
  "qno": 31,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 1,
  "q": "Instruction format: Opcode destination, source1, source2. In a pipelined processor:\n```\nI1: DIV R3, R1, R2\nI2: SUB R5, R3, R4\nI3: ADD R3, R5, R6\nI4: MUL R7, R3, R8\n```\nWhich statements are TRUE?",
  "exp": "I2 reads the R3 that I1 writes (RAW ✓). I1 and I3 both write R3, which is WAW, not WAR. I2 reads and then I3 writes R3, which is WAR, not RAW. I3 writes and then I4 reads, which is RAW, not WAW.",
  "options": [
   "There is a RAW dependency on R3 between I1 and I2",
   "There is a WAR dependency on R3 between I1 and I3",
   "There is a RAW dependency on R3 between I2 and I3",
   "There is a WAW dependency on R3 between I3 and I4"
  ],
  "answer": [
   0
  ]
 },
 {
  "id": "2024set2-q32",
  "year": "2024 Set 2",
  "qno": 32,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "Which fields of an IP header are always modified by any router before it forwards the IP packet?",
  "exp": "Each router decrements the TTL, so it must recompute the header checksum.",
  "options": [
   "Source IP Address",
   "Protocol",
   "Time to Live (TTL)",
   "Header Checksum"
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2024set2-q33",
  "year": "2024 Set 2",
  "qno": 33,
  "subject": "Programming & DS",
  "type": "MSQ",
  "marks": 1,
  "q": "Consider the following C function definition.\n```c\nint fX(char *a){\n    char *b = a;\n    while(*b)\n        b++;\n    return b - a;\n}\n```\nWhich statements are TRUE?",
  "exp": "This is strlen: it walks to the terminating '\\0' and returns the length (4). Every option passes a properly terminated string, and the code compiles.",
  "options": [
   "The function call fX(\"abcd\") will always return a value",
   "Assuming a character array c is declared as char c[] = \"abcd\" in main(), the function call fX(c) will always return a value",
   "The code of the function will not compile",
   "Assuming a character pointer c is declared as char *c = \"abcd\" in main(), the function call fX(c) will always return a value"
  ],
  "answer": [
   0,
   1,
   3
  ]
 },
 {
  "id": "2024set2-q34",
  "year": "2024 Set 2",
  "qno": 34,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let P be the partial order on {1, 2, 3, 4}: $P = \\{(x, x) \\mid x \\in \\{1,2,3,4\\}\\} \\cup \\{(1,2), (3,2), (3,4)\\}$. The number of total orders on {1, 2, 3, 4} that contain P is ______.",
  "exp": "We need orderings with 1 before 2, 3 before 2 and 3 before 4. Listing them: 1342, 1324, 3142, 3124, 3412. That is **5**.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2024set2-q35",
  "year": "2024 Set 2",
  "qno": 35,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 1,
  "q": "The distance of an integer array A is the minimum number of elements that must be replaced so the array becomes sorted in non-decreasing order. The distance of [2, 5, 3, 1, 4, 2, 6] is ______.",
  "exp": "Keep the longest non-decreasing subsequence, e.g. 2, 3, 4, 6 (length 4), and replace the rest: 7 − 4 = **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2024set2-q36",
  "year": "2024 Set 2",
  "qno": 36,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "What is the output of the following C program?\n```c\n#include <stdio.h>\nint main() {\n    double a[2] = {20.0, 25.0}, *p, *q;\n    p = a;\n    q = p + 1;\n    printf(\"%d,%d\", (int)(q - p), (int)(*q - *p));\n    return 0;\n}\n```",
  "exp": "Pointer subtraction counts elements, not bytes: q − p = 1. The values differ by 25 − 20 = 5.",
  "options": [
   "4,8",
   "1,5",
   "8,5",
   "1,8"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q37",
  "year": "2024 Set 2",
  "qno": 37,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "A single processor has processes A (0, 10), B (2, 6), C (4, 3) and D (6, 7), given as (arrival time, CPU burst). What are the average waiting times under preemptive SRTF and non-preemptive SJF?",
  "exp": "- **SRTF:** A 0–2, B 2–8, C 8–11, D 11–18, A 18–26. Waits are 16, 0, 4, 5, so the average is **6**.\n- **NP-SJF:** A 0–10, C 10–13, B 13–19, D 19–26. Waits are 0, 6, 11, 13, so the average is **7.5**.",
  "options": [
   "SRTF = 6, NP-SJF = 7",
   "SRTF = 6, NP-SJF = 7.5",
   "SRTF = 7, NP-SJF = 7.5",
   "SRTF = 7, NP-SJF = 8.5"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q38",
  "year": "2024 Set 2",
  "qno": 38,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "Which CIDR prefix exactly represents the range of IP addresses 10.12.2.0 to 10.12.3.255?",
  "exp": "512 addresses need 9 host bits, giving /23. 10.12.2.0 is aligned to 512, so /23 covers exactly .2.0 to .3.255.",
  "options": [
   "10.12.2.0/23",
   "10.12.2.0/24",
   "10.12.0.0/22",
   "10.12.2.0/22"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q39",
  "year": "2024 Set 2",
  "qno": 39,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "A binary search tree T is built by inserting all elements of a set V of distinct integers in some unknown order. Which statement is TRUE?",
  "exp": "The inorder traversal of any BST is the sorted order, whatever the insertion order. The shape, and so the root, preorder and postorder, depends on that order.",
  "options": [
   "Inorder traversal of T can be determined from V",
   "Root node of T can be determined from V",
   "Preorder traversal of T can be determined from V",
   "Postorder traversal of T can be determined from V"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q40",
  "year": "2024 Set 2",
  "qno": 40,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Grammar with start symbol S and terminals {a, b, c, d}:\n$S \\to AaAb \\mid BbBa$, $A \\to cS \\mid \\epsilon$, $B \\to dS \\mid \\epsilon$\nPartially-filled LL(1) table (rows S, A, B; columns a, b, c, d, ＄):\n- S: a → $S \\to AaAb$; b → $S \\to BbBa$; c → (1); d → (2)\n- A: a → $A \\to \\epsilon$; b → (3); c → $A \\to cS$\n- B: a → (4); b → $B \\to \\epsilon$; d → $B \\to dS$\nWhich option represents the CORRECT combination for the numbered cells? (\"blank\" means empty)",
  "exp": "FIRST(AaAb) includes c (from $A \\to cS$), and FIRST(BbBa) includes d. $A \\to \\epsilon$ goes under FOLLOW(A) = {a, b}, and $B \\to \\epsilon$ under FOLLOW(B) = {a, b}.",
  "options": [
   "(1) $S \\to AaAb$ (2) $S \\to BbBa$ (3) $A \\to \\epsilon$ (4) $B \\to \\epsilon$",
   "(1) $S \\to BbBa$ (2) $S \\to AaAb$ (3) $A \\to \\epsilon$ (4) $B \\to \\epsilon$",
   "(1) $S \\to AaAb$ (2) $S \\to BbBa$ (3) blank (4) blank",
   "(1) $S \\to BbBa$ (2) $S \\to AaAb$ (3) blank (4) blank"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q42",
  "year": "2024 Set 2",
  "qno": 42,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "This C snippet computes the length of the longest subarray of X (n positive integers) that contains at most two distinct integers. (P) and (Q) are missing.\n```c\nint first=0, second=0, len1=0, len2=0, maxlen=0;\nfor (int i=0; i < n; i++) {\n    if (X[i] == first) {\n        len2++; len1++;\n    } else if (X[i] == second) {\n        len2++;\n        len1 = (P);\n        second = first;\n    } else {\n        len2 = (Q);\n        len1 = 1; second = first;\n    }\n    if (len2 > maxlen) {\n        maxlen = len2;\n    }\n    first = X[i];\n}\n```\n(Hint: after iteration i, len1 is the length of the longest run of equal values ending at X[i], and len2 is the length of the longest subarray ending at X[i] with at most two distinct values.)",
  "exp": "When X[i] switches to the other value, a new run starts, so len1 = 1. When a third value appears, the valid window is just the last run of `first` plus X[i]: len2 = len1 + 1.",
  "options": [
   "(P) len1+1 (Q) len2+1",
   "(P) 1 (Q) len1+1",
   "(P) 1 (Q) len2+1",
   "(P) len2+1 (Q) len1+1"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q43",
  "year": "2024 Set 2",
  "qno": 43,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "For the expression x[i] = (p + r) ∗ −s[i] + u/w, the list of triples is:\n(0) + p r\n(1) ?\n(2) uminus (1)\n(3) ?\n(4) / u w\n(5) + (3) (4)\n(6) ?\n(7) = (6) (5)\nWhich option fills in the missing entries CORRECTLY?",
  "exp": "(1) reads s[i] (=[]), (3) multiplies (0) by the negated (2), and (6) prepares the array store x[i] ([]=), which (7) then assigns.",
  "options": [
   "(1) =[] s i  (3) * (0) (2)  (6) []= x i",
   "(1) []= s i  (3) − (0) (2)  (6) =[] x (5)",
   "(1) =[] s i  (3) * (0) (2)  (6) []= x (5)",
   "(1) []= s i  (3) − (0) (2)  (6) =[] x i"
  ],
  "answer": 0
 },
 {
  "id": "2024set2-q44",
  "year": "2024 Set 2",
  "qno": 44,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let x and y be random variables (not necessarily independent) taking values in [0, 1]. Let $z = xy$, with means $\\bar x, \\bar y, \\bar z$. Which statement is TRUE?",
  "exp": "Since $y \\le 1$, $xy \\le x$ always, so $\\bar z \\le \\bar x$. The comparison with $\\bar x\\bar y$ depends on correlation and can go either way.",
  "options": [
   "$\\bar z = \\bar x\\,\\bar y$",
   "$\\bar z \\le \\bar x\\,\\bar y$",
   "$\\bar z \\ge \\bar x\\,\\bar y$",
   "$\\bar z \\le \\bar x$"
  ],
  "answer": 3
 },
 {
  "id": "2024set2-q45",
  "year": "2024 Set 2",
  "qno": 45,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Person(pid, city) records each person's city. Using only selection, projection, cross product and rename, the minimum number of cross product operations needed to list the cities where at least 3 persons reside is",
  "exp": "You need three copies of Person to find 3 different pids in the same city: P1 × P2 × P3, which is 2 cross products.",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1
 },
 {
  "id": "2024set2-q46",
  "year": "2024 Set 2",
  "qno": 46,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 2,
  "q": "Threads T1 and T2 share semaphores s1 = 1 and s2 = 0, and a global x = 0.\n```\n// T1            // T2\nwait(s1);        wait(s1);\nx = x+1;         x = x+1;\nprint(x);        print(x);\nwait(s2);        signal(s2);\nsignal(s1);      signal(s1);\n```\nWhich outcomes are possible?",
  "exp": "If T1 enters first, it waits on s2 while holding s1, so T2 can never enter: deadlock after printing 1. If T2 goes first, it signals s2 and releases s1, so T1 can print 2 and finish.",
  "options": [
   "T1 runs first and prints 1, T2 runs next and prints 2",
   "T2 runs first and prints 1, T1 runs next and prints 2",
   "T1 runs first and prints 1, T2 does not print anything (deadlock)",
   "T2 runs first and prints 1, T1 does not print anything (deadlock)"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set2-q47",
  "year": "2024 Set 2",
  "qno": 47,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Let A be an n × n real matrix and B obtained from A by swapping two rows. Which statements are TRUE?",
  "exp": "A row swap flips the sign of the determinant, and the determinant stays non-zero. Swapping rows breaks symmetry and changes the diagonal (and so the trace) in general.",
  "options": [
   "The determinant of B is the negative of the determinant of A",
   "If A is invertible, then B is also invertible",
   "If A is symmetric, then B is also symmetric",
   "If the trace of A is zero, then the trace of B is also zero"
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2024set2-q48",
  "year": "2024 Set 2",
  "qno": 48,
  "subject": "Programming & DS",
  "type": "MSQ",
  "marks": 2,
  "q": "Stack S1 (capacity 4) holds 100, 200, 300, 400 (400 on top). Stack S2 (capacity 2) is empty. Allowed operations:\n- PushToS2: pop from S1 and push onto S2.\n- PushToS1: pop from S2 and push onto S1.\n- GenerateOutput: pop from S1 and output it.\n\nWhich output sequences can be generated?",
  "exp": "To output 100 first, the other three elements would have to fit in S2, which holds only 2. So A is impossible. B, C and D can each be produced by parking at most two elements in S2.",
  "options": [
   "100, 200, 400, 300",
   "200, 300, 400, 100",
   "400, 200, 100, 300",
   "300, 200, 400, 100"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2024set2-q49",
  "year": "2024 Set 2",
  "qno": 49,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 2,
  "q": "Which of the following is/are EQUAL to 224 in radix-5?",
  "exp": "(224)₅ = 50 + 10 + 4 = 64. (100)₈ = 64, (50)₁₆ = 80, and (121)₇ = 49 + 14 + 1 = 64.",
  "options": [
   "64 in radix-10",
   "100 in radix-8",
   "50 in radix-16",
   "121 in radix-7"
  ],
  "answer": [
   0,
   1,
   3
  ]
 },
 {
  "id": "2024set2-q51",
  "year": "2024 Set 2",
  "qno": 51,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 2,
  "q": "Let G be an undirected connected graph with positive integer edge weights, in which every spanning tree has even weight. Which statements are TRUE for every such G?",
  "exp": "If a cycle had one even and one odd edge, swapping one for the other between two spanning trees would change the total's parity. So within each cycle all edges share a parity. Different cycles, or bridges, can differ.",
  "options": [
   "All edges in G have even weight",
   "All edges in G have even weight OR all edges in G have odd weight",
   "In each cycle C in G, all edges in C have even weight",
   "In each cycle C in G, either all edges in C have even weight OR all edges in C have odd weight"
  ],
  "answer": [
   3
  ]
 },
 {
  "id": "2024set2-q52",
  "year": "2024 Set 2",
  "qno": 52,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 2,
  "q": "A context-free grammar G has rules $S \\to aS$, $S \\to aSbS$, $S \\to c$. For $w \\in L(G)$, let $n_a(w)$, $n_b(w)$, $n_c(w)$ be the counts of a, b, c. Which statements are TRUE?",
  "exp": "Each $aSbS$ adds one b and one more S, which eventually becomes a c. So $n_c = n_b + 1$ ✓.\nEvery b comes with an a, so $n_a \\ge n_b = n_c - 1 > n_c - 2$ ✓.\nA fails for \"c\" (0 a's and 0 b's).",
  "options": [
   "$n_a(w) > n_b(w)$",
   "$n_a(w) > n_c(w) - 2$",
   "$n_c(w) = n_b(w) + 1$",
   "$n_c(w) = n_b(w) \\cdot 2$"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set2-q53",
  "year": "2024 Set 2",
  "qno": 53,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A disk has rotation speed 6000 RPM, average seek time 5 ms, 500 sectors/track and 512-byte sectors. A file is stored in 3000 sectors located randomly on the disk. Assuming average rotational latency, the total time (in seconds, 2 decimals) to read the entire file is ______.",
  "exp": "One rotation takes 10 ms, so average rotational latency is 5 ms, and one sector transfers in 10/500 = 0.02 ms.\nEach random sector costs 5 + 5 + 0.02 = 10.02 ms. × 3000 = **30.06 s**.",
  "answer": [
   29.5,
   30.5
  ]
 },
 {
  "id": "2024set2-q54",
  "year": "2024 Set 2",
  "qno": 54,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A TCP connection has a congestion window of 12 MSS when a timeout occurs due to packet loss. If all segments transmitted in the next two RTTs are acknowledged, the congestion window size (in MSS) during the third RTT will be ______.",
  "exp": "A timeout sets ssthresh to 6 and cwnd to 1. Slow start doubles each RTT: 1, then 2, then **4** in the third RTT.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2024set2-q55",
  "year": "2024 Set 2",
  "qno": 55,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "An Ethernet segment has a transmission speed of $10^8$ bits/sec and a maximum segment length of 500 meters. If the signal propagates at $2 \\times 10^8$ m/s, the minimum frame size (in bits) required for collision detection is ______.",
  "exp": "The frame must last at least one round trip: $2 \\times \\frac{500}{2\\times10^8} \\times 10^8 = 500$ bits.",
  "answer": [
   500,
   500
  ]
 },
 {
  "id": "2024set2-q56",
  "year": "2024 Set 2",
  "qno": 56,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "A functional dependency X → Y is *useful* iff X is not empty, Y is not empty, and X ∩ Y is empty. For a relation with 4 attributes, the total number of possible useful functional dependencies is ______.",
  "exp": "Each attribute goes to X, Y or neither: $3^4 = 81$. Subtract the cases with X empty ($2^4$) or Y empty ($2^4$), and add back the one where both are empty: 81 − 32 + 1 = **50**.",
  "answer": [
   50,
   50
  ]
 },
 {
  "id": "2024set2-q57",
  "year": "2024 Set 2",
  "qno": 57,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A processor with 16 general purpose registers uses a 32-bit instruction format: an opcode field, an addressing mode field, two register operand fields and a 16-bit scalar field. If 8 addressing modes are supported, the maximum number of unique opcodes possible for every addressing mode is ______.",
  "exp": "32 − 16 (scalar) − 2 × 4 (registers) − 3 (mode) = 5 opcode bits: $2^5 = 32$.",
  "answer": [
   32,
   32
  ]
 },
 {
  "id": "2024set2-q58",
  "year": "2024 Set 2",
  "qno": 58,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A non-pipelined unit at 2 GHz takes on average 6 cycles per instruction of program P. It is redesigned as a 5-stage pipeline at 2 GHz with an ideal throughput of 1 instruction per cycle. In P, 20% of instructions incur a 2-cycle stall due to data hazards and 20% incur a 3-cycle stall due to control hazards. The speedup (one decimal place) of the pipelined design is ______.",
  "exp": "Pipelined CPI = 1 + 0.2 × 2 + 0.2 × 3 = 2. At the same clock, the speedup is 6 / 2 = **3.0**.",
  "answer": [
   2.9,
   3.1
  ]
 },
 {
  "id": "2024set2-q61",
  "year": "2024 Set 2",
  "qno": 61,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A processor uses a 32-bit instruction format and byte-addressable memory. Its ISA has 150 instructions, equally divided into R-type (OPCODE, UNUSED, DST, SRC1, SRC2) and I-type (OPCODE, DST, SRC, Immediate). In the OPCODE, 1 bit distinguishes I-type from R-type and the rest indicate the operation. There are 50 registers, and all register fields are the same size. Let X be the UNUSED field width, Y the OPCODE width and Z the immediate width. The value of X + 2Y + Z is ______.",
  "exp": "- 75 operations per type need 7 bits, plus the type bit: Y = 8.\n- Registers need 6 bits each.\n- R-type: 8 + X + 18 = 32, so X = 6.\n- I-type: 8 + 12 + Z = 32, so Z = 12.\n\n6 + 16 + 12 = **34**.",
  "answer": [
   34,
   34
  ]
 },
 {
  "id": "2024set2-q62",
  "year": "2024 Set 2",
  "qno": 62,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Let $L_1$ be the language of the regular expression $b^*ab^*(ab^*ab^*)^*$ and $L_2 = \\{w \\in (a+b)^* \\mid |w| \\le 4\\}$. The number of strings in $L_2$ which are also in $L_1$ is ______.",
  "exp": "$L_1$ is exactly the strings with an odd number of a's. Of the $2^k$ strings of each length k ≥ 1, half qualify: 1 + 2 + 4 + 8 = **15** for lengths 1–4.",
  "answer": [
   15,
   15
  ]
 },
 {
  "id": "2024set2-q63",
  "year": "2024 Set 2",
  "qno": 63,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Let $Z_n$ be the integers {0, …, n − 1} under addition mod n. The number of elements in $Z_2 \\times Z_3 \\times Z_4$ that are their own inverses is ______.",
  "exp": "Self-inverse means $2x = 0$ in each coordinate. $Z_2$ has 2 such elements (0, 1), $Z_3$ has 1 (0) and $Z_4$ has 2 (0, 2): 2 × 1 × 2 = **4**.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2024set2-q64",
  "year": "2024 Set 2",
  "qno": 64,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A 32-bit system has 4 KB pages and 4-byte page table entries, with a 2-level page table (outer page directory plus inner page tables). The outer directory page is allocated at process creation, and an inner page is allocated only if it holds at least one valid entry. A process accesses 2000 unique pages, none swapped out. Let X be the minimum and Y the maximum total number of page-table pages across both levels. X + Y is ______.",
  "exp": "An inner page holds 1024 entries, and the outer directory has 1024 slots.\n- **Minimum:** pack the 2000 pages into 2 inner pages, plus the directory: X = 3.\n- **Maximum:** spread them over all 1024 inner pages, plus the directory: Y = 1025.\n\nX + Y = **1028**.",
  "answer": [
   1028,
   1028
  ]
 },
 {
  "id": "2024set2-q65",
  "year": "2024 Set 2",
  "qno": 65,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "The augmented grammar below is parsed with an SLR parser; terminals are {a, b, c, d, #, @}.\n$S' \\to S$\n$S \\to SS \\mid Aa \\mid bAc \\mid Bc \\mid bBa$\n$A \\to d\\#$\n$B \\to @$\nLet $I_0$ = CLOSURE({S′ → •S}). The number of items in GOTO($I_0$, S) is ______.",
  "exp": "The kernel is $S' \\to S\\bullet$ and $S \\to S\\bullet S$. Closing over the second adds all 5 S-productions, plus $A \\to \\bullet d\\#$ and $B \\to \\bullet @$.\nThat is 2 + 5 + 2 = **9** items.",
  "answer": [
   9,
   9
  ]
 },
 {
  "id": "2024set1-q1",
  "year": "2024 Set 1",
  "qno": 1,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "If '→' denotes increasing order of intensity, then the meaning of the words [dry → arid → parched] is analogous to [diet → fast → ________ ]. Which one of the given options is appropriate to fill the blank?",
  "exp": "Eating less, then not eating, then going without food to an extreme: diet → fast → **starve**.",
  "options": [
   "starve",
   "reject",
   "feast",
   "deny"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q2",
  "year": "2024 Set 1",
  "qno": 2,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "If two distinct non-zero real variables x and y are such that $(x + y)$ is proportional to $(x - y)$, then the value of $\\frac{x}{y}$",
  "exp": "$x + y = k(x - y)$ gives $x(k - 1) = y(k + 1)$, so $\\frac xy = \\frac{k+1}{k-1}$, a constant.",
  "options": [
   "depends on xy",
   "depends only on x and not on y",
   "depends only on y and not on x",
   "is a constant"
  ],
  "answer": 3
 },
 {
  "id": "2024set1-q3",
  "year": "2024 Set 1",
  "qno": 3,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following sample of numbers: 9, 18, 11, 14, 15, 17, 10, 69, 11, 13. The median of the sample is",
  "exp": "Sorted: 9, 10, 11, 11, 13, 14, 15, 17, 18, 69. The two middle values are 13 and 14, so the median is **13.5**.",
  "options": [
   "13.5",
   "14",
   "11",
   "18.7"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q4",
  "year": "2024 Set 1",
  "qno": 4,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The number of coins of ₹1, ₹5, and ₹10 denominations that a person has are in the ratio 5:3:13. Of the total amount, the percentage of money in ₹5 coins is",
  "exp": "The money is in the ratio 5 × 1 : 3 × 5 : 13 × 10 = 5 : 15 : 130. ₹5 coins make up 15 / 150 = **10%**.",
  "options": [
   "21%",
   "$14\\frac27\\%$",
   "10%",
   "30%"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q5",
  "year": "2024 Set 1",
  "qno": 5,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "For positive non-zero real variables p and q, if $\\log(p^2 + q^2) = \\log p + \\log q + 2\\log 3$, then the value of $\\frac{p^4 + q^4}{p^2q^2}$ is",
  "exp": "$p^2 + q^2 = 9pq$. Then $\\frac{p^4 + q^4}{p^2q^2} = \\frac{(p^2+q^2)^2}{p^2q^2} - 2 = 81 - 2 = 79$.",
  "options": [
   "79",
   "81",
   "9",
   "83"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q6",
  "year": "2024 Set 1",
  "qno": 6,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Select the best match for the blanks (i)–(iv):\n\n\"Steve was advised to keep his head ___(i)___ before heading ___(ii)___ to bat; for, while he had a head ___(iii)___ batting, he could only do so with a cool head ___(iv)___ his shoulders.\"",
  "exp": "*Keep his head down* (stay focused), *heading out* to bat, *a head for* batting (a talent), and *a cool head on his shoulders*.",
  "options": [
   "(i) down (ii) down (iii) on (iv) for",
   "(i) on (ii) down (iii) for (iv) on",
   "(i) down (ii) out (iii) for (iv) on",
   "(i) on (ii) out (iii) on (iv) for"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q7",
  "year": "2024 Set 1",
  "qno": 7,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A rectangular paper sheet of dimensions 54 cm × 4 cm is taken. The two longer edges of the sheet are joined together to create a cylindrical tube. A cube whose surface area is equal to the area of the sheet is also taken. Then, the ratio of the volume of the cylindrical tube to the volume of the cube is",
  "exp": "- **Tube:** joining the long edges makes the circumference 4 and the height 54. So $r = \\frac2\\pi$ and $V = \\pi \\cdot \\frac{4}{\\pi^2} \\cdot 54 = \\frac{216}{\\pi}$.\n- **Cube:** surface area 216 gives side 6, so $V = 216$.\n\nRatio $= \\frac1\\pi$.",
  "options": [
   "1/π",
   "2/π",
   "3/π",
   "4/π"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q8",
  "year": "2024 Set 1",
  "qno": 8,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A typical 2,000 kcal diet gets its energy as: carbohydrates 35%, proteins 20%, unsaturated fat 20%, saturated fat 20% and trans fat 5%. Energy densities (kcal/g): carbohydrates 4, proteins 4, and all three fats 9. The total fat (all three types), in grams, this person consumes is",
  "exp": "Fat gives 20 + 20 + 5 = 45% of 2000 = 900 kcal. At 9 kcal/g that is **100 g**.",
  "options": [
   "44.4",
   "77.8",
   "100",
   "3,600"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q9",
  "year": "2024 Set 1",
  "qno": 9,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A rectangular paper of 20 cm × 8 cm is folded 3 times. Each fold is made along the line of symmetry which is perpendicular to its long edge. The perimeter of the final folded sheet (in cm) is",
  "exp": "Each fold halves the current long side: 20×8 → 10×8 → 8×5 → 5×4. The perimeter is 2(5 + 4) = **18** cm.",
  "options": [
   "18",
   "24",
   "20",
   "21"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q11",
  "year": "2024 Set 1",
  "qno": 11,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be $f(x) = \\max\\{x, x^3\\}$. The set of all points where f(x) is NOT differentiable is",
  "exp": "$x$ and $x^3$ cross at $-1$, 0 and 1. At each crossing the max switches between functions with different slopes, which creates a corner.",
  "options": [
   "$\\{-1, 1, 2\\}$",
   "$\\{-2, -1, 1\\}$",
   "$\\{0, 1\\}$",
   "$\\{-1, 0, 1\\}$"
  ],
  "answer": 3
 },
 {
  "id": "2024set1-q12",
  "year": "2024 Set 1",
  "qno": 12,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "The product of all eigenvalues of the matrix $\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}$ is",
  "exp": "The product of the eigenvalues is the determinant. Row 3 − row 2 = row 2 − row 1, so the rows are dependent and det = **0**.",
  "options": [
   "−1",
   "0",
   "1",
   "2"
  ],
  "answer": 1
 },
 {
  "id": "2024set1-q13",
  "year": "2024 Set 1",
  "qno": 13,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "A system uses 5 bits for signed integers in 2's complement. Two integers are A = 01010 and B = 11010. Which operation will result in either an arithmetic overflow or underflow?",
  "exp": "A = 10 and B = −6, and the range is −16 to 15. A − B = 16 is out of range. The others give 4, −16 and −12, which all fit.",
  "options": [
   "A + B",
   "A − B",
   "B − A",
   "2 ∗ B"
  ],
  "answer": 1
 },
 {
  "id": "2024set1-q14",
  "year": "2024 Set 1",
  "qno": 14,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "A permutation is sampled uniformly at random from all permutations of $\\{1, 2, \\dots, n\\}$, $n \\ge 4$. Let X be the event that 1 occurs before 2, and Y the event that 3 occurs before 4. Which one is TRUE?",
  "exp": "The relative order of {1, 2} and of {3, 4} are unrelated. $P(X) = P(Y) = \\frac12$ and $P(X \\cap Y) = \\frac14$, so they are independent.",
  "options": [
   "The events X and Y are mutually exclusive",
   "The events X and Y are independent",
   "Either event X or Y must occur",
   "Event X is more likely than event Y"
  ],
  "answer": 1
 },
 {
  "id": "2024set1-q15",
  "year": "2024 Set 1",
  "qno": 15,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following statements is FALSE?",
  "exp": "With programmed I/O the CPU busy-waits on the device, which wastes cycles. Interrupt-driven I/O frees the CPU to do other work, so (C) is false.",
  "options": [
   "In the cycle stealing mode of DMA, one word of data is transferred between an I/O device and main memory in a stolen cycle",
   "For bulk data transfer, the burst mode of DMA has a higher throughput than the cycle stealing mode",
   "Programmed I/O mechanism has a better CPU utilization than the interrupt driven I/O mechanism",
   "The CPU can start executing an interrupt service routine faster with vectored interrupts than with non-vectored interrupts"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q16",
  "year": "2024 Set 1",
  "qno": 16,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "A browser opens a single TCP connection to fetch a webpage (an index page with embedded images), with all caches empty. Order these outgoing packets: (i) HTTP GET for the index page, (ii) DNS request for the server's name, (iii) HTTP GET for an image object, (iv) TCP SYN to the web server.",
  "exp": "Resolve the name, open the connection, fetch the index page, then fetch the images it references.",
  "options": [
   "(iv), (ii), (iii), (i)",
   "(ii), (iv), (iii), (i)",
   "(ii), (iv), (i), (iii)",
   "(iv), (ii), (i), (iii)"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q17",
  "year": "2024 Set 1",
  "qno": 17,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Given an integer array of size N, an algorithm checks whether it is sorted (ascending or descending) by making a single pass and comparing each element only with its adjacent elements. The worst-case time complexity of this algorithm is",
  "exp": "In the worst case (a sorted array) it must check all N − 1 adjacent pairs, so it is Θ(N).",
  "options": [
   "both O(N) and Ω(N)",
   "O(N) but not Ω(N)",
   "Ω(N) but not O(N)",
   "neither O(N) nor Ω(N)"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q18",
  "year": "2024 Set 1",
  "qno": 18,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint main(){\n    int a = 6;\n    int b = 0;\n    while(a < 10) {\n        a = a / 12 + 1;\n        a += b;\n    }\n    printf(\"%d\", a);\n    return 0;\n}\n```\nWhich one of the following statements is CORRECT?",
  "exp": "a becomes 6/12 + 1 = 1, and after that 1/12 + 1 = 1 forever. a never reaches 10.",
  "options": [
   "The program prints 9 as output",
   "The program prints 10 as output",
   "The program gets stuck in an infinite loop",
   "The program prints 6 as output"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q19",
  "year": "2024 Set 1",
  "qno": 19,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nvoid fX();\nint main(){\n    fX();\n    return 0;\n}\nvoid fX(){\n    char a;\n    if((a=getchar()) != '\\n')\n        fX();\n    if(a != '\\n')\n        putchar(a);\n}\n```\nThe input is 1234 followed by a newline. Which statement is CORRECT?",
  "exp": "Each call reads one character and recurses before printing it. The prints happen as the calls return, in reverse order: **4321**.",
  "options": [
   "The program will not terminate",
   "The program will terminate with no output",
   "The program will terminate with 4321 as output",
   "The program will terminate with 1234 as output"
  ],
  "answer": 2
 },
 {
  "id": "2024set1-q21",
  "year": "2024 Set 1",
  "qno": 21,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "In a B+ tree, the requirement of at least half-full (50%) node occupancy is relaxed for which one of the following cases?",
  "exp": "The root may hold as few as one key (two children). Every other node must be at least half full.",
  "options": [
   "Only the root node",
   "All leaf nodes",
   "All internal nodes",
   "Only the leftmost leaf node"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q22",
  "year": "2024 Set 1",
  "qno": 22,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements about a relation R in first normal form (1NF) is/are TRUE?",
  "exp": "1NF only requires atomic values. So composite (and multivalued) attributes are not allowed, but composite keys, foreign keys and several candidate keys are all fine.",
  "options": [
   "R can have a multi-attribute key",
   "R cannot have a foreign key",
   "R cannot have a composite attribute",
   "R cannot have more than one candidate key"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2024set1-q23",
  "year": "2024 Set 1",
  "qno": 23,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 1,
  "q": "Let $L_1, L_2$ be two regular languages and $L_3$ a language which is not regular. Which of the following statements is/are always TRUE?",
  "exp": "- **(A)** $L_1 \\cap \\overline{L_2} = \\phi$ only gives $L_1 \\subseteq L_2$, not equality.\n- **(B)** fails with $L_1 = \\Sigma^*$.\n- **(C)** is true: if $\\overline{L_3}$ were regular, then $L_3$ would be too.\n- **(D)** is true: regular languages are closed under complement and union.",
  "options": [
   "$L_1 = L_2$ if and only if $L_1 \\cap \\overline{L_2} = \\phi$",
   "$L_1 \\cup L_3$ is not regular",
   "$\\overline{L_3}$ is not regular",
   "$\\overline{L_1} \\cup \\overline{L_2}$ is regular"
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2024set1-q24",
  "year": "2024 Set 1",
  "qno": 24,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements about threads is/are TRUE?",
  "exp": "Threads share one address space, so one thread can overwrite another's data. User-level threads exist, file descriptors are shared, and each thread has its own stack.",
  "options": [
   "Threads can only be implemented in kernel space",
   "Each thread has its own file descriptor table for open files",
   "All the threads belonging to a process share a common stack",
   "Threads belonging to a process are by default not protected from each other"
  ],
  "answer": [
   3
  ]
 },
 {
  "id": "2024set1-q25",
  "year": "2024 Set 1",
  "qno": 25,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following process state transitions is/are NOT possible?",
  "exp": "A waiting process must go to ready first. A ready process isn't running, so it can't start waiting for I/O.",
  "options": [
   "Running to Ready",
   "Waiting to Running",
   "Ready to Waiting",
   "Running to Terminated"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set1-q26",
  "year": "2024 Set 1",
  "qno": 26,
  "subject": "Compiler Design",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following is/are Bottom-Up Parser(s)?",
  "exp": "Shift-reduce and LR parsers build the tree from the leaves up. Predictive and LL(1) parsers are top-down.",
  "options": [
   "Shift-reduce Parser",
   "Predictive Parser",
   "LL(1) Parser",
   "LR Parser"
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2024set1-q27",
  "year": "2024 Set 1",
  "qno": 27,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 1,
  "q": "Let A and B be events with $P(A) = 0.3$, $P(B) = 0.5$ and $P(A \\cap B) = 0.1$. Which of the following is/are TRUE?",
  "exp": "- $P(A)P(B) = 0.15 \\ne 0.1$, so A and B are not independent.\n- $P(A \\cup B) = 0.3 + 0.5 - 0.1 = 0.7$.\n- $P(A \\cap B^c) = 0.3 - 0.1 = 0.2$.\n- $P(A^c \\cap B^c) = 1 - 0.7 = 0.3$.",
  "options": [
   "The two events A and B are independent",
   "$P(A \\cup B) = 0.7$",
   "$P(A \\cap B^c) = 0.2$",
   "$P(A^c \\cap B^c) = 0.4$"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set1-q28",
  "year": "2024 Set 1",
  "qno": 28,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 1,
  "q": "In a circuit, signal X goes directly into one input of an AND gate, and through a NOT gate into the other input; the AND output is Y. Gates may have propagation delays; wires have none. Which statements are CORRECT?",
  "exp": "Ideally $Y = X \\cdot \\overline X = 0$. When X rises, the NOT output still shows the old 1 for a moment, so both AND inputs are 1 and Y glitches high briefly.",
  "options": [
   "With no propagation delays, the output Y is always logic Zero",
   "With no propagation delays, the output Y is always logic One",
   "With propagation delays, the output Y can have a transient logic One after X transitions from logic Zero to logic One",
   "With propagation delays, the output Y can have a transient logic Zero after X transitions from logic One to logic Zero"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2024set1-q29",
  "year": "2024 Set 1",
  "qno": 29,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "TCP client P establishes a connection to TCP server Q. Let $N_P$ be the sequence number in the SYN from P, and $N_Q$ the acknowledgement number in the SYN-ACK from Q. Which statements are CORRECT?",
  "exp": "The initial sequence number is random. A SYN uses up one sequence number, so the ACK is ISN + 1.",
  "options": [
   "The sequence number $N_P$ is chosen randomly by P",
   "The sequence number $N_P$ is always 0 for a new connection",
   "The acknowledgement number $N_Q$ is equal to $N_P$",
   "The acknowledgement number $N_Q$ is equal to $N_P + 1$"
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2024set1-q30",
  "year": "2024 Set 1",
  "qno": 30,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 1,
  "q": "Consider a 5-stage pipeline (IF, ID, EX, MEM, WB). Which statements about forwarding are CORRECT?",
  "exp": "Forwarding sends a result straight to a later instruction that needs it. It can't remove every stall (a load followed by a dependent instruction still stalls), and it needs extra multiplexers and wiring.",
  "options": [
   "In a pipelined execution, forwarding means the result from a source stage of an earlier instruction is passed on to the destination stage of a later instruction",
   "In forwarding, data from the output of the MEM stage can be passed on to the input of the EX stage of the next instruction",
   "Forwarding cannot prevent all pipeline stalls",
   "Forwarding does not require any extra hardware to retrieve the data from the pipeline stages"
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2024set1-q31",
  "year": "2024 Set 1",
  "qno": 31,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following fields is/are modified in the IP header of a packet going out of a NAT device from an internal network to an external network?",
  "exp": "NAT replaces the private source IP with its public IP, so the header checksum must be recomputed. The destination and length stay the same.",
  "options": [
   "Source IP",
   "Destination IP",
   "Header Checksum",
   "Total Length"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2024set1-q32",
  "year": "2024 Set 1",
  "qno": 32,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let A and B be non-empty finite sets such that there exist one-to-one and onto functions (i) from A to B and (ii) from $A \\times A$ to $A \\cup B$. The number of possible values of |A| is ______.",
  "exp": "Let $|A| = |B| = n$. Then $n^2 = |A \\cup B| \\le 2n$, so $n \\le 2$.\n- n = 1 works with A = B.\n- n = 2 works with A and B disjoint (4 elements in the union).\n\nSo **2** values.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2024set1-q33",
  "year": "2024 Set 1",
  "qno": 33,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Operator precedence and associativity:\n\n| Operator | Precedence | Associativity |\n|---|---|---|\n| + | Highest | Left |\n| − | High | Right |\n| ∗ | Medium | Right |\n| / | Low | Right |\n\nThe value of the expression 3 + 1 + 5 ∗ 2 / 7 + 2 − 4 − 7 − 6 / 2 is ______.",
  "exp": "- **+ first:** 9 ∗ 2 / 9 − 4 − 7 − 6 / 2\n- **− (right-assoc.):** 9 − (4 − (7 − 6)) = 6, giving 9 ∗ 2 / 6 / 2\n- **∗:** 18 / 6 / 2\n- **/ (right-assoc.):** 18 / (6 / 2) = **6**",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2024set1-q34",
  "year": "2024 Set 1",
  "qno": 34,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The number of spanning trees in a complete graph of 4 vertices labelled A, B, C, and D is ______.",
  "exp": "By Cayley's formula, $n^{n-2} = 4^2 = 16$.",
  "answer": [
   16,
   16
  ]
 },
 {
  "id": "2024set1-q35",
  "year": "2024 Set 1",
  "qno": 35,
  "subject": "Databases",
  "type": "NAT",
  "marks": 1,
  "q": "Consider R(A, B) = {(10, 20), (20, 30), (30, 40), (30, 50), (50, 95)} and S(A, C) = {(10, 90), (30, 45), (40, 80)}. The number of tuples in $\\sigma_{B<C}(R \\bowtie_{R.A = S.A} S)$ is ______.",
  "exp": "The join gives (10, 20, 90), (30, 40, 45) and (30, 50, 45). B < C holds for the first two only: **2**.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2024set1-q36",
  "year": "2024 Set 1",
  "qno": 36,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "On a path P—Q—R, node P sends a file of $10^6$ bytes to R in chunks of $10^3$ bytes, back to back. Each link has bandwidth $10^6$ bits/sec and negligible propagation latency. Router Q forwards each packet immediately and can receive and transmit simultaneously. If P starts at t = 0, at what time (in seconds, 3 decimals) does R receive all the chunks?",
  "exp": "Each chunk takes 8 ms on a link. P finishes sending 1000 chunks at 8.000 s, and the last chunk then needs one more 8 ms hop to R: **8.008 s**.",
  "options": [
   "8.000",
   "8.008",
   "15.992",
   "16.000"
  ],
  "answer": 1
 },
 {
  "id": "2024set1-q37",
  "year": "2024 Set 1",
  "qno": 37,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the syntax-directed definition:\n$S \\to DHTU$ { S.val = D.val + H.val + T.val + U.val }\n$D \\to \\text{\"M\"}D_1$ { D.val = 5 + D₁.val };  $D \\to \\epsilon$ { D.val = −5 }\n$H \\to \\text{\"L\"}H_1$ { H.val = 5 ∗ 10 + H₁.val };  $H \\to \\epsilon$ { H.val = −10 }\n$T \\to \\text{\"C\"}T_1$ { T.val = 5 ∗ 100 + T₁.val };  $T \\to \\epsilon$ { T.val = −5 }\n$U \\to \\text{\"K\"}$ { U.val = 5 }\nGiven \"MMLK\" as the input, what is S.val?",
  "exp": "D(\"MM\") = 5 + 5 − 5 = 5. H(\"L\") = 50 − 10 = 40. T(ε) = −5. U = 5. Total 5 + 40 − 5 + 5 = **45**.",
  "options": [
   "45",
   "50",
   "55",
   "65"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q38",
  "year": "2024 Set 1",
  "qno": 38,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Grammar G with start symbol S has three incomplete productions (1), (2), (3):\n$S \\to daT \\mid (1)$\n$T \\to aS \\mid bT \\mid (2)$\n$R \\to (3) \\mid \\epsilon$\nTerminals are {a, b, c, d, f}. FIRST(S) = {c, d, f}, FIRST(T) = {a, b, ε}, FIRST(R) = {c, ε}; FOLLOW(S) = FOLLOW(T) = {c, f, ＄}, FOLLOW(R) = {f}. Which option correctly fills in the productions?",
  "exp": "- ε ∈ FIRST(T) needs $T \\to \\epsilon$.\n- FIRST(S) containing c and f needs $S \\to Rf$.\n- FOLLOW(R) = {f} and FOLLOW(T) containing c and f fit $R \\to cTR$, since T is then followed by R (giving c) or by f.",
  "options": [
   "(1) $S \\to Rf$ (2) $T \\to \\epsilon$ (3) $R \\to cTR$",
   "(1) $S \\to fR$ (2) $T \\to \\epsilon$ (3) $R \\to cTR$",
   "(1) $S \\to fR$ (2) $T \\to cT$ (3) $R \\to cR$",
   "(1) $S \\to Rf$ (2) $T \\to cT$ (3) $R \\to cR$"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q39",
  "year": "2024 Set 1",
  "qno": 39,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following pseudo-code.\n```\nL1:  t1 = -1\nL2:  t2 = 0\nL3:  t3 = 0\nL4:  t4 = 4 * t3\nL5:  t5 = 4 * t2\nL6:  t6 = t5 * M\nL7:  t7 = t4 + t6\nL8:  t8 = a[t7]\nL9:  if t8 <= max goto L11\nL10: t1 = t8\nL11: t3 = t3 + 1\nL12: if t3 < M goto L4\nL13: t2 = t2 + 1\nL14: if t2 < N goto L3\nL15: max = t1\n```\nWhich option correctly gives the number of basic blocks and the number of instructions in the largest basic block?",
  "exp": "Leaders are L1, the jump targets (L3, L4, L11) and the instructions right after jumps (L10, L13, L15): 7 blocks. The largest is L4–L9, with **6** instructions.",
  "options": [
   "6 and 6",
   "6 and 7",
   "7 and 7",
   "7 and 6"
  ],
  "answer": 3
 },
 {
  "id": "2024set1-q40",
  "year": "2024 Set 1",
  "qno": 40,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Two threads update shared variables a and b, initially a = b = 1. Each statement runs atomically, but context switches can happen between statements.\n```\nT1:  a = a + 1;      T2:  b = 2 * b;\n     b = b + 1;           a = 2 * a;\n```\nWhich option lists all possible combinations of (a, b) after both finish?",
  "exp": "- T1 then T2 gives (4, 4).\n- T2 then T1 gives (3, 3).\n- Any interleaving where T1's add to a happens before T2's doubling of a, and T2's doubling of b happens before T1's add to b, gives (4, 3).\n\n(3, 4) would need each thread's second statement to run before the other's first, which is impossible.",
  "options": [
   "(a = 4, b = 4); (a = 3, b = 3); (a = 4, b = 3)",
   "(a = 3, b = 4); (a = 4, b = 3); (a = 3, b = 3)",
   "(a = 4, b = 4); (a = 4, b = 3); (a = 3, b = 4)",
   "(a = 2, b = 2); (a = 2, b = 3); (a = 3, b = 4)"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q41",
  "year": "2024 Set 1",
  "qno": 41,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "An array [82, 101, 90, 11, 111, 75, 33, 131, 44, 93] is heapified (into a max-heap). Which option represents the first three elements in the heapified array?",
  "exp": "Bottom-up heapify (sift down from the last internal node to the root) gives 131, 111, 90, … at the top.",
  "options": [
   "82, 90, 101",
   "82, 11, 93",
   "131, 11, 93",
   "131, 111, 90"
  ],
  "answer": 3
 },
 {
  "id": "2024set1-q42",
  "year": "2024 Set 1",
  "qno": 42,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider $T(n) = \\sqrt n\\,T(\\sqrt n) + n$ for $n > 1$, and $T(1) = 1$. Which option is CORRECT?",
  "exp": "Divide by n: $\\frac{T(n)}{n} = \\frac{T(\\sqrt n)}{\\sqrt n} + 1$. Square-rooting $\\log\\log n$ times gets to a constant, so $T(n) = \\Theta(n\\log\\log n)$.",
  "options": [
   "$T(n) = \\Theta(n\\log\\log n)$",
   "$T(n) = \\Theta(n\\log n)$",
   "$T(n) = \\Theta(n^2\\log n)$",
   "$T(n) = \\Theta(n^2\\log\\log n)$"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q43",
  "year": "2024 Set 1",
  "qno": 43,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider a binary min-heap containing 105 distinct elements. Let k be the index (in the underlying array) of the maximum element stored in the heap. The number of possible values of k is",
  "exp": "The maximum of a min-heap must be at a leaf, and any leaf is possible. 105 nodes have 105 − ⌊105/2⌋ = **53** leaves.",
  "options": [
   "53",
   "52",
   "27",
   "1"
  ],
  "answer": 0
 },
 {
  "id": "2024set1-q44",
  "year": "2024 Set 1",
  "qno": 44,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 2,
  "q": "The symbol → indicates functional dependency. Which of the following options is/are TRUE?",
  "exp": "B is decomposition, C is pseudo-transitivity and D is transitivity. A is false: you can't drop part of the left-hand side.",
  "options": [
   "(X, Y) → (Z, W) implies X → (Z, W)",
   "(X, Y) → (Z, W) implies (X, Y) → Z",
   "((X, Y) → Z and W → Y) implies (X, W) → Z",
   "(X → Y and Y → Z) implies X → Z"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2024set1-q45",
  "year": "2024 Set 1",
  "qno": 45,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 2,
  "q": "Let G be a directed graph and T a DFS spanning tree of G rooted at v. Suppose T is also a BFS tree of G rooted at v. Which statements are TRUE for every such G and T?",
  "exp": "A forward edge u → w (w at least 2 levels below u) would let BFS reach w at depth(u) + 1, so T couldn't be a BFS tree. Back edges are always possible (e.g. an edge back to the root).",
  "options": [
   "There are no back-edges in G with respect to the tree T",
   "There are no cross-edges in G with respect to the tree T",
   "There are no forward-edges in G with respect to the tree T",
   "The only edges in G are the edges in T"
  ],
  "answer": [
   2
  ]
 },
 {
  "id": "2024set1-q46",
  "year": "2024 Set 1",
  "qno": 46,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the schedule $S: r_1(z); w_1(z); r_2(x); r_3(y); w_3(y); r_2(y); w_2(x); w_2(y)$. Which of the following serial schedules is/are conflict equivalent to S?",
  "exp": "The only conflicts are on y: $w_3(y)$ before $r_2(y)$ and $w_2(y)$, so $T_3 \\to T_2$. T1 conflicts with no one, so it can go anywhere.",
  "options": [
   "$T_1T_2T_3$",
   "$T_1T_3T_2$",
   "$T_3T_2T_1$",
   "$T_3T_1T_2$"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2024set1-q47",
  "year": "2024 Set 1",
  "qno": 47,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider $F(X, Y, Z) = \\sum(3, 5, 6, 7)$. Which statements are CORRECT?",
  "exp": "The maxterms are the remaining minterms {0, 1, 2, 4}. F is 1 when at least two inputs are 1 (the majority function), which depends on all three inputs.",
  "options": [
   "$F(X, Y, Z) = \\Pi(0, 1, 2, 4)$",
   "$F(X, Y, Z) = XY + YZ + XZ$",
   "F(X, Y, Z) is independent of input Y",
   "F(X, Y, Z) is independent of input X"
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2024set1-q48",
  "year": "2024 Set 1",
  "qno": 48,
  "subject": "Programming & DS",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the following C function definition.\n```c\nint f(int x, int y) {\n    for (int i=0; i<y; i++) {\n        x = x + x + y;\n    }\n    return x;\n}\n```\nWhich statements are TRUE?",
  "exp": "Each step does $x \\to 2x + y$, so after y steps $x = 2^y(x_0 + y) - y$. (20, 10) gives 30710, which is between $2^{10}$ and $2^{20}$. (20, 20) and (10, 20) are about $40 \\cdot 2^{20}$ and $30 \\cdot 2^{20}$.",
  "options": [
   "If the inputs are x=20, y=10, then the return value is greater than $2^{20}$",
   "If the inputs are x=20, y=20, then the return value is greater than $2^{20}$",
   "If the inputs are x=20, y=10, then the return value is less than $2^{10}$",
   "If the inputs are x=10, y=20, then the return value is greater than $2^{20}$"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2024set1-q49",
  "year": "2024 Set 1",
  "qno": 49,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Let A be any $n \\times m$ matrix with $m > n$. Which statements are TRUE about the system $Ax = 0$?",
  "exp": "The rank is at most n, so the null space has dimension $m - \\text{rank} \\ge m - n$. That makes A true. B needs the dimension to be exactly $m - n$, which fails if the rank is less than n.",
  "options": [
   "There exist at least $m - n$ linearly independent solutions to this system",
   "There exist $m - n$ linearly independent vectors such that every solution is a linear combination of these vectors",
   "There exists a non-zero solution in which at least $m - n$ variables are 0",
   "There exists a solution in which at least n variables are non-zero"
  ],
  "answer": [
   0
  ]
 },
 {
  "id": "2024set1-q51",
  "year": "2024 Set 1",
  "qno": 51,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Let G be any graph with n vertices and chromatic number k. Which statements are always TRUE?",
  "exp": "Some colour class has at least n/k vertices, and a colour class is an independent set. In an optimal colouring every pair of colours must share an edge, otherwise they could be merged, which gives at least k(k − 1)/2 edges. A fails for odd cycles: C₅ needs 3 colours but has no triangle.",
  "options": [
   "G contains a complete subgraph with k vertices",
   "G contains an independent set of size at least n/k",
   "G contains at least k(k − 1)/2 edges",
   "G contains a vertex of degree at least k"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set1-q52",
  "year": "2024 Set 1",
  "qno": 52,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the operators ◊ and □ defined by a ◊ b = a + 2b and a □ b = ab, for positive integers. Which statements are TRUE?",
  "exp": "(a◊b)◊c = a + 2b + 2c but a◊(b◊c) = a + 2b + 4c, so ◊ is not associative. Multiplication is associative, and a(b + 2c) = ab + 2ac = (a□b)◊(a□c), so □ distributes over ◊.",
  "options": [
   "Operator ◊ obeys the associative law",
   "Operator □ obeys the associative law",
   "Operator ◊ over the operator □ obeys the distributive law",
   "Operator □ over the operator ◊ obeys the distributive law"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2024set1-q53",
  "year": "2024 Set 1",
  "qno": 53,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider two set-associative caches using LRU: WBC uses write back and WTC uses write through. Which statements are TRUE?",
  "exp": "Write-through keeps memory current, so it never needs a write back. In write-back, a write hit sets the dirty bit, and a read miss can evict a dirty block.",
  "options": [
   "A read miss in WBC never evicts a dirty block",
   "A read miss in WTC never triggers a write back operation of a cache block to main memory",
   "A write hit in WBC can modify the value of the dirty bit of a cache block",
   "A write miss in WTC always writes the victim cache block to main memory before loading the missed block to the cache"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2024set1-q54",
  "year": "2024 Set 1",
  "qno": 54,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Consider a 512 GB hard disk with 32 storage surfaces. There are 4096 sectors per track and each sector holds 1024 bytes of data. The number of cylinders in the hard disk is ______.",
  "exp": "One cylinder holds $32 \\times 4096 \\times 1024 = 2^{27}$ bytes. $2^{39}/2^{27} = 2^{12} = 4096$.",
  "answer": [
   4096,
   4096
  ]
 },
 {
  "id": "2024set1-q55",
  "year": "2024 Set 1",
  "qno": 55,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A program's baseline execution time on a single core is 100 ns. Code taking 90% of the time can be fully parallelized. Each additional core adds 10 ns of overhead. All cores run their share of the parallel code for an equal time. The number of cores that minimizes the execution time is ______.",
  "exp": "With k cores, time $= 10 + \\frac{90}{k} + 10(k - 1)$. k = 2 gives 65, k = 3 gives 60, k = 4 gives 62.5. The minimum is at **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2024set1-q56",
  "year": "2024 Set 1",
  "qno": 56,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A program has 25% load/store instructions. The ideal CPI without memory stalls is 2. The instruction cache miss rate is 2% and the data cache miss rate is 8%, with a miss penalty of 100 cycles. The speedup (to two decimal places) achieved with a perfect cache is ______.",
  "exp": "Real CPI = 2 + 0.02 × 100 + 0.25 × 0.08 × 100 = 2 + 2 + 2 = 6. Speedup = 6 / 2 = **3.00**.",
  "answer": [
   3.0,
   3.0
  ]
 },
 {
  "id": "2024set1-q57",
  "year": "2024 Set 1",
  "qno": 57,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following code using fork() and wait(), where all system calls succeed.\n```c\nint x = 3;\nwhile(x > 0) {\n    fork();\n    printf(\"hello\");\n    wait(NULL);\n    x--;\n}\n```\nThe total number of times printf is executed is ______.",
  "exp": "Every process forks once per iteration, doubling the count, and every process then prints. Iterations with 2, 4 and 8 processes give 2 + 4 + 8 = **14**.",
  "answer": [
   14,
   14
  ]
 },
 {
  "id": "2024set1-q58",
  "year": "2024 Set 1",
  "qno": 58,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A router's forwarding table:\n\n| Prefix | Next hop |\n|---|---|\n| 10.1.1.0/24 | R1 |\n| 10.1.1.128/25 | R2 |\n| 10.1.1.64/26 | R3 |\n| 10.1.1.192/26 | R4 |\n\nIt forwards 20 packets each to hosts 10.1.1.16, 10.1.1.72, 10.1.1.132, 10.1.1.191 and 10.1.1.205. The number of packets forwarded via R2 is ______.",
  "exp": "Longest prefix match: .16 → R1, .72 → R3, .132 → R2, .191 → R2 (inside .128/25, outside .192/26), .205 → R4. Two hosts × 20 = **40**.",
  "answer": [
   40,
   40
  ]
 },
 {
  "id": "2024set1-q59",
  "year": "2024 Set 1",
  "qno": 59,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Let G be a context-free grammar in Chomsky Normal Form over {a, b, c} with 10 variables. The string $w = a^{30}b^{30}c^{30}$ is derivable from S. The number of steps (rule applications) in the derivation is ______.",
  "exp": "In CNF, a string of length n takes $n - 1$ binary rules plus n terminal rules: $2n - 1 = 2(90) - 1 = 179$.",
  "answer": [
   179,
   179
  ]
 },
 {
  "id": "2024set1-q60",
  "year": "2024 Set 1",
  "qno": 60,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "The DFS forest of an undirected graph G with 100 vertices has 40 edges. The number of connected components in G is ______.",
  "exp": "A forest with V vertices and E edges has V − E trees, one per component: 100 − 40 = **60**.",
  "answer": [
   60,
   60
  ]
 },
 {
  "id": "2024set1-q61",
  "year": "2024 Set 1",
  "qno": 61,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Consider $r = 0^* + 1^*$ and $s = 01^* + 10^*$ over {0, 1}. The total number of strings of length at most 5 that are in neither r nor s is ______.",
  "exp": "There are 63 strings of length 0–5.\n- r has the empty string plus 2 strings of each length 1–5: 11.\n- s has 2 strings of each length 1–5: 10, but the length-1 strings 0 and 1 are already in r.\n\nUnion = 11 + 10 − 2 = 19, so 63 − 19 = **44**.",
  "answer": [
   44,
   44
  ]
 },
 {
  "id": "2024set1-q62",
  "year": "2024 Set 1",
  "qno": 62,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A memory management system uses a page size of 2 KB, and both physical and virtual addresses start from 0. Pages 0, 1, 2 and 3 are stored in page frames 1, 3, 2 and 0, respectively. The physical address (decimal) corresponding to virtual address 2500 is ______.",
  "exp": "2500 = page 1 (2048–4095), offset 452. Page 1 is in frame 3: 3 × 2048 + 452 = **6596**.",
  "answer": [
   6596,
   6596
  ]
 },
 {
  "id": "2024set1-q63",
  "year": "2024 Set 1",
  "qno": 63,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "A bag contains 10 red balls and 15 blue balls. Two balls are drawn randomly without replacement. Given that the first ball drawn is red, the probability (to 3 decimal places) that both balls drawn are red is ______.",
  "exp": "After one red ball is drawn, 9 red remain out of 24: 9 / 24 = **0.375**.",
  "answer": [
   0.37,
   0.38
  ]
 },
 {
  "id": "2024set1-q64",
  "year": "2024 Set 1",
  "qno": 64,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 2,
  "q": "Three 2-to-1 multiplexers: M1 has inputs X1 (sel 0) and X2 (sel 1) with select A, giving Q1. M2 has inputs X3 and X4 with select B, giving Q2. M3 has inputs Q1 (sel 0) and Q2 (sel 1) with select C, giving output Y. For X1 = 1, X2 = 1, X3 = 0 and X4 = 0, the number of combinations of A, B, C that give Y = 1 is ______.",
  "exp": "Q1 = 1 whatever A is, and Q2 = 0 whatever B is. So Y = 1 exactly when C = 0, with A and B free: **4** combinations.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2024set1-q65",
  "year": "2024 Set 1",
  "qno": 65,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "An IP datagram of 1420 bytes (including a 20-byte header) goes from a sender to a receiver over two links with a router between them. The first link has MTU 542 bytes and the second link has MTU 360 bytes. The number of fragments delivered at the receiver is ______.",
  "exp": "- **Link 1:** each fragment carries 520 bytes of data (≤ 522 and a multiple of 8), so the 1400 bytes become 520 + 520 + 360.\n- **Link 2:** each fragment carries at most 336 bytes. 520 → 336 + 184, 520 → 336 + 184, and 360 → 336 + 24.\n\nTotal **6** fragments.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2023-q1",
  "year": "2023",
  "qno": 1,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "We reached the station late, and _______ missed the train.",
  "exp": "*Nearly missed* means we almost missed it. The other words don't fit the meaning or the grammar.",
  "options": [
   "near",
   "nearly",
   "utterly",
   "mostly"
  ],
  "answer": 1
 },
 {
  "id": "2023-q3",
  "year": "2023",
  "qno": 3,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A series of natural numbers $F_1, F_2, F_3, \\dots$ obeys $F_{n+1} = F_n + F_{n-1}$ for all $n \\ge 2$. If $F_6 = 37$ and $F_7 = 60$, what is $F_1$?",
  "exp": "Go backwards using $F_{n-1} = F_{n+1} - F_n$:\n$F_5 = 60 - 37 = 23$, $F_4 = 37 - 23 = 14$, $F_3 = 23 - 14 = 9$, $F_2 = 14 - 9 = 5$, $F_1 = 9 - 5 = 4$.",
  "options": [
   "4",
   "5",
   "8",
   "9"
  ],
  "answer": 0
 },
 {
  "id": "2023-q4",
  "year": "2023",
  "qno": 4,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A survey for a certain year found that 90% of pregnant women received medical care at least once before giving birth. Of these women, 60% received medical care from doctors, while 40% received medical care from other healthcare providers.\n\nWhich one of the following statements can be inferred with certainty?",
  "exp": "$60\\%$ of $90\\% = 54\\%$ of all pregnant women saw a doctor at least once, which is more than half.",
  "options": [
   "More than half of the pregnant women received medical care at least once from a doctor.",
   "Less than half of the pregnant women received medical care at least once from a doctor.",
   "More than half of the pregnant women received medical care at most once from a doctor.",
   "Less than half of the pregnant women received medical care at most once from a doctor."
  ],
  "answer": 0
 },
 {
  "id": "2023-q5",
  "year": "2023",
  "qno": 5,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Looking at the surface of a smooth 3-dimensional object from the outside, which one of the following options is TRUE?",
  "exp": "A smooth object (like a peanut shape) can bulge out in some places and curve in at others. Nothing forces it to be all convex or all concave, and *smooth* rules out edges.",
  "options": [
   "The surface of the object must be concave everywhere.",
   "The surface of the object must be convex everywhere.",
   "The surface of the object may be concave in some places and convex in other places.",
   "The object can have edges, but no corners."
  ],
  "answer": 2
 },
 {
  "id": "2023-q6",
  "year": "2023",
  "qno": 6,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "The country of Zombieland is in distress since more than 75% of its working population is suffering from serious health issues. Studies conducted by competent health experts concluded that a complete lack of physical exercise among its working population was one of the leading causes of their health issues. As one of the measures to address the problem, the Government of Zombieland has decided to provide monetary incentives to those who ride bicycles to work.\n\nBased only on the information provided above, which one of the following statements can be logically inferred with certainty?",
  "exp": "The government is rewarding cycling to fix a problem caused by lack of exercise, so it must believe cycling is exercise. The other options claim things the passage never says.",
  "options": [
   "All the working population of Zombieland will henceforth ride bicycles to work.",
   "Riding bicycles will ensure that all of the working population of Zombieland is free of health issues.",
   "The health experts suggested to the Government of Zombieland to declare riding bicycles as mandatory.",
   "The Government of Zombieland believes that riding bicycles is a form of physical exercise."
  ],
  "answer": 3
 },
 {
  "id": "2023-q7",
  "year": "2023",
  "qno": 7,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider two functions of time $t$: $f(t) = 0.01t^2$ and $g(t) = 4t$, where $0 < t < \\infty$.\n\n(i) For some $t > 0$, $g(t) > f(t)$.\n(ii) There exists a $T$ such that $f(t) > g(t)$ for all $t > T$.\n\nWhich one of the following options is TRUE?",
  "exp": "$f(t) = g(t)$ when $0.01t^2 = 4t$, i.e. $t = 400$.\n- For $0 < t < 400$, $g > f$, so (i) is true (e.g. $t = 1$).\n- For $t > 400$, $f > g$, so (ii) is true with $T = 400$.",
  "options": [
   "only (i) is correct",
   "only (ii) is correct",
   "both (i) and (ii) are correct",
   "neither (i) nor (ii) is correct"
  ],
  "answer": 2
 },
 {
  "id": "2023-q8",
  "year": "2023",
  "qno": 8,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following sentence sequences creates a coherent narrative?\n\n(i) Once on the terrace, on her way to her small room in the corner, she notices the man right away.\n(ii) She begins to pant by the time she has climbed all the stairs.\n(iii) Mina has bought vegetables and rice at the market, so her bags are heavy.\n(iv) He was leaning against the parapet, watching the traffic below.",
  "exp": "(iii) introduces Mina and her heavy bags, (ii) she climbs the stairs, (i) she reaches the terrace and sees a man, and (iv) describes that man.",
  "options": [
   "(i), (ii), (iv), (iii)",
   "(ii), (iii), (i), (iv)",
   "(iv), (ii), (i), (iii)",
   "(iii), (ii), (i), (iv)"
  ],
  "answer": 3
 },
 {
  "id": "2023-q9",
  "year": "2023",
  "qno": 9,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "$f(x)$ and $g(y)$ are functions of $x$ and $y$ respectively, and $f(x) = g(y)$ for all real values of $x$ and $y$. Which one of the following is necessarily TRUE for all $x$ and $y$?",
  "exp": "Fix $y$ and change $x$: $f(x)$ always equals the same number $g(y)$, so $f$ is constant. Likewise $g$ is constant, and the two constants are equal. They need not be zero.",
  "options": [
   "$f(x) = 0$ and $g(y) = 0$",
   "$f(x) = g(y) = \\text{constant}$",
   "$f(x) \\ne \\text{constant}$ and $g(y) \\ne \\text{constant}$",
   "$f(x) + g(y) = f(x) - g(y)$"
  ],
  "answer": 1
 },
 {
  "id": "2023-q11",
  "year": "2023",
  "qno": 11,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements regarding the front-end and back-end of a compiler.\nS1: The front-end includes phases that are independent of the target hardware.\nS2: The back-end includes phases that are specific to the target hardware.\nS3: The back-end includes phases that are specific to the programming language used in the source code.\n\nIdentify the CORRECT option.",
  "exp": "The front-end (lexing, parsing, semantic analysis) depends on the source language, not the machine. The back-end (code generation, machine-level optimisation) depends on the target machine, not the source language. So S3 is false.",
  "options": [
   "Only S1 is TRUE.",
   "Only S1 and S2 are TRUE.",
   "S1, S2, and S3 are all TRUE.",
   "Only S1 and S3 are TRUE."
  ],
  "answer": 1
 },
 {
  "id": "2023-q12",
  "year": "2023",
  "qno": 12,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following sequences when stored in an array at locations A[1], ..., A[10] forms a max-heap?",
  "exp": "Check that every A[i] ≥ its children A[2i] and A[2i+1].\n- (A): A[3] = 10 < A[6] = 14 ✗\n- (C): A[5] = 13 < A[10] = 15 ✗\n- (D): A[4] = 1 < A[8] = 12 ✗\n- (B): 23 ≥ 17, 14; 17 ≥ 7, 13; 14 ≥ 10, 1; 7 ≥ 5, 6; 13 ≥ 12 ✓",
  "options": [
   "23, 17, 10, 6, 13, 14, 1, 5, 7, 12",
   "23, 17, 14, 7, 13, 10, 1, 5, 6, 12",
   "23, 17, 14, 6, 13, 10, 1, 5, 7, 15",
   "23, 14, 17, 1, 10, 13, 16, 12, 7, 5"
  ],
  "answer": 1
 },
 {
  "id": "2023-q13",
  "year": "2023",
  "qno": 13,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Let SLLdel be a function that deletes a node in a singly-linked list given a pointer to the node and a pointer to the head of the list. Similarly, let DLLdel be another function that deletes a node in a doubly-linked list given a pointer to the node and a pointer to the head of the list. Let n denote the number of nodes in each list. Which one of the following is TRUE about the worst-case time complexity of SLLdel and DLLdel?",
  "exp": "To unlink a node you need its predecessor. A singly-linked list must walk from the head to find it, which is O(n). A doubly-linked node has a `prev` pointer, so deletion is O(1).",
  "options": [
   "SLLdel is O(1) and DLLdel is O(n)",
   "Both SLLdel and DLLdel are O(log(n))",
   "Both SLLdel and DLLdel are O(1)",
   "SLLdel is O(n) and DLLdel is O(1)"
  ],
  "answer": 3
 },
 {
  "id": "2023-q15",
  "year": "2023",
  "qno": 15,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "The Lucas sequence is defined by $L_n = L_{n-1} + L_{n-2}$ for $n \\ge 3$, with $L_1 = 1$ and $L_2 = 3$. Which one of the options is TRUE?",
  "exp": "The roots of $x^2 = x + 1$ are $\\varphi = \\frac{1+\\sqrt5}{2}$ and $\\psi = \\frac{1-\\sqrt5}{2}$, so $L_n = a\\varphi^n + b\\psi^n$.\nCheck option A with $a = b = 1$: $\\varphi + \\psi = 1 = L_1$ and $\\varphi^2 + \\psi^2 = (\\varphi+\\psi)^2 - 2\\varphi\\psi = 1 + 2 = 3 = L_2$. ✓",
  "options": [
   "$L_n = \\left(\\frac{1+\\sqrt5}{2}\\right)^n + \\left(\\frac{1-\\sqrt5}{2}\\right)^n$",
   "$L_n = \\left(\\frac{1+\\sqrt5}{2}\\right)^n - \\left(\\frac{1-\\sqrt5}{3}\\right)^n$",
   "$L_n = \\left(\\frac{1+\\sqrt5}{2}\\right)^n + \\left(\\frac{1-\\sqrt5}{3}\\right)^n$",
   "$L_n = \\left(\\frac{1+\\sqrt5}{2}\\right)^n - \\left(\\frac{1-\\sqrt5}{2}\\right)^n$"
  ],
  "answer": 0
 },
 {
  "id": "2023-q16",
  "year": "2023",
  "qno": 16,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the options given below refers to the degree (or arity) of a relation in relational database systems?",
  "exp": "Degree (arity) is the number of attributes, i.e. columns. The number of tuples (rows) is called the cardinality.",
  "options": [
   "Number of attributes of its relation schema.",
   "Number of tuples stored in the relation.",
   "Number of entries in the relation.",
   "Number of distinct domains of its relation schema."
  ],
  "answer": 0
 },
 {
  "id": "2023-q17",
  "year": "2023",
  "qno": 17,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Two hosts are connected by a point-to-point link and use the Stop-and-Wait protocol for reliable data transfer. In which one of the following scenarios is the utilization of the link the lowest?",
  "exp": "Utilisation $= \\dfrac{1}{1 + 2a}$ with $a = T_p / T_t$.\nA longer link increases propagation delay $T_p$. A higher rate decreases transmission time $T_t$. Both make $a$ large, so utilisation is lowest.",
  "options": [
   "Longer link length and lower transmission rate",
   "Longer link length and higher transmission rate",
   "Shorter link length and lower transmission rate",
   "Shorter link length and higher transmission rate"
  ],
  "answer": 1
 },
 {
  "id": "2023-q18",
  "year": "2023",
  "qno": 18,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let\n$A = \\begin{pmatrix}1&2&3&4\\\\4&1&2&3\\\\3&4&1&2\\\\2&3&4&1\\end{pmatrix}$ and $B = \\begin{pmatrix}3&4&1&2\\\\4&1&2&3\\\\1&2&3&4\\\\2&3&4&1\\end{pmatrix}$.\n\nWhich one of the options given below is TRUE?",
  "exp": "B is A with rows 1 and 3 swapped. One row swap flips the sign of the determinant, so det(B) = −det(A).",
  "options": [
   "$\\det(A) = \\det(B)$",
   "$\\det(B) = -\\det(A)$",
   "$\\det(A) = 0$",
   "$\\det(AB) = \\det(A) + \\det(B)$"
  ],
  "answer": 1
 },
 {
  "id": "2023-q20",
  "year": "2023",
  "qno": 20,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "An algorithm has to store several keys generated by an adversary in a hash table. The adversary is malicious and tries to maximize the number of collisions. Let k be the number of keys, m the number of slots, and k > m. Which one of the following is the best hashing strategy to counteract the adversary?",
  "exp": "Any fixed hash function can be beaten: the adversary just picks keys that collide. Universal hashing picks the function at random at run time, so the adversary can't predict it and expected collisions stay low.",
  "options": [
   "Division method, i.e., h(k) = k mod m.",
   "Multiplication method, i.e., $h(k) = \\lfloor m(kA - \\lfloor kA \\rfloor) \\rfloor$, where A is a carefully chosen constant.",
   "Universal hashing method.",
   "If k is a prime number, use Division method. Otherwise, use Multiplication method."
  ],
  "answer": 2
 },
 {
  "id": "2023-q22",
  "year": "2023",
  "qno": 22,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which one or more of the following need to be saved on a context switch from one thread (T1) of a process to another thread (T2) of the same process?",
  "exp": "Threads of one process share the same address space, so the page table stays the same. Each thread has its own stack, program counter and register values, so those must be saved.",
  "options": [
   "Page table base register",
   "Stack pointer",
   "Program counter",
   "General purpose registers"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2023-q23",
  "year": "2023",
  "qno": 23,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which one or more of the following options guarantee that a computer system will transition from user mode to kernel mode?",
  "exp": "A page fault is a trap handled by the OS, and a system call is an explicit trap into the kernel. An ordinary function call stays in user mode, and `malloc` usually finds memory in the existing heap without entering the kernel.",
  "options": [
   "Function Call",
   "malloc Call",
   "Page Fault",
   "System Call"
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2023-q24",
  "year": "2023",
  "qno": 24,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements is/are CORRECT?",
  "exp": "- Regular, recursive and RE languages are all closed under intersection (run both machines together).\n- CFLs are not: $\\{a^nb^nc^m\\} \\cap \\{a^mb^nc^n\\} = \\{a^nb^nc^n\\}$, which is not context-free.",
  "options": [
   "The intersection of two regular languages is regular.",
   "The intersection of two context-free languages is context-free.",
   "The intersection of two recursive languages is recursive.",
   "The intersection of two recursively enumerable languages is recursively enumerable."
  ],
  "answer": [
   0,
   2,
   3
  ]
 },
 {
  "id": "2023-q25",
  "year": "2023",
  "qno": 25,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements is/are INCORRECT about the OSPF (Open Shortest Path First) routing protocol used in the Internet?",
  "exp": "OSPF is a link-state protocol, so it uses Dijkstra, not Bellman-Ford. It is an intra-domain protocol inside one AS (BGP is the inter-domain one). It does support hierarchy through areas.",
  "options": [
   "OSPF implements Bellman-Ford algorithm to find shortest paths.",
   "OSPF uses Dijkstra's shortest path algorithm to implement least-cost path routing.",
   "OSPF is used as an inter-domain routing protocol.",
   "OSPF implements hierarchical routing."
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2023-q26",
  "year": "2023",
  "qno": 26,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 1,
  "q": "Geetha has a conjecture about integers of the form $\\forall x\\,(P(x) \\Rightarrow \\exists y\\, Q(x,y))$, where P is a statement about integers and Q is a statement about pairs of integers. Which of the following option(s) would imply Geetha's conjecture?",
  "exp": "- (B): if $Q$ holds for every pair, then for each $x$ some $y$ works, so the conjecture holds.\n- (C): one fixed $y$ works for every $x$ with $P(x)$, so certainly \"some $y$\" exists for each such $x$.\n- (A) and (D) only talk about one $x$, so they can't prove a statement about all $x$.",
  "options": [
   "$\\exists x\\,(P(x) \\wedge \\forall y\\, Q(x,y))$",
   "$\\forall x\\, \\forall y\\, Q(x,y)$",
   "$\\exists y\\, \\forall x\\,(P(x) \\Rightarrow Q(x,y))$",
   "$\\exists x\\,(P(x) \\wedge \\exists y\\, Q(x,y))$"
  ],
  "answer": [
   1,
   2
  ]
 },
 {
  "id": "2023-q27",
  "year": "2023",
  "qno": 27,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which one or more of the following CPU scheduling algorithms can potentially cause starvation?",
  "exp": "Priority scheduling can keep postponing low-priority jobs, and SJF can keep postponing long jobs if short ones keep arriving. Round Robin gives everyone a turn. The official key also accepts A, C, D, since a process that never finishes would block FIFO.",
  "options": [
   "First-in First-Out",
   "Round Robin",
   "Priority Scheduling",
   "Shortest Job First"
  ],
  "answer": [
   2,
   3
  ],
  "alt": [
   [
    0,
    2,
    3
   ]
  ]
 },
 {
  "id": "2023-q28",
  "year": "2023",
  "qno": 28,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 1,
  "q": "Let $f(x) = x^3 + 15x^2 - 33x - 36$ be a real-valued function. Which of the following statements is/are TRUE?",
  "exp": "$f'(x) = 3x^2 + 30x - 33 = 3(x + 11)(x - 1)$, so the critical points are $x = -11$ and $x = 1$.\n$f''(x) = 6x + 30$: at $x = -11$ it is negative (local maximum), and at $x = 1$ it is positive (local minimum).",
  "options": [
   "$f(x)$ does not have a local maximum.",
   "$f(x)$ has a local maximum.",
   "$f(x)$ does not have a local minimum.",
   "$f(x)$ has a local minimum."
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2023-q29",
  "year": "2023",
  "qno": 29,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 1,
  "q": "Let $f(n) = n$ and $g(n) = n^2$. Which of the following statements is/are TRUE?",
  "exp": "$n \\le n^2$, so $f \\in O(g)$. Also $n / n^2 \\to 0$, so $f$ grows strictly slower: $f \\in o(g)$. It is not $\\Omega$ or $\\Theta$.",
  "options": [
   "$f \\in O(g)$",
   "$f \\in \\Omega(g)$",
   "$f \\in o(g)$",
   "$f \\in \\Theta(g)$"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2023-q31",
  "year": "2023",
  "qno": 31,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The value of the definite integral $\\displaystyle\\int_{-3}^{3}\\int_{-2}^{2}\\int_{-1}^{1} (4x^2y - z^3)\\, dz\\, dy\\, dx$ is ______ (rounded off to the nearest integer).",
  "exp": "Integrate in $z$ first: $\\int_{-1}^{1} z^3\\,dz = 0$ (odd function), leaving $\\int_{-1}^{1} 4x^2y\\,dz = 8x^2y$.\nThen $\\int_{-2}^{2} 8x^2 y\\,dy = 0$, since $y$ is odd over a symmetric range. The answer is **0**.",
  "answer": [
   0,
   0
  ]
 },
 {
  "id": "2023-q32",
  "year": "2023",
  "qno": 32,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "A particular number is written as 132 in radix-4 representation. The same number in radix-5 representation is ______.",
  "exp": "$(132)_4 = 1\\cdot16 + 3\\cdot4 + 2 = 30$.\n$30 = 1\\cdot25 + 1\\cdot5 + 0$, so it is $(110)_5$.",
  "answer": [
   110,
   110
  ]
 },
 {
  "id": "2023-q33",
  "year": "2023",
  "qno": 33,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "Consider a 3-stage pipelined processor with delays of 10 ns, 20 ns, and 14 ns for the first, second, and third stages, respectively. Assume there is no other delay and no pipeline hazards, and one instruction is fetched every cycle. The total execution time for executing 100 instructions on this processor is ______ ns.",
  "exp": "The clock cycle is set by the slowest stage: 20 ns.\nCycles $= k + n - 1 = 3 + 99 = 102$, so time $= 102 \\times 20 = 2040$ ns.",
  "answer": [
   2040,
   2040
  ]
 },
 {
  "id": "2023-q34",
  "year": "2023",
  "qno": 34,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A keyboard is used at a rate of 1 keystroke per second. The computer polls the keyboard every 10 ms and consumes 100 μs for each poll. If a key has been pressed, it consumes an additional 200 μs to process the keystroke. Let T1 be the fraction of a second spent in polling and processing a keystroke.\n\nIn an alternative implementation, an interrupt is raised for every keystroke, and it takes a total of 1 ms to service the interrupt and process the keystroke. Let T2 be the fraction of a second spent on this.\n\nThe ratio $T_1 / T_2$ is ______ (rounded off to one decimal place).",
  "exp": "Polling: 100 polls/s × 100 μs = 10 ms, plus 200 μs for the keystroke, so $T_1 = 10.2$ ms per second.\nInterrupt: $T_2 = 1$ ms per second.\nRatio $= 10.2$.",
  "answer": [
   10.2,
   10.2
  ]
 },
 {
  "id": "2023-q35",
  "year": "2023",
  "qno": 35,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "The integer value printed by the ANSI-C program given below is ______.\n```c\n#include<stdio.h>\nint funcp(){\n    static int x = 1;\n    x++;\n    return x;\n}\nint main(){\n    int x,y;\n    x = funcp();\n    y = funcp()+x;\n    printf(\"%d\\n\", (x+y));\n    return 0;\n}\n```",
  "exp": "The static `x` keeps its value between calls.\n- First call: static x becomes 2, so `x = 2`.\n- Second call returns 3, so `y = 3 + 2 = 5`.\n- It prints `x + y = 7`.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2023-q38",
  "year": "2023",
  "qno": 38,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the two functions incr and decr shown below.\n```c\nincr(){            decr(){\n  wait(s);           wait(s);\n  X = X+1;           X = X-1;\n  signal(s);         signal(s);\n}                  }\n```\nThere are 5 threads each invoking incr once, and 3 threads each invoking decr once, on the same shared variable X. The initial value of X is 10.\n\nI-1: s is a binary semaphore initialized to 1.\nI-2: s is a counting semaphore initialized to 2.\n\nLet V1, V2 be the values of X at the end of execution of all threads with implementations I-1 and I-2, respectively. Which one of the following corresponds to the minimum possible values of V1 and V2?",
  "exp": "- **I-1:** Only one thread is in the critical section at a time, so every update counts: $10 + 5 - 3 = 12$.\n- **I-2:** Two threads can be inside together, so updates can be lost. In the worst case, every increment is overwritten by a decrement that read the old value, and only the 3 decrements survive: $10 - 3 = 7$.",
  "options": [
   "15, 7",
   "7, 7",
   "12, 7",
   "12, 8"
  ],
  "answer": 2
 },
 {
  "id": "2023-q39",
  "year": "2023",
  "qno": 39,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the context-free grammar G with start symbol S:\n$S \\to aSb \\mid X$\n$X \\to aX \\mid Xb \\mid a \\mid b$\n\nWhich one of the following statements is CORRECT?",
  "exp": "$X$ generates any number of $a$'s, then one $a$ or $b$, then any number of $b$'s: $a^*(a+b)b^*$.\n$S \\to aSb$ just adds equal $a$'s in front and $b$'s at the back, which stays inside $a^*(a+b)b^*$. So $L(G) = a^*(a+b)b^*$, which is regular.",
  "options": [
   "The language generated by G is $(a+b)^*$",
   "The language generated by G is $a^*(a+b)b^*$",
   "The language generated by G is $a^*b^*(a+b)$",
   "The language generated by G is not a regular language"
  ],
  "answer": 1
 },
 {
  "id": "2023-q41",
  "year": "2023",
  "qno": 41,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the given C-code and its corresponding assembly code, with operands U1–U4 unknown. The memory is byte-addressable and `int` is 32-bit.\n```c\nint a[10], b[10], i;\nfor (i=0; i<10; i++)\n    a[i] = b[i] * 8;\n```\n```\n; r1-r5 are 32-bit registers; r1=0, r2=10\n; r3, r4 hold base addresses of a, b\nL01: jeq r1, r2, end   ; if(r1==r2) goto end\nL02: lw  r5, 0(r4)     ; r5 <- Memory[r4+0]\nL03: shl r5, r5, U1    ; r5 <- r5 << U1\nL04: sw  r5, 0(r3)     ; Memory[r3+0] <- r5\nL05: add r3, r3, U2    ; r3 <- r3+U2\nL06: add r4, r4, U3\nL07: add r1, r1, 1\nL08: jmp U4            ; goto U4\nL09: end\n```\nWhich one of the following is a CORRECT replacement for (U1, U2, U3, U4)?",
  "exp": "- Multiplying by 8 is a left shift by 3, so U1 = 3.\n- Each `int` is 4 bytes, so both pointers advance by 4: U2 = U3 = 4.\n- The loop must recheck the condition each time, so it jumps back to L01.",
  "options": [
   "(8, 4, 1, L02)",
   "(3, 4, 4, L01)",
   "(8, 1, 1, L02)",
   "(3, 1, 1, L01)"
  ],
  "answer": 1
 },
 {
  "id": "2023-q42",
  "year": "2023",
  "qno": 42,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "A 4 KB byte-addressable memory is built from four 1 KB memory blocks X1, X2, X3, X4. Address lines IA4 and IA3 go into a 2-to-4 decoder (IA4 → A1, IA3 → A0) whose outputs Q0–Q3 drive the active-high chip selects of X1–X4. The remaining ten address lines (IA11–IA5 and IA2–IA0) are connected to the address port of every block.\n\nWhat are the input addresses (IA11–IA0, in decimal) of the starting locations (Addr = 0) of X1, X2, X3, X4?",
  "exp": "Addr = 0 means all ten address-port bits are 0, so only IA4 and IA3 can be 1.\nBlock $k$ is selected when $(IA4, IA3) = k$, i.e. address $= k \\times 2^3 = 8k$. The starts are 0, 8, 16 and 24.",
  "options": [
   "(0, 1, 2, 3)",
   "(0, 1024, 2048, 3072)",
   "(0, 8, 16, 24)",
   "(0, 0, 0, 0)"
  ],
  "answer": 2
 },
 {
  "id": "2023-q45",
  "year": "2023",
  "qno": 45,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the IEEE-754 single precision floating point numbers P = 0xC1800000 and Q = 0x3F5C2EF4. Which one of the following corresponds to P × Q in IEEE-754 single precision format?",
  "exp": "- P = `1 10000011 000…0` $= -1.0 \\times 2^{4} = -16$.\n- Multiplying by $-16$ keeps Q's mantissa, flips the sign and adds 4 to the exponent.\n- Q's exponent field is `0x7E` (126), which becomes 130 (`0x82`). With sign 1, the bits are `1 10000010 1011100…`, which is **0xC15C2EF4**.",
  "options": [
   "0x404C2EF4",
   "0x405C2EF4",
   "0xC15C2EF4",
   "0xC14C2EF4"
  ],
  "answer": 2
 },
 {
  "id": "2023-q46",
  "year": "2023",
  "qno": 46,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Let A be a priority queue implemented using a max-heap. Extract-Max(A) extracts and deletes the maximum element, and Insert(A, key) inserts a new element. Heap properties are preserved after each operation. When A contains n elements, which one of the following about the worst-case running time is TRUE?",
  "exp": "Extract-Max moves the last element to the root and sifts it down. Insert adds at the end and sifts it up. Both travel one root-to-leaf path, which is O(log n).",
  "options": [
   "Both Extract-Max(A) and Insert(A,key) run in O(1).",
   "Both Extract-Max(A) and Insert(A,key) run in O(log(n)).",
   "Extract-Max(A) runs in O(1) whereas Insert(A,key) runs in O(n).",
   "Extract-Max(A) runs in O(1) whereas Insert(A,key) runs in O(log(n))."
  ],
  "answer": 1
 },
 {
  "id": "2023-q47",
  "year": "2023",
  "qno": 47,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the C function foo and the binary tree below. The root is 10. Its left child is 5 (with children 3 and 8), and its right child is 11 (with only a right child, 13).\n```c\ntypedef struct node {\n  int val;\n  struct node *left, *right;\n} node;\n\nint foo(node *p) {\n  int retval;\n  if (p == NULL)\n    return 0;\n  else {\n    retval = p->val + foo(p->left) + foo(p->right);\n    printf(\"%d \", retval);\n    return retval;\n  }\n}\n```\nWhen foo is called with a pointer to the root node, what will it print?",
  "exp": "`foo` returns the sum of a subtree and prints it after both children (post-order).\n- Leaves: 3, 8\n- Node 5: 5 + 3 + 8 = 16\n- Leaf 13: 13\n- Node 11: 11 + 13 = 24\n- Root: 10 + 16 + 24 = 50",
  "options": [
   "3 8 5 13 11 10",
   "3 5 8 10 11 13",
   "3 8 16 13 24 50",
   "3 16 8 50 24 13"
  ],
  "answer": 2
 },
 {
  "id": "2023-q48",
  "year": "2023",
  "qno": 48,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $U = \\{1, 2, \\dots, n\\}$, where $n > 1000$. Let $k < n$, and let $A, B \\subseteq U$ with $|A| = |B| = k$ and $A \\cap B = \\emptyset$. A permutation of U separates A from B if all members of A appear before any member of B, or all members of B appear before any member of A. How many permutations of U separate A from B?",
  "exp": "- Choose the $2k$ positions for $A \\cup B$: $\\binom{n}{2k}$.\n- Fill the other positions with the rest: $(n-2k)!$.\n- In the chosen positions, A goes first or B goes first: 2 ways.\n- Arrange A's members and B's members within their blocks: $(k!)^2$.",
  "options": [
   "$n!$",
   "$\\binom{n}{2k}(n-2k)!$",
   "$\\binom{n}{2k}(n-2k)!\\,(k!)^2$",
   "$2\\binom{n}{2k}(n-2k)!\\,(k!)^2$"
  ],
  "answer": 3
 },
 {
  "id": "2023-q49",
  "year": "2023",
  "qno": 49,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Let $f: A \\to B$ be an onto function, where A and B are nonempty sets. Define $a_1 \\sim a_2$ if $f(a_1) = f(a_2)$. Let $E = \\{[x] : x \\in A\\}$ be the set of equivalence classes. Define $F: E \\to B$ by $F([x]) = f(x)$. Which of the following statements is/are TRUE?",
  "exp": "- **Well-defined:** All elements of a class have the same $f$-value, so $F$ is well-defined.\n- **Onto:** $F$ is onto because $f$ is.\n- **One-to-one:** Two different classes have different $f$-values, by the definition of $\\sim$.\nSo $F$ is a bijection.",
  "options": [
   "F is NOT well-defined.",
   "F is an onto (or surjective) function.",
   "F is a one-to-one (or injective) function.",
   "F is a bijective function."
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2023-q50",
  "year": "2023",
  "qno": 50,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 2,
  "q": "You are designing a reliable byte-stream transport protocol like TCP, named myTCP. It runs over a 100 Mbps network with a round trip time of 150 ms and a maximum segment lifetime of 2 minutes. Which of the following is/are valid lengths of the Sequence Number field in the myTCP header?",
  "exp": "Sequence numbers count bytes and must not wrap around within one segment lifetime.\nBytes sent in 120 s $= \\frac{100 \\times 10^6}{8} \\times 120 = 1.5 \\times 10^9$.\n$2^{30} \\approx 1.07 \\times 10^9$ is too small, while $2^{31} \\approx 2.1 \\times 10^9$ is enough. So 32, 34 and 36 bits are valid.",
  "options": [
   "30 bits",
   "32 bits",
   "34 bits",
   "36 bits"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2023-q51",
  "year": "2023",
  "qno": 51,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Let X be a set and $2^X$ its powerset. Define $A \\Delta B = (A - B) \\cup (B - A)$. Let $H = (2^X, \\Delta)$. Which of the following statements about H is/are correct?",
  "exp": "Symmetric difference is closed and associative, the identity is $\\emptyset$, and $A \\Delta A = \\emptyset$. So $H$ is a group in which every element is its own inverse.",
  "options": [
   "H is a group.",
   "Every element in H has an inverse, but H is NOT a group.",
   "For every $A \\in 2^X$, the inverse of A is the complement of A.",
   "For every $A \\in 2^X$, the inverse of A is A."
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2023-q52",
  "year": "2023",
  "qno": 52,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 2,
  "q": "You click on the www.gate-2023.in URL in a web browser. The browser cache is empty, and the IP address is not cached, so a DNS lookup is triggered over the 3-tier DNS hierarchy in iterative mode. No records are cached anywhere. Let RTT be the round trip time between your host and the DNS servers, and also between your host and the web server. The HTML file has negligible transmission and rendering time and references 10 equally small objects on the same server.\n\nWhich of the following is/are CORRECT about the minimum elapsed time between clicking and fully rendering the page?",
  "exp": "- **DNS:** root, TLD and authoritative servers take 3 RTT.\n- **Base HTML:** TCP handshake plus request take 2 RTT, so we are at 5 RTT.\n- **Non-persistent, 5 parallel:** 10 objects take 2 rounds × 2 RTT = 4 RTT, for a total of **9**.\n- **Persistent with pipelining:** all 10 requests go together on the open connection, adding 1 RTT for a total of **6**.",
  "options": [
   "7 RTTs, in case of non-persistent HTTP with 5 parallel TCP connections.",
   "5 RTTs, in case of persistent HTTP with pipelining.",
   "9 RTTs, in case of non-persistent HTTP with 5 parallel TCP connections.",
   "6 RTTs, in case of persistent HTTP with pipelining."
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2023-q53",
  "year": "2023",
  "qno": 53,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Two fair coins are tossed. Let A be the event HEAD on both throws, B the event HEAD on the first throw, and C the event HEAD on the second throw. Which of the following statements is/are TRUE?",
  "exp": "- $P(A) = 1/4$ and $P(A \\cap B) = P(A) = 1/4$, but $P(A)P(B) = 1/8$, so A and B are not independent. A and C fail the same way.\n- $P(B \\cap C) = 1/4 = P(B)P(C)$, so B and C are independent, which also means $P(B \\mid C) = P(B)$.",
  "options": [
   "A and B are independent.",
   "A and C are independent.",
   "B and C are independent.",
   "Prob(B|C) = Prob(B)"
  ],
  "answer": [
   2,
   3
  ]
 },
 {
  "id": "2023-q54",
  "year": "2023",
  "qno": 54,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider Function 1 and Function 2:\n```\nFunction 1                  Function 2\nwhile n > 1 do              for i = 1 to 100*n do\n   for i = 1 to n do           x = x + 1;\n      x = x + 1;            end for\n   end for\n   n = n/2;\nend while\n```\nLet $f_1(n)$ and $f_2(n)$ be the number of times `x = x + 1` runs in Function 1 and Function 2. Which of the following is/are TRUE?",
  "exp": "$f_1(n) = n + n/2 + n/4 + \\dots < 2n$, so $f_1 = \\Theta(n)$. $f_2 = 100n = \\Theta(n)$. They grow at the same rate, and $f_1 \\in O(n)$.",
  "options": [
   "$f_1(n) \\in \\Theta(f_2(n))$",
   "$f_1(n) \\in o(f_2(n))$",
   "$f_1(n) \\in \\omega(f_2(n))$",
   "$f_1(n) \\in O(n)$"
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2023-q55",
  "year": "2023",
  "qno": 55,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Let G be a simple, finite, undirected graph with vertices $v_1, \\dots, v_n$, and let $\\Delta(G)$ be its maximum degree. Color the vertices greedily:\nfor $i = 1, \\dots, n$: color($v_i$) ← the smallest positive integer not used by any neighbour of $v_i$.\n\nWhich of the following statements is/are TRUE?",
  "exp": "Each vertex avoids its neighbours' colours, so the colouring is proper. A vertex has at most $\\Delta$ neighbours, so one of the colours $1..\\Delta+1$ is always free.\n$\\Delta$ colours are not always enough (a triangle has $\\Delta = 2$ but needs 3), and greedy can use more than the chromatic number for a bad vertex order.",
  "options": [
   "This procedure results in a proper vertex coloring of G.",
   "The number of colors used is at most $\\Delta(G) + 1$.",
   "The number of colors used is at most $\\Delta(G)$.",
   "The number of colors used is equal to the chromatic number of G."
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2023-q56",
  "year": "2023",
  "qno": 56,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Let $U = \\{1, 2, 3\\}$ and $2^U$ its powerset. Consider an undirected graph G with vertex set $2^U$, where (A, B) is an edge iff $A \\ne B$ and either $A \\subsetneq B$ or $B \\subsetneq A$. Let $\\mathcal{B}(A)$ be the set of all possible orderings in which the vertices can be visited in a BFS starting from A. The cardinality of $\\mathcal{B}(\\emptyset)$ is ______.",
  "exp": "$\\emptyset$ is a proper subset of each of the other 7 subsets, so all 7 are its neighbours. BFS from $\\emptyset$ visits all of them at level 1 in any order: $7! = 5040$.",
  "answer": [
   5040,
   5040
  ]
 },
 {
  "id": "2023-q57",
  "year": "2023",
  "qno": 57,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Consider `int D[128][128];` stored in row-major order. Demand paging is used, and each physical page frame holds 512 elements of D. LRU page replacement is used, and the process has 30 page frames. It runs:\n```c\nfor (int i = 0; i < 128; i++)\n    for (int j = 0; j < 128; j++)\n        D[j][i] *= 10;\n```\nThe number of page faults generated is ______.",
  "exp": "One page holds 512 elements, which is 4 rows, so D spans 32 pages.\nThe inner loop goes down a column, touching all 32 pages (4 consecutive accesses per page, the first one faulting).\nWith only 30 frames, LRU on a cycle of 32 pages always evicts the page needed next, so every column causes 32 faults: $128 \\times 32 = 4096$.",
  "answer": [
   4096,
   4096
  ]
 },
 {
  "id": "2023-q58",
  "year": "2023",
  "qno": 58,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A computer system has 57-bit virtual addressing with multi-level tree-structured page tables with L levels. The page size is 4 KB and a page table entry at any level occupies 8 bytes. The value of L is ______.",
  "exp": "The offset is 12 bits, leaving $57 - 12 = 45$ bits for page numbers.\nOne page holds $4096 / 8 = 512 = 2^9$ entries, so each level resolves 9 bits: $L = 45 / 9 = 5$.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2023-q59",
  "year": "2023",
  "qno": 59,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the sequence a0 = 1, a1 = 5, a2 = 7, a3 = 8, a4 = 9, a5 = 2. A stack S and a queue Q are initially empty.\nI: push a0 to a5 in order into S.\nII: enqueue a0 to a5 in order into Q.\nIII: pop an element from S.\nIV: dequeue an element from Q.\nV: pop an element from S.\nVI: dequeue an element from Q.\nVII: dequeue an element from Q and push it into S.\nVIII: repeat operation VII three times.\nIX: pop an element from S.\nX: pop an element from S.\n\nThe top element of S after executing these operations is ______.",
  "exp": "- After I and II: S = [1 5 7 8 9 2] (top 2), and Q = 1 5 7 8 9 2 (front 1).\n- III pops 2, IV removes 1, V pops 9, VI removes 5. Now S = [1 5 7 8] and Q = 7 8 9 2.\n- VII and VIII move 7, 8, 9, 2 onto S, giving S = [1 5 7 8 7 8 9 2].\n- IX pops 2 and X pops 9, so the top is **8**.",
  "answer": [
   8,
   8
  ]
 },
 {
  "id": "2023-q60",
  "year": "2023",
  "qno": 60,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the syntax directed translation below. N is the start symbol, and 0.val = 0, 1.val = 1.\n$N \\to I\\#F$: $N.val = I.val + F.val$\n$I \\to I_1 B$: $I.val = 2\\,I_1.val + B.val$\n$I \\to B$: $I.val = B.val$\n$F \\to B F_1$: $F.val = \\tfrac12(B.val + F_1.val)$\n$F \\to B$: $F.val = \\tfrac12 B.val$\n$B \\to 0$ | $B \\to 1$: $B.val$ = the digit's value\n\nThe value computed for the input string `10#011` is ______ (rounded off to three decimal places).",
  "exp": "The scheme reads a binary number with a fractional part.\n- $I$ for \"10\" $= 2$.\n- $F$ is built from the right: \"1\" → 0.5, \"11\" → $\\frac12(1 + 0.5) = 0.75$, \"011\" → $\\frac12(0 + 0.75) = 0.375$.\n- $N = 2 + 0.375 = 2.375$, which is $(10.011)_2$.",
  "answer": [
   2.374,
   2.376
  ]
 },
 {
  "id": "2023-q61",
  "year": "2023",
  "qno": 61,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "The table Student has primary key rollNum:\n\n| rollNum | name | gender | marks |\n|---|---|---|---|\n| 1 | Naman | M | 62 |\n| 2 | Aliya | F | 70 |\n| 3 | Aliya | F | 80 |\n| 4 | James | M | 82 |\n| 5 | Swati | F | 65 |\n\n```sql\nSELECT * FROM Student WHERE gender = 'F' AND marks > 65;\n```\nThe number of rows returned by the query is ______.",
  "exp": "The female students are rows 2 (70), 3 (80) and 5 (65). Only 70 and 80 are > 65 (65 is not), so **2** rows.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2023-q62",
  "year": "2023",
  "qno": 62,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "A database of fixed-length records is stored as an ordered file. It has 25,000 records of 100 bytes each; the primary key occupies 15 bytes. The data file is block-aligned (each record is fully inside a block). It is indexed by a primary index (one entry per data block: block-anchor key + block pointer), also stored as a block-aligned ordered file. The block size is 1024 bytes and a block pointer is 5 bytes. Binary search on an index file of b blocks takes ⌈log₂ b⌉ block accesses in the worst case.\n\nGiven a key, the number of block accesses required to identify the data block that may contain the record, in the worst case, is ______.",
  "exp": "- Records per block: $\\lfloor 1024/100 \\rfloor = 10$, so there are 2500 data blocks and 2500 index entries.\n- Index entry size: $15 + 5 = 20$ bytes, so $\\lfloor 1024/20 \\rfloor = 51$ entries per block.\n- Index blocks: $\\lceil 2500/51 \\rceil = 50$, so binary search takes $\\lceil \\log_2 50 \\rceil = 6$ accesses.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2023-q63",
  "year": "2023",
  "qno": 63,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Consider $L = \\{w \\in \\{0,1\\}^* \\mid w \\text{ does not contain three or more consecutive 1's}\\}$. The minimum number of states in a DFA for L is ______.",
  "exp": "Track the current run of 1's: 0, 1 or 2 (all accepting). Seeing a third 1 goes to a dead state. That gives 3 + 1 = **4** states, all distinguishable.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2023-q64",
  "year": "2023",
  "qno": 64,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "An 8-way set associative cache of size 64 KB is used in a system with a 32-bit address. The address is divided into TAG, INDEX, and BLOCK OFFSET. The number of bits in the TAG is ______.",
  "exp": "INDEX + OFFSET together address one way of the cache: $64\\text{KB} / 8 = 8\\text{KB} = 2^{13}$. So TAG $= 32 - 13 = 19$, whatever the block size is.",
  "answer": [
   19,
   19
  ]
 },
 {
  "id": "2023-q65",
  "year": "2023",
  "qno": 65,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "The forwarding table of a router is:\n\n| Subnet Number | Subnet Mask | Interface ID |\n|---|---|---|\n| 200.150.0.0 | 255.255.0.0 | 1 |\n| 200.150.64.0 | 255.255.224.0 | 2 |\n| 200.150.68.0 | 255.255.255.0 | 3 |\n| 200.150.68.64 | 255.255.255.224 | 4 |\n| Default | | 0 |\n\nA packet for destination 200.150.68.118 arrives. It will be forwarded to the interface with ID ______.",
  "exp": "Check each entry for a match:\n- /16 200.150.x.x matches.\n- /19 covers third octets 64–95, and 68 is in that range, so it matches.\n- /24 200.150.68.x matches.\n- /27 200.150.68.64 covers .64–.95, but .118 is outside it.\nThe longest match is the /24, so interface **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2022-q1",
  "year": "2022",
  "qno": 1,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The _________ is too high for it to be considered _________.",
  "exp": "*Fare* is the price of a ticket, and *fair* means reasonable: \"The fare is too high for it to be considered fair.\"",
  "options": [
   "fair / fare",
   "faer / fair",
   "fare / fare",
   "fare / fair"
  ],
  "answer": 3
 },
 {
  "id": "2022-q2",
  "year": "2022",
  "qno": 2,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A function $y(x)$ is defined on $[0, 1]$ as:\n$y(x) = 2$ if $0 \\le x < \\frac13$\n$y(x) = 3$ if $\\frac13 \\le x < \\frac34$\n$y(x) = 1$ if $\\frac34 \\le x \\le 1$\n\nWhich one of the following is the area under the curve for the interval [0, 1]?",
  "exp": "Add the three rectangles: $2 \\cdot \\frac13 + 3 \\cdot \\frac{5}{12} + 1 \\cdot \\frac14 = \\frac{8}{12} + \\frac{15}{12} + \\frac{3}{12} = \\frac{26}{12} = \\frac{13}{6}$.",
  "options": [
   "$\\frac56$",
   "$\\frac65$",
   "$\\frac{13}{6}$",
   "$\\frac{6}{13}$"
  ],
  "answer": 2
 },
 {
  "id": "2022-q3",
  "year": "2022",
  "qno": 3,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $r$ be a root of the equation $x^2 + 2x + 6 = 0$. Then the value of $(r+2)(r+3)(r+4)(r+5)$ is",
  "exp": "Pair the factors: $(r+2)(r+5) = r^2 + 7r + 10$ and $(r+3)(r+4) = r^2 + 7r + 12$.\nUse $r^2 = -2r - 6$: these become $5r + 4$ and $5r + 6$.\nProduct $= 25r^2 + 50r + 24 = 25(-2r - 6) + 50r + 24 = -126$.",
  "options": [
   "51",
   "−51",
   "126",
   "−126"
  ],
  "answer": 3
 },
 {
  "id": "2022-q4",
  "year": "2022",
  "qno": 4,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Given below are four statements.\nStatement 1: All students are inquisitive.\nStatement 2: Some students are inquisitive.\nStatement 3: No student is inquisitive.\nStatement 4: Some students are not inquisitive.\n\nFind the two statements that CANNOT BE TRUE simultaneously, assuming that there is at least one student in the class.",
  "exp": "If there is at least one student, \"all are inquisitive\" and \"none is inquisitive\" directly contradict each other. Each of the other pairs can be true together.",
  "options": [
   "Statement 1 and Statement 3",
   "Statement 1 and Statement 2",
   "Statement 2 and Statement 4",
   "Statement 3 and Statement 4"
  ],
  "answer": 0
 },
 {
  "id": "2022-q6",
  "year": "2022",
  "qno": 6,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Some people believe that \"what gets measured, improves\". Some others believe that \"what gets measured, gets gamed\". One possible reason for the difference in the beliefs is the work culture in organizations. In organizations with good work culture, metrics help improve outcomes. However, the same metrics are counterproductive in organizations with poor work culture.\n\nWhich one of the following is the CORRECT logical inference based on the passage?",
  "exp": "The passage says metrics help improve outcomes where the work culture is good, which is option B. The other options contradict it.",
  "options": [
   "Metrics are useful in organizations with poor work culture",
   "Metrics are useful in organizations with good work culture",
   "Metrics are always counterproductive in organizations with good work culture",
   "Metrics are never useful in organizations with good work culture"
  ],
  "answer": 1
 },
 {
  "id": "2022-q7",
  "year": "2022",
  "qno": 7,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "In a recently conducted national entrance test, boys constituted 65% of those who appeared for the test. Girls constituted the remaining candidates and they accounted for 60% of the qualified candidates.\n\nWhich one of the following is the correct logical inference?",
  "exp": "Girls are 60% of those who qualified, so boys are 40%. Fewer boys qualified than girls.",
  "options": [
   "Equal number of boys and girls qualified",
   "Equal number of boys and girls appeared for the test",
   "The number of boys who appeared for the test is less than the number of girls who appeared",
   "The number of boys who qualified the test is less than the number of girls who qualified"
  ],
  "answer": 3
 },
 {
  "id": "2022-q8",
  "year": "2022",
  "qno": 8,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A box contains five balls of the same size and shape: three green and two orange. Balls are drawn one at a time. If a green ball is drawn, it is not replaced. If an orange ball is drawn, it is replaced with another orange ball.\n\nThe first ball is drawn. What is the probability of getting an orange ball in the next draw?",
  "exp": "- First ball green ($\\frac35$): 4 balls remain, 2 orange, so $\\frac24$.\n- First ball orange ($\\frac25$): it is replaced, so still 2 orange out of 5: $\\frac25$.\n\n$P = \\frac35 \\cdot \\frac12 + \\frac25 \\cdot \\frac25 = \\frac{15}{50} + \\frac{8}{50} = \\frac{23}{50}$.",
  "options": [
   "$\\frac12$",
   "$\\frac{8}{25}$",
   "$\\frac{19}{50}$",
   "$\\frac{23}{50}$"
  ],
  "answer": 3
 },
 {
  "id": "2022-q9",
  "year": "2022",
  "qno": 9,
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "The corners and mid-points of the sides of a triangle are named using the distinct letters P, Q, R, S, T and U, but not necessarily in the same order. Consider the following statements:\n- The line joining P and R is parallel to the line joining Q and S.\n- P is placed on the side opposite to the corner T.\n- S and U cannot be placed on the same side.\n\nWhich one of the following statements is correct?",
  "exp": "Among these 6 points, the only parallel lines are a midline (joining two mid-points) and the opposite side.\n- If QS is the midline, S is a mid-point.\n- Otherwise PR is the midline around some corner X, and Q, S lie on the opposite side YZ. P is the mid-point of XY or XZ, so T is the far corner of that side (Z or Y). Then {Q, S} are the other corner of YZ and the mid-point of YZ, and U is the corner X. If S were a corner, S and U would share a side, which is not allowed.\n\nEither way S is a mid-point, so it cannot be a corner.",
  "options": [
   "P cannot be placed at a corner",
   "S cannot be placed at a corner",
   "U cannot be placed at a mid-point",
   "R cannot be placed at a corner"
  ],
  "answer": 1
 },
 {
  "id": "2022-q11",
  "year": "2022",
  "qno": 11,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following statements is TRUE for all positive functions $f(n)$?",
  "exp": "- For a polynomial with leading term $n^k$: $f(n^2) \\approx n^{2k}$ and $f(n)^2 \\approx n^{2k}$, so they are $\\Theta$ of each other.\n- For an exponential like $2^n$: $f(n^2) = 2^{n^2}$, which is far bigger than $(2^n)^2 = 2^{2n}$, so (C) fails.\n- (B) and (D) fail for $f(n) = \\log n$-type or constant cases.",
  "options": [
   "$f(n^2) = \\Theta(f(n)^2)$, when $f(n)$ is a polynomial",
   "$f(n^2) = o(f(n)^2)$",
   "$f(n^2) = O(f(n)^2)$, when $f(n)$ is an exponential function",
   "$f(n^2) = \\Omega(f(n)^2)$"
  ],
  "answer": 0
 },
 {
  "id": "2022-q12",
  "year": "2022",
  "qno": 12,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "A finite automaton has a non-accepting start state S and two accepting states X and Y, with these transitions:\n- S –a→ X, and X has a self-loop on b\n- X –b→ S\n- S –b→ Y, and Y has a self-loop on a\n- Y –a→ S\n\nWhich one of the following regular expressions correctly represents the language of this automaton?",
  "exp": "A trip from S back to S is either $ab^*b$ (through X) or $ba^*a$ (through Y). Repeat such trips any number of times, then end in an accepting state: $ab^*$ (at X) or $ba^*$ (at Y).\n\nThat gives $(ab^*b + ba^*a)^*(ab^* + ba^*)$, which is option D. Option C wrongly accepts the empty string, since S is not accepting.",
  "options": [
   "$ab^*bab^* + ba^*aba^*$",
   "$(ab^*b)^*ab^* + (ba^*a)^*ba^*$",
   "$(ab^*b + ba^*a)^*(a^* + b^*)$",
   "$(ba^*a + ab^*b)^*(ab^* + ba^*)$"
  ],
  "answer": 3
 },
 {
  "id": "2022-q13",
  "year": "2022",
  "qno": 13,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following statements is TRUE?",
  "exp": "Every deterministic CFL has an LR(1) grammar. (A) is false because merging LR(1) states into LALR(1) can create new reduce-reduce conflicts. (B) is false because the symbol table is used in many phases. (C) is false because data-flow analysis is a compile-time optimisation.",
  "options": [
   "The LALR(1) parser for a grammar G cannot have reduce-reduce conflict if the LR(1) parser for G does not have reduce-reduce conflict.",
   "Symbol table is accessed only during the lexical analysis phase.",
   "Data flow analysis is necessary for run-time memory management.",
   "LR(1) parsing is sufficient for deterministic context-free languages."
  ],
  "answer": 3
 },
 {
  "id": "2022-q14",
  "year": "2022",
  "qno": 14,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "In a relational data model, which one of the following statements is TRUE?",
  "exp": "With attributes A and B, any non-trivial FD is A → B or B → A, and its left side is then a key. So the relation is always in BCNF. All-prime relations are in 3NF but not necessarily BCNF, and BCNF decomposition can lose dependencies.",
  "options": [
   "A relation with only two attributes is always in BCNF.",
   "If all attributes of a relation are prime attributes, then the relation is in BCNF.",
   "Every relation has at least one non-prime attribute.",
   "BCNF decompositions preserve functional dependencies."
  ],
  "answer": 0
 },
 {
  "id": "2022-q15",
  "year": "2022",
  "qno": 15,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the problem of reversing a singly linked list (e.g. 1 → 2 → 3 → 4 becomes 4 → 3 → 2 → 1). Which one of the following statements is TRUE about the time complexity of algorithms that solve this problem in O(1) space?",
  "exp": "Walk the list once with three pointers (prev, curr, next) and flip each `next` pointer. That is one pass with constant extra space, and you must touch every node anyway, so it is Θ(n).",
  "options": [
   "The best algorithm for the problem takes $\\theta(n)$ time in the worst case.",
   "The best algorithm for the problem takes $\\theta(n \\log n)$ time in the worst case.",
   "The best algorithm for the problem takes $\\theta(n^2)$ time in the worst case.",
   "It is not possible to reverse a singly linked list in O(1) space."
  ],
  "answer": 0
 },
 {
  "id": "2022-q16",
  "year": "2022",
  "qno": 16,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Suppose we are given $n$ keys, $m$ hash table slots, and two simple uniform hash functions $h_1$ and $h_2$. Our hashing scheme uses $h_1$ for the odd keys and $h_2$ for the even keys. What is the expected number of keys in a slot?",
  "exp": "Each key, odd or even, lands in any slot with probability $\\frac1m$, since both functions are uniform. So the expected load per slot is $\\frac{n}{m}$.",
  "options": [
   "$\\frac{m}{n}$",
   "$\\frac{n}{m}$",
   "$\\frac{2n}{m}$",
   "$\\frac{n}{2m}$"
  ],
  "answer": 1
 },
 {
  "id": "2022-q17",
  "year": "2022",
  "qno": 17,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?",
  "exp": "With DMA, the controller copies whole blocks directly to memory without the CPU handling each word, so bulk transfers are fastest.",
  "options": [
   "DMA based I/O transfer",
   "Interrupt driven I/O transfer",
   "Polling based I/O transfer",
   "Programmed I/O transfer"
  ],
  "answer": 0
 },
 {
  "id": "2022-q18",
  "year": "2022",
  "qno": 18,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Let R1 and R2 be two 4-bit registers that store numbers in 2's complement form. For the operation R1 + R2, which one of the following gives an arithmetic overflow?",
  "exp": "The 4-bit range is −8 to 7.\n- (A) $-5 + (-2) = -7$ ✓\n- (B) $-4 + (-6) = -10$, out of range, so overflow\n- (C) $3 + 4 = 7$ ✓\n- (D) $-7 + (-1) = -8$ ✓",
  "options": [
   "R1 = 1011 and R2 = 1110",
   "R1 = 1100 and R2 = 1010",
   "R1 = 0011 and R2 = 0100",
   "R1 = 1001 and R2 = 1111"
  ],
  "answer": 1
 },
 {
  "id": "2022-q19",
  "year": "2022",
  "qno": 19,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "Threads T1, T2 and T3 run on a single processor and are synchronized using binary semaphores S1, S2 and S3 with standard wait() and signal(). They can be context switched in any order at any time.\n```\nT1                T2                T3\nwhile(true){      while(true){      while(true){\n  wait(S3);         wait(S1);         wait(S2);\n  print(\"C\");       print(\"B\");       print(\"A\");\n  signal(S2); }     signal(S3); }     signal(S1); }\n```\nWhich initialization of the semaphores would print the sequence BCABCABCA...?",
  "exp": "B must come first, so only T2 may start: S1 = 1 and the others 0. Then T2 signals S3 (C prints), T1 signals S2 (A prints), T3 signals S1 (B again), and so on.",
  "options": [
   "S1 = 1; S2 = 1; S3 = 1",
   "S1 = 1; S2 = 1; S3 = 0",
   "S1 = 1; S2 = 0; S3 = 0",
   "S1 = 0; S2 = 1; S3 = 1"
  ],
  "answer": 2
 },
 {
  "id": "2022-q20",
  "year": "2022",
  "qno": 20,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider matrices $A_{m\\times n}$, $B_{n\\times m}$, $C_{n\\times n}$ and $D_{n\\times n}$.\nStatement 1: $\\text{tr}(AB) = \\text{tr}(BA)$\nStatement 2: $\\text{tr}(CD) = \\text{tr}(DC)$\nWhich one of the following holds?",
  "exp": "$\\text{tr}(AB) = \\sum_i\\sum_j a_{ij}b_{ji} = \\text{tr}(BA)$ whenever both products are defined, even if $AB$ ($m\\times m$) and $BA$ ($n \\times n$) have different sizes. Both statements are true.",
  "options": [
   "Statement 1 is correct and Statement 2 is wrong.",
   "Statement 1 is wrong and Statement 2 is correct.",
   "Both Statement 1 and Statement 2 are correct.",
   "Both Statement 1 and Statement 2 are wrong."
  ],
  "answer": 2
 },
 {
  "id": "2022-q21",
  "year": "2022",
  "qno": 21,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "What is printed by the following ANSI C program?\n```c\n#include<stdio.h>\nint main(int argc, char *argv[])\n{\n    int x = 1, z[2] = {10, 11};\n    int *p = NULL;\n    p = &x;\n    *p = 10;\n    p = &z[1];\n    *(&z[0] + 1) += 3;\n    printf(\"%d, %d, %d\\n\", x, z[0], z[1]);\n    return 0;\n}\n```",
  "exp": "`*p = 10` changes x to 10. `&z[0] + 1` is `&z[1]`, so z[1] becomes 11 + 3 = 14. z[0] is unchanged, so the output is 10, 10, 14.",
  "options": [
   "1, 10, 11",
   "1, 10, 14",
   "10, 14, 11",
   "10, 10, 14"
  ],
  "answer": 3
 },
 {
  "id": "2022-q23",
  "year": "2022",
  "qno": 23,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements is/are TRUE?",
  "exp": "- **(A) False:** $\\Sigma^*$ is RE, and it has non-recursive subsets such as the halting problem.\n- **(B) True:** Run both recognisers in parallel. One of them always accepts, so we can decide.\n- **(C) True:** Every CFL is recursive, and recursive languages are closed under complement.\n- **(D) True:** $L_1 \\cap L_2$ is regular, and every regular language is a DCFL.",
  "options": [
   "Every subset of a recursively enumerable language is recursive.",
   "If a language $L$ and its complement $\\overline{L}$ are both recursively enumerable, then $L$ must be recursive.",
   "Complement of a context-free language must be recursive.",
   "If $L_1$ and $L_2$ are regular, then $L_1 \\cap L_2$ must be deterministic context-free."
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2022-q24",
  "year": "2022",
  "qno": 24,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 1,
  "q": "Let WB and WT be two set associative cache organizations that use LRU for block replacement. WB is a write-back cache and WT is a write-through cache. Which of the following statements is/are FALSE?",
  "exp": "- **(A) False:** Write-through keeps memory updated at all times, so it needs no dirty bit.\n- **(B) False:** Write-back only writes to memory on eviction, not on every hit.\n- **(C) True:** In WT, memory is already up to date, so eviction writes nothing.\n- **(D) False:** A read miss can evict a dirty block, which then has to be written back.",
  "options": [
   "Each cache block in WB and WT has a dirty bit.",
   "Every write hit in WB leads to a data transfer from cache to main memory.",
   "Eviction of a block from WT will not lead to data transfer from cache to main memory.",
   "A read miss in WB will never lead to eviction of a dirty block from WB."
  ],
  "answer": [
   0,
   1,
   3
  ]
 },
 {
  "id": "2022-q25",
  "year": "2022",
  "qno": 25,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Consider the relations Employee(<u>eId</u>, Name), Brand(<u>bId</u>, bName), Own(<u>eId</u>, <u>bId</u>).\nWhich of the following relational algebra expressions return the set of eIds who own all the brands?",
  "exp": "- **(A)** is the standard division: owners paired with every brand in Brand.\n- **(B)** is division written out. Take all (owner, brand) combinations, remove those that actually exist to get the missing pairs, then remove anyone with a missing pair.\n- **(C)** divides by brands that appear in Own, which may not be all brands.\n- **(D)** divides a full cross product, which returns every owner.",
  "options": [
   "$\\Pi_{eId}(\\Pi_{eId,bId}(Own) \\,/\\, \\Pi_{bId}(Brand))$",
   "$\\Pi_{eId}(Own) - \\Pi_{eId}\\big((\\Pi_{eId}(Own) \\times \\Pi_{bId}(Brand)) - \\Pi_{eId,bId}(Own)\\big)$",
   "$\\Pi_{eId}(\\Pi_{eId,bId}(Own) \\,/\\, \\Pi_{bId}(Own))$",
   "$\\Pi_{eId}\\big((\\Pi_{eId}(Own) \\times \\Pi_{bId}(Own)) \\,/\\, \\Pi_{bId}(Brand)\\big)$"
  ],
  "answer": [
   0,
   1
  ]
 },
 {
  "id": "2022-q26",
  "year": "2022",
  "qno": 26,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements is/are TRUE with respect to deadlocks?",
  "exp": "- **(A) True:** Circular wait is one of the four Coffman conditions.\n- **(B) False:** With multiple instances, a cycle is necessary but not sufficient for deadlock.\n- **(C) False:** An unsafe state only means deadlock *may* happen.\n- **(D) True:** If there are only assignment edges, no process is waiting, so there is no deadlock.",
  "options": [
   "Circular wait is a necessary condition for the formation of deadlock.",
   "In a system where each resource has more than one instance, a cycle in its wait-for graph indicates the presence of a deadlock.",
   "If the current allocation of resources to processes leads the system to unsafe state, then deadlock will necessarily occur.",
   "In the resource-allocation graph of a system, if every edge is an assignment edge, then the system is not in deadlock state."
  ],
  "answer": [
   0,
   3
  ]
 },
 {
  "id": "2022-q27",
  "year": "2022",
  "qno": 27,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements is/are TRUE for a group G?",
  "exp": "- **(A):** $xyxy = xxyy$; cancel $x$ on the left and $y$ on the right to get $yx = xy$.\n- **(B):** Every element is its own inverse, so $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$.\n- **(C):** A group of prime order is cyclic, hence abelian.\n- **(D) False:** A subgroup of an abelian group inherits commutativity.",
  "options": [
   "If for all $x, y \\in G$, $(xy)^2 = x^2y^2$, then G is commutative.",
   "If for all $x \\in G$, $x^2 = 1$, then G is commutative. Here, 1 is the identity element of G.",
   "If the order of G is 2, then G is commutative.",
   "If G is commutative, then a subgroup of G need not be commutative."
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2022-q28",
  "year": "2022",
  "qno": 28,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Suppose a binary search tree with 1000 distinct elements is also a complete binary tree. The tree is stored using the array representation of binary heap trees, with array indices starting at 0. The 3rd largest element of the tree is stored at index ______.",
  "exp": "Children of index $i$ are $2i+1$ and $2i+2$, and the last index is 999.\n- **Largest:** follow right children 0 → 2 → 6 → 14 → 30 → 62 → 126 → 254 → 510 (510's child would be 1022 > 999). So the largest is at 510.\n- **2nd largest:** 510 has no left child, so it is its parent, 254.\n- **3rd largest:** the maximum of 254's left subtree. Go to 509, then right to 1020, which doesn't exist. So it is at **509**.",
  "answer": [
   509,
   509
  ]
 },
 {
  "id": "2022-q29",
  "year": "2022",
  "qno": 29,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the augmented grammar with $\\{+, *, (, ), id\\}$ as the set of terminals:\n$S' \\to S$\n$S \\to S + R \\mid R$\n$R \\to R * P \\mid P$\n$P \\to (S) \\mid id$\n\nIf $I_0$ is the set of two LR(0) items $\\{[S' \\to S\\,\\bullet], [S \\to S\\,\\bullet + R]\\}$, then goto(closure($I_0$), +) contains exactly ______ items.",
  "exp": "Moving over + gives $S \\to S + \\bullet R$. Its closure adds:\n- $R \\to \\bullet R * P$ and $R \\to \\bullet P$\n- $P \\to \\bullet (S)$ and $P \\to \\bullet id$\n\nThat is 1 + 4 = **5** items.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2022-q30",
  "year": "2022",
  "qno": 30,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Consider a simple undirected graph of 10 vertices. If the graph is disconnected, then the maximum number of edges it can have is ______.",
  "exp": "Keep one vertex isolated and make the other 9 a complete graph: $\\binom92 = 36$ edges. Any other split has fewer edges.",
  "answer": [
   36,
   36
  ]
 },
 {
  "id": "2022-q31",
  "year": "2022",
  "qno": 31,
  "subject": "Databases",
  "type": "NAT",
  "marks": 1,
  "q": "Consider a relation $R(A, B, C, D, E)$ with functional dependencies $AB \\to C$, $BC \\to D$, $C \\to E$. The number of superkeys of R is ______.",
  "exp": "A and B never appear on a right side, so every key contains both. $AB^+ = ABCDE$, so AB is the only key.\nSuperkeys are AB plus any subset of {C, D, E}: $2^3 = 8$.",
  "answer": [
   8,
   8
  ]
 },
 {
  "id": "2022-q32",
  "year": "2022",
  "qno": 32,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The number of arrangements of six identical balls in three identical bins is ______.",
  "exp": "Identical balls in identical bins means partitions of 6 into at most 3 parts: 6, 5+1, 4+2, 3+3, 4+1+1, 3+2+1 and 2+2+2. That is **7**.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2022-q33",
  "year": "2022",
  "qno": 33,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A cache memory has a hit rate of 0.8, an access latency of 10 ns and a miss penalty of 100 ns. An optimization reduces the miss rate but increases cache access latency to 15 ns; the miss penalty is unchanged. The minimum hit rate (rounded off to two decimal places) needed after the optimization so that the average memory access time does not increase is ______.",
  "exp": "Before: AMAT $= 10 + 0.2 \\times 100 = 30$ ns.\nAfter: $15 + (1 - h) \\times 100 \\le 30$, so $1 - h \\le 0.15$ and $h \\ge 0.85$.",
  "answer": [
   0.85,
   0.85
  ]
 },
 {
  "id": "2022-q34",
  "year": "2022",
  "qno": 34,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The value of $\\displaystyle\\lim_{x \\to 0^+} \\frac{\\sqrt{x}}{1 - e^{2\\sqrt{x}}}$ is ______.",
  "exp": "Let $t = \\sqrt x \\to 0^+$. Since $e^{2t} \\approx 1 + 2t$, the expression is about $\\frac{t}{-2t} = -\\frac12$.",
  "answer": [
   -0.5,
   -0.5
  ]
 },
 {
  "id": "2022-q35",
  "year": "2022",
  "qno": 35,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the resolution of the domain name www.gate.org.in by a DNS resolver. Assume no resource records are cached anywhere and that the iterative query mechanism is used. The number of DNS query-response pairs involved in completely resolving the domain name is ______.",
  "exp": "The resolver asks the root server, then the .in server, then the org.in server, then the gate.org.in server, which gives the address of www. That is **4** query-response pairs.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2022-q36",
  "year": "2022",
  "qno": 36,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following is the closed form for the generating function of the sequence $\\{a_n\\}_{n \\ge 0}$, where $a_n = n + 1$ if $n$ is odd, and $a_n = 1$ otherwise?",
  "exp": "Write $a_n = 1 + (n \\text{ if } n \\text{ odd, else } 0)$.\n- The 1's give $\\frac{1}{1-x}$.\n- The odd part is $\\sum_k (2k+1)x^{2k+1} = x\\sum_k (2k+1)y^k$ with $y = x^2$, which equals $x\\cdot\\frac{1+y}{(1-y)^2} = \\frac{x(1+x^2)}{(1-x^2)^2}$.",
  "options": [
   "$\\dfrac{x(1+x^2)}{(1-x^2)^2} + \\dfrac{1}{1-x}$",
   "$\\dfrac{x(3-x^2)}{(1-x^2)^2} + \\dfrac{1}{1-x}$",
   "$\\dfrac{2x}{(1-x^2)^2} + \\dfrac{1}{1-x}$",
   "$\\dfrac{x}{(1-x^2)^2} + \\dfrac{1}{1-x}$"
  ],
  "answer": 0
 },
 {
  "id": "2022-q37",
  "year": "2022",
  "qno": 37,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider a simple undirected unweighted graph with at least three vertices. If A is its adjacency matrix, the number of 3-cycles in the graph is given by the trace of",
  "exp": "$(A^3)_{ii}$ counts closed walks of length 3 from $i$. Each triangle is counted 6 times: 3 starting vertices × 2 directions. So the number of triangles is $\\text{tr}(A^3)/6$.",
  "options": [
   "$A^3$",
   "$A^3$ divided by 2",
   "$A^3$ divided by 3",
   "$A^3$ divided by 6"
  ],
  "answer": 3
 },
 {
  "id": "2022-q38",
  "year": "2022",
  "qno": 38,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following statements is FALSE?",
  "exp": "An inverted page table is searched (often through a hash with chains), so some addresses are found sooner than others. The access time is not constant. (B) is true because a TLB hit means the page is in memory.",
  "options": [
   "The TLB performs an associative search in parallel on all its valid entries using page number of incoming virtual address.",
   "If the virtual address of a word given by CPU has a TLB hit, but the subsequent search for the word results in a cache miss, then the word will always be present in the main memory.",
   "The memory access time using a given inverted page table is always same for all incoming virtual addresses.",
   "In a system that uses hashed page tables, if two distinct virtual addresses V1 and V2 map to the same value while hashing, then the memory access time of these addresses will not be the same."
  ],
  "answer": 2
 },
 {
  "id": "2022-q39",
  "year": "2022",
  "qno": 39,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $R_i(z)$ and $W_i(z)$ denote read and write operations on data element $z$ by transaction $T_i$. Consider the schedule\nS: $R_4(x)\\,R_2(x)\\,R_3(x)\\,R_1(y)\\,W_1(y)\\,W_2(x)\\,W_3(y)\\,R_4(y)$\nWhich one of the following serial schedules is conflict equivalent to S?",
  "exp": "Conflicting pairs (same item, different transactions, at least one write):\n- On x: $R_4, R_3$ before $W_2$ gives $T_4 \\to T_2$ and $T_3 \\to T_2$.\n- On y: $R_1, W_1$ before $W_3$ gives $T_1 \\to T_3$. $W_1, W_3$ before $R_4$ gives $T_1 \\to T_4$ and $T_3 \\to T_4$.\n\nThe only order satisfying all of these is $T_1 \\to T_3 \\to T_4 \\to T_2$.",
  "options": [
   "$T_1 \\to T_3 \\to T_4 \\to T_2$",
   "$T_1 \\to T_4 \\to T_3 \\to T_2$",
   "$T_4 \\to T_1 \\to T_3 \\to T_2$",
   "$T_3 \\to T_1 \\to T_4 \\to T_2$"
  ],
  "answer": 0
 },
 {
  "id": "2022-q40",
  "year": "2022",
  "qno": 40,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "A digital display system (DDS) displays the contents of register X. A 16-bit code word loads a word into X either from S (a 1024-word memory segment) or from R (a 32-word register file). The code word has a mode bit M, a 10-bit S-address field and a 5-bit R-address field. Unit P interfaces the S-address bits with S, and unit Q interfaces the R-address bits with R, to choose the addressed word. Based on M, unit T selects which input word (from S or R) is loaded into X.\n\nWhich one of the following represents the functionality of P, Q, and T?",
  "exp": "A 10-bit address picks one of $2^{10}$ words, which is a 10-to-1024 decoder, and the 5-bit address needs a 5-to-32 decoder. Choosing one of two data words using M is a 2:1 multiplexer.",
  "options": [
   "P is 10:1 multiplexer; Q is 5:1 multiplexer; T is 2:1 multiplexer",
   "P is 10:$2^{10}$ decoder; Q is 5:$2^5$ decoder; T is 2:1 encoder",
   "P is 10:$2^{10}$ decoder; Q is 5:$2^5$ decoder; T is 2:1 multiplexer",
   "P is 1:10 de-multiplexer; Q is 1:5 de-multiplexer; T is 2:1 multiplexer"
  ],
  "answer": 2
 },
 {
  "id": "2022-q41",
  "year": "2022",
  "qno": 41,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "Three floating point numbers A, B and C are stored in registers RA, RB and RC in IEEE-754 single precision format. Their contents (hex) are RA = 0xC1400000, RB = 0x42100000, RC = 0x41400000. Which one of the following is FALSE?",
  "exp": "- RA: sign 1, exponent 130, mantissa 1.5, so $A = -1.5 \\times 2^3 = -12$.\n- RB: exponent 132, mantissa 1.125, so $B = 1.125 \\times 2^5 = 36$.\n- RC: $C = 12$.\n\n$A + B = 24 \\ne 12$, so (B) is false. The others hold: $-12 + 12 = 0$, $36 = 3 \\times 12$, and $36 - 12 > 0$.",
  "options": [
   "$A + C = 0$",
   "$C = A + B$",
   "$B = 3C$",
   "$(B - C) > 0$"
  ],
  "answer": 1
 },
 {
  "id": "2022-q42",
  "year": "2022",
  "qno": 42,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Four processes P, Q, R and S are scheduled with round robin, time quantum 4 units. They arrive in the order P, Q, R, S, all at time t = 0. There is exactly one context switch from S to Q, exactly one from R to Q, and exactly two from Q to R. There is no context switch from S to P. Switching to a ready process after another process terminates also counts as a context switch. Which one of the following is NOT possible as the CPU burst times?",
  "exp": "The required pattern is P Q R S Q R Q: P and S finish in their first turn, R needs 2 turns, and Q needs 3.\n- (A), (B), (C): Q is 9–12 (3 turns), R is 5–6 (2 turns), P and S are ≤ 4. ✓\n- (D): Q = 7 needs only 2 turns, so the order is P Q R S Q R. There is no R → Q switch, so (D) is not possible.",
  "options": [
   "P = 4, Q = 10, R = 6, S = 2",
   "P = 2, Q = 9, R = 5, S = 1",
   "P = 4, Q = 12, R = 5, S = 4",
   "P = 3, Q = 7, R = 7, S = 3"
  ],
  "answer": 3
 },
 {
  "id": "2022-q43",
  "year": "2022",
  "qno": 43,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "What is printed by the following ANSI C program?\n```c\n#include<stdio.h>\nint main(int argc, char *argv[])\n{\n    int a[3][3][3] =\n        {{1, 2, 3, 4, 5, 6, 7, 8, 9},\n         {10, 11, 12, 13, 14, 15, 16, 17, 18},\n         {19, 20, 21, 22, 23, 24, 25, 26, 27}};\n    int i = 0, j = 0, k = 0;\n    for( i = 0; i < 3; i++ ){\n        for(k = 0; k < 3; k++ )\n            printf(\"%d \", a[i][j][k]);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n```",
  "exp": "Each inner brace fills one `a[i]`, a 3×3 block, row by row. With `j = 0` fixed, the program prints the first row of each block: 1 2 3, then 10 11 12, then 19 20 21.",
  "options": [
   "1 2 3 / 10 11 12 / 19 20 21",
   "1 4 7 / 10 13 16 / 19 22 25",
   "1 2 3 / 4 5 6 / 7 8 9",
   "1 2 3 / 13 14 15 / 25 26 27"
  ],
  "answer": 0
 },
 {
  "id": "2022-q44",
  "year": "2022",
  "qno": 44,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "What is printed by the following ANSI C program? (ASCII: 'P' = 80, 'x' = 120, '*' = 42, '-' = 45, '+' = 43, 'K' = 75, 'S' = 83, 'z' = 122)\n```c\n#include<stdio.h>\nint main(int argc, char *argv[]){\n    char a = 'P';\n    char b = 'x';\n    char c = (a & b) + '*';\n    char d = (a | b) - '-';\n    char e = (a ^ b) + '+';\n    printf(\"%c %c %c\\n\", c, d, e);\n    return 0;\n}\n```",
  "exp": "In binary, 'P' = `0101 0000` and 'x' = `0111 1000`.\n- `a & b` = `0101 0000` = 80, and 80 + 42 = 122 = 'z'\n- `a | b` = `0111 1000` = 120, and 120 − 45 = 75 = 'K'\n- `a ^ b` = `0010 1000` = 40, and 40 + 43 = 83 = 'S'\n\n`%c` prints characters, so the output is **z K S**.",
  "options": [
   "z K S",
   "122 75 83",
   "* - +",
   "P x +"
  ],
  "answer": 0
 },
 {
  "id": "2022-q45",
  "year": "2022",
  "qno": 45,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider solving the following system using LU decomposition:\n$x_1 + x_2 - 2x_3 = 4$\n$x_1 + 3x_2 - x_3 = 7$\n$2x_1 + x_2 - 5x_3 = 7$\n\nwhere $L = \\begin{pmatrix}L_{11}&0&0\\\\L_{21}&L_{22}&0\\\\L_{31}&L_{32}&L_{33}\\end{pmatrix}$ and $U = \\begin{pmatrix}U_{11}&U_{12}&U_{13}\\\\0&U_{22}&U_{23}\\\\0&0&U_{33}\\end{pmatrix}$.\n\nWhich one of the following is the correct combination of values for $L_{32}$, $U_{33}$ and $x_1$?",
  "exp": "Gaussian elimination with multipliers stored in $L$ (unit diagonal):\n- $R_2 - 1\\cdot R_1 = (0, 2, 1)$ and $R_3 - 2\\cdot R_1 = (0, -1, -1)$\n- $L_{32} = -1/2$, then $R_3 + \\frac12 R_2$ gives $U_{33} = -1 + \\frac12 = -\\frac12$\n\nSolving gives $x = (0, 2, -1)$, so $x_1 = 0$.",
  "options": [
   "$L_{32} = 2,\\ U_{33} = -\\frac12,\\ x_1 = -1$",
   "$L_{32} = 2,\\ U_{33} = 2,\\ x_1 = -1$",
   "$L_{32} = -\\frac12,\\ U_{33} = 2,\\ x_1 = 0$",
   "$L_{32} = -\\frac12,\\ U_{33} = -\\frac12,\\ x_1 = 0$"
  ],
  "answer": 3
 },
 {
  "id": "2022-q46",
  "year": "2022",
  "qno": 46,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 2,
  "q": "Which of the following is/are undecidable?",
  "exp": "(A), (B) and (C) ask non-trivial questions about the language L(M), so they are undecidable by Rice's theorem. (D) is about running time: only inputs up to length 1073 matter, so you can simulate M for 1073 steps on each of those finitely many inputs. It is decidable.",
  "options": [
   "Given two Turing machines $M_1$ and $M_2$, decide if $L(M_1) = L(M_2)$.",
   "Given a Turing machine M, decide if L(M) is regular.",
   "Given a Turing machine M, decide if M accepts all strings.",
   "Given a Turing machine M, decide if M takes more than 1073 steps on every string."
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2022-q47",
  "year": "2022",
  "qno": 47,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the languages:\n$L_1 = \\{a^n w a^n \\mid w \\in \\{a,b\\}^*\\}$\n$L_2 = \\{wxw^R \\mid w, x \\in \\{a,b\\}^*, |w|, |x| > 0\\}$\nWhich of the following is/are TRUE?",
  "exp": "- $L_1$: take $n = 0$, so $w$ can be anything. $L_1 = (a+b)^*$, which is regular.\n- $L_2$: you can always take $|w| = 1$ and push the rest into $x$. So $L_2$ is the strings of length ≥ 3 that start and end with the same letter: $a(a+b)^+a + b(a+b)^+b$, which is regular.\n\nRegular languages are also context-free, so A, B and C are true.",
  "options": [
   "$L_1$ and $L_2$ are regular.",
   "$L_1$ and $L_2$ are context-free.",
   "$L_1$ is regular and $L_2$ is context-free.",
   "$L_1$ and $L_2$ are context-free but not regular."
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2022-q48",
  "year": "2022",
  "qno": 48,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the languages:\n$L_1 = \\{ww \\mid w \\in \\{a,b\\}^*\\}$\n$L_2 = \\{a^nb^nc^m \\mid m, n \\ge 0\\}$\n$L_3 = \\{a^mb^nc^n \\mid m, n \\ge 0\\}$\nWhich of the following statements is/are FALSE?",
  "exp": "- **(A) True:** $ww$ is not CF, and $L_2$, $L_3$ each need one stack comparison, so they are DCFLs.\n- **(B) False:** $L_2$ is context-free.\n- **(C) False:** $L_2 \\cap L_3 = \\{a^nb^nc^n\\}$ is not CF.\n- **(D) False:** The complement of $\\{ww\\}$ is context-free.",
  "options": [
   "$L_1$ is not context-free but $L_2$ and $L_3$ are deterministic context-free.",
   "Neither $L_1$ nor $L_2$ is context-free.",
   "$L_2$, $L_3$ and $L_2 \\cap L_3$ all are context-free.",
   "Neither $L_1$ nor its complement is context-free."
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2022-q49",
  "year": "2022",
  "qno": 49,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider a simple undirected weighted graph G whose edge weights are all distinct. Which of the following statements about the minimum spanning trees of G is/are TRUE?",
  "exp": "- **(A):** The two lightest edges can never form a cycle, so Kruskal takes both.\n- **(B):** Edges 1–4 could form a cycle only through 3 + 1 edges. Edges 3 and 4 can't both be rejected, since that would need two separate cycles among only the 4 lightest edges.\n- **(C):** This is the cut property.\n- **(D) False:** With distinct weights, the MST is unique.",
  "options": [
   "The edge with the second smallest weight is always part of any minimum spanning tree of G.",
   "One or both of the edges with the third smallest and the fourth smallest weights are part of any minimum spanning tree of G.",
   "Suppose $S \\subseteq V$ with $S \\ne \\emptyset$ and $S \\ne V$. The minimum-weight edge with one end in S and the other in $V \\setminus S$ will always be part of any minimum spanning tree of G.",
   "G can have multiple minimum spanning trees."
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2022-q51",
  "year": "2022",
  "qno": 51,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the recurrence:\n$f(1) = 1$\n$f(2n) = 2f(n) - 1$ for $n \\ge 1$\n$f(2n+1) = 2f(n) + 1$ for $n \\ge 1$\nWhich of the following statements is/are TRUE?",
  "exp": "- **(A):** $2^n - 1$ is all 1-bits, and each odd step doubles and adds 1, so it maps to itself.\n- **(B):** $f(2^n) = 2f(2^{n-1}) - 1 = 2\\cdot1 - 1 = 1$.\n- **(C):** $f(5) = 2f(2) + 1 = 3$, then each doubling gives $2x - 1$: $3 \\to 5 \\to 9 \\to \\dots = 2^{n+1} + 1$.\n- **(D) False:** $f(2^n + 1) = 2f(2^{n-1}) + 1 = 3$.",
  "options": [
   "$f(2^n - 1) = 2^n - 1$",
   "$f(2^n) = 1$",
   "$f(5 \\cdot 2^n) = 2^{n+1} + 1$",
   "$f(2^n + 1) = 2^n + 1$"
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2022-q52",
  "year": "2022",
  "qno": 52,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Which of the properties hold for the adjacency matrix A of a simple undirected unweighted graph having n vertices?",
  "exp": "- **(A) True:** $(A^2)_{ii}$ counts walks $i \\to j \\to i$, which is the number of neighbours of $i$.\n- **(B) False:** $A^{n-1}$ counts walks of length exactly $n-1$. In a bipartite graph like a path, parity can make an entry 0.\n- **(C) False:** A triangle plus an isolated vertex has $2 \\cdot 3 = 6 = 2(4-1)$ but has a cycle.\n- **(D) False:** Two separate edges give every row a 1, but the graph is disconnected.",
  "options": [
   "The diagonal entries of $A^2$ are the degrees of the vertices of the graph.",
   "If the graph is connected, then none of the entries of $A^{n-1} + I_n$ can be zero.",
   "If the sum of all the elements of A is at most $2(n-1)$, then the graph must be acyclic.",
   "If there is at least a 1 in each of A's rows and columns, then the graph must be connected."
  ],
  "answer": [
   0
  ]
 },
 {
  "id": "2022-q53",
  "year": "2022",
  "qno": 53,
  "subject": "Engineering Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Which of the following is/are eigenvector(s) of the matrix\n$\\begin{pmatrix}-9&-6&-2&-4\\\\-8&-6&-3&-1\\\\20&15&8&5\\\\32&21&7&12\\end{pmatrix}$?",
  "exp": "Multiply each vector by the matrix:\n- $(-1,1,0,1) \\mapsto (-1,1,0,1)$, eigenvalue 1 ✓\n- $(1,0,-1,0) \\mapsto (-7,-5,12,25)$, not a multiple ✗\n- $(-1,0,2,2) \\mapsto (-3,0,6,6)$, eigenvalue 3 ✓\n- $(0,1,-3,0) \\mapsto (0,3,-9,0)$, eigenvalue 3 ✓",
  "options": [
   "$(-1, 1, 0, 1)^T$",
   "$(1, 0, -1, 0)^T$",
   "$(-1, 0, 2, 2)^T$",
   "$(0, 1, -3, 0)^T$"
  ],
  "answer": [
   0,
   2,
   3
  ]
 },
 {
  "id": "2022-q54",
  "year": "2022",
  "qno": 54,
  "subject": "Computer Organization",
  "type": "MSQ",
  "marks": 2,
  "q": "A system has a 2 KB direct mapped data cache with a block size of 64 bytes, a physical address space of 64 KB and a word length of 16 bits. Data words P, Q, R and S are accessed in that order 10 times (PQRSPQRS...), 40 accesses in all. The cache is initially empty and no other data is accessed. The addresses of the first bytes of P, Q, R and S are 0xA248, 0xC28A, 0xCA8A and 0xA262. Which of the following statements is/are TRUE?",
  "exp": "There are 32 lines. Block number = address ÷ 64, and line = block mod 32.\n- P (0xA248) and S (0xA262) are in the **same block** (0x289), line 9.\n- Q (0xC28A, block 0x30A) and R (0xCA8A, block 0x32A) both map to line 10.\n\nSo P is loaded once and never evicted, and S always hits because P brought its block in. Q and R keep evicting each other. At the end, P/S and R are in the cache, so (C) is false.",
  "options": [
   "Every access to S is a hit.",
   "Once P is brought to the cache it is never evicted.",
   "At the end of the execution only R and S reside in the cache.",
   "Every access to R evicts Q from the cache."
  ],
  "answer": [
   0,
   1,
   3
  ]
 },
 {
  "id": "2022-q55",
  "year": "2022",
  "qno": 55,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the routing table of an organization's router:\n\n| Subnet Number | Subnet Mask | Next Hop |\n|---|---|---|\n| 12.20.164.0 | 255.255.252.0 | R1 |\n| 12.20.170.0 | 255.255.254.0 | R2 |\n| 12.20.168.0 | 255.255.254.0 | Interface 0 |\n| 12.20.166.0 | 255.255.254.0 | Interface 1 |\n| default | | R3 |\n\nWhich of the following prefixes in CIDR notation can be collectively used to correctly aggregate all of the subnets in the routing table?",
  "exp": "The subnets cover third octets 164–167 (the /22, which includes 166/23) and 168–171 (168/23 and 170/23).\n- 12.20.164.0/22 covers 164–167 exactly.\n- 12.20.168.0/22 covers 168–171 exactly.\n\nTogether they aggregate everything. A /21 must start at a multiple of 8 (160), and a /20 at 160, so both would also take in addresses that aren't in the table.",
  "options": [
   "12.20.164.0/20",
   "12.20.164.0/22",
   "12.20.164.0/21",
   "12.20.168.0/22"
  ],
  "answer": [
   1,
   3
  ]
 },
 {
  "id": "2022-q56",
  "year": "2022",
  "qno": 56,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following relations:\n\nStudent(sNo, sName, dNo): (S01, James, D01), (S02, Rocky, D01), (S03, Jackson, D02), (S04, Jane, D01), (S05, Milli, D02)\nDept(dNo, dName): (D01, CSE), (D02, EEE)\nCourse(cNo, cName, dNo): (C11, DS, D01), (C12, OS, D01), (C21, DE, D02), (C22, PT, D02), (C23, CV, D03)\nRegister(sNo, cNo): (S01, C11), (S01, C12), (S02, C11), (S03, C21), (S03, C22), (S03, C23), (S04, C11), (S04, C12), (S05, C11), (S05, C21)\n\n```sql\nSELECT * FROM Student AS S WHERE NOT EXISTS\n (SELECT cNo FROM Course WHERE dNo = 'D01'\n    EXCEPT\n  SELECT cNo FROM Register WHERE sNo = S.sNo)\n```\nThe number of rows returned by the above SQL query is ______.",
  "exp": "The query finds students who registered for **every** D01 course, i.e. both C11 and C12. Only S01 and S04 have both, so **2** rows.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2022-q57",
  "year": "2022",
  "qno": 57,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "Three routers are connected in a line: P — Q — R. All links have cost 1. The routers exchange distance vector routing information and have converged, after which the link Q−R fails. Assume P and Q send out routing updates at random times, each at the same average rate. The probability of a routing loop forming between P and Q (leading to count-to-infinity), rounded off to one decimal place, is ______.",
  "exp": "After the failure, Q knows R is unreachable but P still believes R is 2 hops away via Q. If Q's update reaches P first, P learns the truth and there is no loop. If P's update reaches Q first, Q thinks it can reach R through P, and a loop forms. Each is equally likely, so the probability is **0.5**.",
  "answer": [
   0.5,
   0.5
  ]
 },
 {
  "id": "2022-q58",
  "year": "2022",
  "qno": 58,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Let $G(V, E)$ be a directed graph with $V = \\{1, 2, 3, 4, 5\\}$ and adjacency matrix $A[i][j] = 1$ if $1 \\le j \\le i \\le 5$, and 0 otherwise. $A[i][j] = 1$ means a directed edge from $i$ to $j$.\nA directed spanning tree rooted at $r$ is a subgraph T such that the undirected version of T is a tree and T contains a directed path from $r$ to every other vertex. The number of such directed spanning trees rooted at vertex 5 is ______.",
  "exp": "Edges only go from a larger number to a smaller one, so every vertex other than 5 just needs one parent with a larger number:\n- 4: parent 5 (1 way)\n- 3: parent 4 or 5 (2 ways)\n- 2: 3 ways\n- 1: 4 ways\n\n$1 \\cdot 2 \\cdot 3 \\cdot 4 = 24$.",
  "answer": [
   24,
   24
  ]
 },
 {
  "id": "2022-q59",
  "year": "2022",
  "qno": 59,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A 100 Mbps link connects an earth station (sender) and a satellite (receiver) at an altitude of 2100 km. The signal propagates at $3 \\times 10^8$ m/s. The time taken (in milliseconds, rounded off to two decimal places) for the receiver to completely receive a packet of 1000 bytes is ______.",
  "exp": "Transmission: $\\frac{8000 \\text{ bits}}{10^8} = 0.08$ ms.\nPropagation: $\\frac{2.1 \\times 10^6}{3 \\times 10^8} = 7$ ms.\nTotal $= 7.08$ ms.",
  "answer": [
   7.07,
   7.09
  ]
 },
 {
  "id": "2022-q60",
  "year": "2022",
  "qno": 60,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "Data is transferred using TCP over a 1 Gbps link. The maximum segment lifetime (MSL) is 60 seconds. The minimum number of bits required for the sequence number field of the TCP header, to prevent the sequence number space from wrapping around during the MSL, is ______.",
  "exp": "Bytes sent in 60 s $= \\frac{10^9}{8} \\times 60 = 7.5 \\times 10^9$.\n$2^{32} \\approx 4.3 \\times 10^9$ is too small, while $2^{33} \\approx 8.6 \\times 10^9$ is enough. So **33** bits.",
  "answer": [
   33,
   33
  ]
 },
 {
  "id": "2022-q61",
  "year": "2022",
  "qno": 61,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "Processor X1 at 2 GHz has a 5-stage RISC pipeline with base CPI 1. Program P has 30% branch instructions, and control hazards cause a 2-cycle stall for every branch. Processor X2 (same clock) adds a branch predictor that completely eliminates stalls for correctly predicted branches, with no savings or extra stalls for wrong predictions. There are no structural or data hazards. If the predictor accuracy is 80%, the speedup (rounded off to two decimal places) of X2 over X1 for P is ______.",
  "exp": "CPI of X1 $= 1 + 0.3 \\times 2 = 1.6$.\nCPI of X2 $= 1 + 0.3 \\times 0.2 \\times 2 = 1.12$, since only mispredicted branches stall.\nSpeedup $= 1.6 / 1.12 \\approx 1.43$.",
  "answer": [
   1.42,
   1.45
  ]
 },
 {
  "id": "2022-q62",
  "year": "2022",
  "qno": 62,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Queue Q1 initially holds four elements a, b, c, d (a at the front), and queue Q2 is empty. The only operations allowed are Enqueue(Q, element) and Dequeue(Q). The goal is to place the elements of Q1 into Q2 in reverse order (d at the front, then c, b, a), without using any additional storage. The minimum number of Enqueue operations on **Q1** required is ______.",
  "exp": "You can rotate Q2 instead of Q1. Move a into Q2. Then for each next element x: dequeue it from Q1, enqueue it into Q2, and rotate Q2 (dequeue and re-enqueue the older elements) until x is at the front. Q2 becomes b a, then c b a, then d c b a.\n\nNo element is ever enqueued back into Q1, so the answer is **0**.",
  "answer": [
   0,
   0
  ]
 },
 {
  "id": "2022-q63",
  "year": "2022",
  "qno": 63,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "File systems A and B use contiguous allocation and linked allocation, respectively. A file of 100 blocks is stored in both. A new block is inserted in the middle of the file (between the 50th and 51st blocks), and its data is already in memory. There are enough free blocks at the end of the file, and the file control blocks are already in memory. Let $n_A$ and $n_B$ be the number of disk accesses required in A and B. The value of $n_A + n_B$ is ______.",
  "exp": "- **Contiguous:** Shift blocks 51–100 one place right, which takes 50 reads + 50 writes. Then write the new block: $n_A = 101$.\n- **Linked:** Read blocks 1–50 to reach the 50th (50 reads), write the new block pointing to the old 51st (1), then rewrite the 50th block's pointer (1): $n_B = 52$.\n\nTotal $= 153$.",
  "answer": [
   153,
   153
  ]
 },
 {
  "id": "2022-q64",
  "year": "2022",
  "qno": 64,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A demand paging system has four page frames (initially empty) and uses LRU page replacement. For the reference string\n\n`7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1`\n\nthe page fault rate (number of page faults ÷ number of memory accesses, rounded off to one decimal place) is ______.",
  "exp": "Simulating LRU with 4 frames:\n- **Faults:** 7, 2, 3, 5, 4 (evicts 7), 6 (evicts 2), 7 (evicts 5), 1 (evicts 3), 5 (evicts 4), for 9 faults in total.\n- **Hits:** 7, 2, 3, 7, 6 and 1.\n\nRate $= 9/15 = 0.6$.",
  "answer": [
   0.6,
   0.6
  ]
 },
 {
  "id": "2022-q65",
  "year": "2022",
  "qno": 65,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following grammar with translation rules:\n$S \\to S_1 \\# T$ { S.val = S₁.val × T.val }\n$S \\to T$ { S.val = T.val }\n$T \\to T_1 \\% R$ { T.val = T₁.val ÷ R.val }\n$T \\to R$ { T.val = R.val }\n$R \\to id$ { R.val = id.val }\n\nHere # and % are operators, and id is a token representing an integer. Using this scheme, the computed value of S.val at the root of the parse tree for `20#10%5#8%2%2` is ______.",
  "exp": "% sits lower in the grammar, so it binds tighter than #. Both operators are left-associative.\nThe expression is $20 \\times (10 \\div 5) \\times ((8 \\div 2) \\div 2) = 20 \\times 2 \\times 2 = 80$.",
  "answer": [
   80,
   80
  ]
 },
 {
  "id": "2021set1-qGA1",
  "year": "2021 Set 1",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The ratio of boys to girls in a class is 7 to 3. Among the options below, an acceptable value for the total number of students in the class is:",
  "exp": "With a 7 : 3 ratio, the class has 7k boys and 3k girls, so 10k students in total. Only 50 is a multiple of 10.",
  "options": [
   "21",
   "37",
   "50",
   "73"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-qGA3",
  "year": "2021 Set 1",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following sentences:\n(i) Everybody in the class is prepared for the exam.\n(ii) Babu invited Danish to his home because he enjoys playing chess.\n\nWhich of the following is the CORRECT observation about the above two sentences?",
  "exp": "*Everybody* takes a singular verb, so (i) is correct. In (ii), *he* could mean Babu or Danish, so it is ambiguous.",
  "options": [
   "(i) is grammatically correct and (ii) is unambiguous",
   "(i) is grammatically incorrect and (ii) is unambiguous",
   "(i) is grammatically correct and (ii) is ambiguous",
   "(i) is grammatically incorrect and (ii) is ambiguous"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-qGA5",
  "year": "2021 Set 1",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "_____ is to surgery as writer is to ________\n\nWhich one of the following options maintains a similar logical relation in the above sentence?",
  "exp": "A doctor performs surgery, and a writer produces a book: person and the work they do.",
  "options": [
   "Plan, outline",
   "Hospital, library",
   "Doctor, book",
   "Medicine, grammar"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-qGA6",
  "year": "2021 Set 1",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "We have 2 rectangular sheets of paper, M and N, of dimensions 6 cm × 1 cm each. Sheet M is rolled to form an open cylinder by bringing the short edges of the sheet together. Sheet N is cut into equal square patches and assembled to form the largest possible closed cube. Assuming the ends of the cylinder are closed, the ratio of the volume of the cylinder to that of the cube is __________",
  "exp": "- **Cylinder:** the 6 cm edge becomes the circumference, so $r = \\frac{3}{\\pi}$ and the height is 1. $V = \\pi r^2 h = \\frac{9}{\\pi}$.\n- **Cube:** 6 squares of 1 cm × 1 cm give a cube of side 1, so $V = 1$.\n\nRatio $= \\frac{9}{\\pi}$.",
  "options": [
   "$\\frac{\\pi}{2}$",
   "$\\frac{3}{\\pi}$",
   "$\\frac{9}{\\pi}$",
   "$3\\pi$"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-qGA7",
  "year": "2021 Set 1",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "| Item | Cost (₹) | Profit % | Marked Price (₹) |\n|---|---|---|---|\n| P | 5,400 | --- | 5,860 |\n| Q | --- | 25 | 10,000 |\n\nThe ratio of cost of item P to cost of item Q is 3 : 4. Discount is the difference between the marked price and the selling price. Profit % = (Selling price − Cost) / Cost × 100.\n\nThe discount on item Q, as a percentage of its marked price, is ______",
  "exp": "- Cost of Q $= 5400 \\times \\frac43 = 7200$.\n- 25% profit gives a selling price of $7200 \\times 1.25 = 9000$.\n- Discount $= 10000 - 9000 = 1000$, which is **10%** of the marked price.",
  "options": [
   "25",
   "12.5",
   "10",
   "5"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-qGA8",
  "year": "2021 Set 1",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "There are five bags each containing identical sets of ten distinct chocolates. One chocolate is picked from each bag. The probability that at least two chocolates are identical is ___________",
  "exp": "$P(\\text{all 5 different}) = \\frac{10 \\cdot 9 \\cdot 8 \\cdot 7 \\cdot 6}{10^5} = 0.3024$.\n$P(\\text{at least two identical}) = 1 - 0.3024 = 0.6976$.",
  "options": [
   "0.3024",
   "0.4235",
   "0.6976",
   "0.8125"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-qGA9",
  "year": "2021 Set 1",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Statement 1: All bacteria are microorganisms.\nStatement 2: All pathogens are microorganisms.\nConclusion I: Some pathogens are bacteria.\nConclusion II: All pathogens are not bacteria.\n\nBased on the above statements and conclusions, which one of the following options is logically CORRECT?",
  "exp": "Both groups sit inside \"microorganisms\", but nothing links bacteria and pathogens to each other, so neither conclusion follows for certain. Read as a pair, though, one of them must be true. The official key accepts both C and D.",
  "options": [
   "Only conclusion I is correct",
   "Only conclusion II is correct",
   "Either conclusion I or II is correct.",
   "Neither conclusion I nor II is correct."
  ],
  "answer": 2,
  "alt": [
   [
    3
   ]
  ]
 },
 {
  "id": "2021set1-qGA10",
  "year": "2021 Set 1",
  "qno": "GA10",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Some people suggest anti-obesity measures (AOM) such as displaying calorie information in restaurant menus. Such measures sidestep addressing the core problems that cause obesity: poverty and income inequality.\n\nWhich one of the following statements summarizes the passage?",
  "exp": "*Sidestep the core problems* means the measures only treat the surface of the problem.",
  "options": [
   "The proposed AOM addresses the core problems that cause obesity.",
   "If obesity reduces, poverty will naturally reduce, since obesity causes poverty.",
   "AOM are addressing the core problems and are likely to succeed.",
   "AOM are addressing the problem superficially."
  ],
  "answer": 3
 },
 {
  "id": "2021set1-q1",
  "year": "2021 Set 1",
  "qno": 1,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Suppose that $L_1$ is a regular language and $L_2$ is a context-free language. Which one of the following languages is NOT necessarily context-free?",
  "exp": "$L_1 - L_2 = L_1 \\cap \\overline{L_2}$. CFLs are not closed under complement, so $\\overline{L_2}$ may not be context-free. The other three are always CF (regular ∩ CFL, concatenation and union).",
  "options": [
   "$L_1 \\cap L_2$",
   "$L_1 \\cdot L_2$",
   "$L_1 - L_2$",
   "$L_1 \\cup L_2$"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q2",
  "year": "2021 Set 1",
  "qno": 2,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Let P be an array containing n integers. Let t be the lowest upper bound on the number of comparisons of the array elements required to find the minimum and maximum values in an arbitrary array of n elements. Which one of the following choices is correct?",
  "exp": "Compare elements in pairs: the smaller goes against the current min and the larger against the current max. That costs 3 comparisons per 2 elements, about $\\lceil 3n/2 \\rceil - 2$ in total, which is more than $n$ but at most $3\\lceil n/2 \\rceil$.",
  "options": [
   "$t > 2n - 2$",
   "$t > 3\\lceil \\frac n2 \\rceil$ and $t \\le 2n - 2$",
   "$t > n$ and $t \\le 3\\lceil \\frac n2 \\rceil$",
   "$t > \\lceil \\log_2 n \\rceil$ and $t \\le n$"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q3",
  "year": "2021 Set 1",
  "qno": 3,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following three functions: $f_1 = 10^n$, $f_2 = n^{\\log n}$, $f_3 = n^{\\sqrt n}$. Which one of the following options arranges the functions in the increasing order of asymptotic growth rate?",
  "exp": "Compare logarithms:\n- $\\log f_2 = \\log^2 n$\n- $\\log f_3 = \\sqrt n \\log n$\n- $\\log f_1 = n \\log 10$\n\nSince $\\log^2 n < \\sqrt n \\log n < n$, the order is $f_2, f_3, f_1$.",
  "options": [
   "$f_3, f_2, f_1$",
   "$f_2, f_1, f_3$",
   "$f_1, f_2, f_3$",
   "$f_2, f_3, f_1$"
  ],
  "answer": 3
 },
 {
  "id": "2021set1-q4",
  "year": "2021 Set 1",
  "qno": 4,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements.\nS1: The sequence of procedure calls corresponds to a preorder traversal of the activation tree.\nS2: The sequence of procedure returns corresponds to a postorder traversal of the activation tree.\n\nWhich one of the following options is correct?",
  "exp": "A procedure is called before its children (preorder) and returns only after all its children return (postorder). Both statements are true.",
  "options": [
   "S1 is true and S2 is false",
   "S1 is false and S2 is true",
   "S1 is true and S2 is true",
   "S1 is false and S2 is false"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q5",
  "year": "2021 Set 1",
  "qno": 5,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements.\nS1: Every SLR(1) grammar is unambiguous but there are certain unambiguous grammars that are not SLR(1).\nS2: For any context-free grammar, there is a parser that takes at most $O(n^3)$ time to parse a string of length n.\n\nWhich one of the following options is correct?",
  "exp": "Any grammar with a conflict-free SLR table is unambiguous, but some unambiguous grammars still have SLR conflicts, so S1 is true. CYK or Earley parse any CFG in $O(n^3)$, so S2 is true.",
  "options": [
   "S1 is true and S2 is false",
   "S1 is false and S2 is true",
   "S1 is true and S2 is true",
   "S1 is false and S2 is false"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q6",
  "year": "2021 Set 1",
  "qno": 6,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Let the representation of a number in base 3 be 210. What is the hexadecimal representation of the number?",
  "exp": "$(210)_3 = 2\\cdot9 + 1\\cdot3 + 0 = 21 = 16 + 5 = (15)_{16}$.",
  "options": [
   "15",
   "21",
   "D2",
   "528"
  ],
  "answer": 0
 },
 {
  "id": "2021set1-q7",
  "year": "2021 Set 1",
  "qno": 7,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let p and q be two propositions. Consider the following two formulae:\n$S_1: (\\lnot p \\wedge (p \\vee q)) \\to q$\n$S_2: q \\to (\\lnot p \\wedge (p \\vee q))$\nWhich one of the following choices is correct?",
  "exp": "$S_1$ is disjunctive syllogism (if $p$ is false and $p \\vee q$ holds, then $q$), so it is a tautology. $S_2$ fails when $p = q = T$: the right side becomes $F$.",
  "options": [
   "Both $S_1$ and $S_2$ are tautologies.",
   "$S_1$ is a tautology but $S_2$ is not a tautology.",
   "$S_1$ is not a tautology but $S_2$ is a tautology.",
   "Neither $S_1$ nor $S_2$ is a tautology."
  ],
  "answer": 1
 },
 {
  "id": "2021set1-q8",
  "year": "2021 Set 1",
  "qno": 8,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following two statements.\nS1: Destination MAC address of an ARP reply is a broadcast address.\nS2: Destination MAC address of an ARP request is a broadcast address.\nWhich one of the following choices is correct?",
  "exp": "An ARP request goes to everyone (FF:FF:FF:FF:FF:FF) because the sender doesn't know the MAC yet. The reply is sent directly (unicast) to the requester.",
  "options": [
   "Both S1 and S2 are true.",
   "S1 is true and S2 is false.",
   "S1 is false and S2 is true.",
   "Both S1 and S2 are false."
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q9",
  "year": "2021 Set 1",
  "qno": 9,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the array: 23, 32, 45, 69, 72, 73, 89, 97. Which algorithm out of the following options uses the least number of comparisons (among the array elements) to sort the above array in ascending order?",
  "exp": "The array is already sorted. Insertion sort then makes only n − 1 = 7 comparisons. Selection sort always makes n(n−1)/2, mergesort makes about n log n, and quicksort with the last pivot hits its worst case on sorted input.",
  "options": [
   "Selection sort",
   "Mergesort",
   "Insertion sort",
   "Quicksort using the last element as pivot"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q10",
  "year": "2021 Set 1",
  "qno": 10,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "A binary search tree T contains n distinct elements. What is the time complexity of picking an element in T that is smaller than the maximum element in T?",
  "exp": "Look at the root and one of its children. If the root has a left child, that child is smaller than the root. Otherwise the root is smaller than its right child. Either way you get a non-maximum element in constant time.",
  "options": [
   "$\\Theta(n \\log n)$",
   "$\\Theta(n)$",
   "$\\Theta(\\log n)$",
   "$\\Theta(1)$"
  ],
  "answer": 3
 },
 {
  "id": "2021set1-q11",
  "year": "2021 Set 1",
  "qno": 11,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "In the context of operating systems, which of the following statements is/are correct with respect to paging?",
  "exp": "Any free frame can hold any page, so there is no external fragmentation. Page tables use memory, which is an overhead. Bigger pages waste more space in the last page, so page size does affect internal fragmentation. Multi-level paging is about table size, not mixed page sizes.",
  "options": [
   "Paging helps solve the issue of external fragmentation.",
   "Page size has no impact on internal fragmentation.",
   "Paging incurs memory overheads.",
   "Multi-level paging is necessary to support pages of different sizes."
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2021set1-q12",
  "year": "2021 Set 1",
  "qno": 12,
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 1,
  "q": "Let $\\langle M \\rangle$ denote an encoding of an automaton M, with $\\Sigma = \\{0, 1\\}$. Which of the following languages is/are NOT recursive?",
  "exp": "DFA emptiness and universality are decidable (check reachability of final or non-final states). PDA emptiness is decidable too. Whether a PDA accepts every string (CFG universality) is undecidable.",
  "options": [
   "$L = \\{\\langle M \\rangle \\mid M$ is a DFA such that $L(M) = \\emptyset\\}$",
   "$L = \\{\\langle M \\rangle \\mid M$ is a DFA such that $L(M) = \\Sigma^*\\}$",
   "$L = \\{\\langle M \\rangle \\mid M$ is a PDA such that $L(M) = \\emptyset\\}$",
   "$L = \\{\\langle M \\rangle \\mid M$ is a PDA such that $L(M) = \\Sigma^*\\}$"
  ],
  "answer": [
   3
  ]
 },
 {
  "id": "2021set1-q13",
  "year": "2021 Set 1",
  "qno": 13,
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Suppose a database system crashes again while recovering from a previous crash. Assume checkpointing is not done by the database either during the transactions or during recovery. Which of the following statements is/are correct?",
  "exp": "With no checkpoint, recovery rebuilds the same undo and redo lists from the log every time. Undo and redo are idempotent, so repeating them is safe and the database stays consistent.",
  "options": [
   "The same undo and redo list will be used while recovering again.",
   "The system cannot recover any further.",
   "All the transactions that are already undone and redone will not be recovered again.",
   "The database will become inconsistent."
  ],
  "answer": [
   0
  ]
 },
 {
  "id": "2021set1-q14",
  "year": "2021 Set 1",
  "qno": 14,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following standard C library functions will *always* invoke a system call when executed from a single-threaded process in a UNIX/Linux operating system?",
  "exp": "`exit` must ask the kernel to end the process, and `sleep` must ask it to block the process. `malloc` often reuses heap memory without a syscall, and `strlen` is pure user-space code.",
  "options": [
   "`exit`",
   "`malloc`",
   "`sleep`",
   "`strlen`"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2021set1-q15",
  "year": "2021 Set 1",
  "qno": 15,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Consider a linear list based directory implementation in a file system. Each directory is a list of nodes, where each node contains the file name along with the file metadata, such as the list of pointers to the data blocks. Consider a given directory `foo`. Which of the following operations will necessarily require a full scan of `foo` for successful completion?",
  "exp": "Creating or renaming must confirm that no other file already has the new name, so the whole list must be scanned. Deleting or opening can stop as soon as the file is found.",
  "options": [
   "Creation of a new file in `foo`",
   "Deletion of an existing file from `foo`",
   "Renaming of an existing file in `foo`",
   "Opening of an existing file in `foo`"
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2021set1-q16",
  "year": "2021 Set 1",
  "qno": 16,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "In an undirected connected planar graph G, there are eight vertices and five faces. The number of edges in G is ______.",
  "exp": "Euler's formula: $V - E + F = 2$, so $8 - E + 5 = 2$ and $E = 11$.",
  "answer": [
   11,
   11
  ]
 },
 {
  "id": "2021set1-q18",
  "year": "2021 Set 1",
  "qno": 18,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The lifetime of a component of a certain type is a random variable whose probability density function is exponentially distributed with parameter 2. For a randomly picked component of this type, the probability that its lifetime exceeds the expected lifetime (rounded to 2 decimal places) is ______.",
  "exp": "For an exponential with rate $\\lambda$, the mean is $1/\\lambda$ and $P(X > 1/\\lambda) = e^{-\\lambda \\cdot 1/\\lambda} = e^{-1} \\approx 0.37$, whatever $\\lambda$ is.",
  "answer": [
   0.35,
   0.39
  ]
 },
 {
  "id": "2021set1-q19",
  "year": "2021 Set 1",
  "qno": 19,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "There are 6 jobs with distinct difficulty levels, and 3 computers with distinct processing speeds. Each job is assigned to a computer such that:\n- The fastest computer gets the toughest job and the slowest computer gets the easiest job.\n- Every computer gets at least one job.\n\nThe number of ways in which this can be done is ______.",
  "exp": "Two jobs are fixed. The other 4 jobs can go to any of the 3 computers ($3^4 = 81$), but the middle computer must get at least one. Subtract the cases where it gets none ($2^4 = 16$): $81 - 16 = 65$.",
  "answer": [
   65,
   65
  ]
 },
 {
  "id": "2021set1-q20",
  "year": "2021 Set 1",
  "qno": 20,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The value of $\\displaystyle\\lim_{x \\to -3} \\frac{\\sqrt{2x + 22} - 4}{x + 3}$ (rounded to 2 decimal places) is ______.",
  "exp": "At $x = -3$ it is $\\frac00$. Multiply by the conjugate: $\\frac{(2x+22) - 16}{(x+3)(\\sqrt{2x+22} + 4)} = \\frac{2}{\\sqrt{2x+22} + 4} \\to \\frac{2}{8} = 0.25$.",
  "answer": [
   0.25,
   0.25
  ]
 },
 {
  "id": "2021set1-q21",
  "year": "2021 Set 1",
  "qno": 21,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following sequence of operations on an empty stack:\n`push(54); push(52); pop(); push(55); push(62); s = pop();`\n\nConsider the following sequence of operations on an empty queue:\n`enqueue(21); enqueue(24); dequeue(); enqueue(28); enqueue(32); q = dequeue();`\n\nThe value of s + q is ______.",
  "exp": "Stack: after the operations it holds 54, 55, 62, so `s = 62`. Queue: 21 is removed, leaving 24, 28, 32, so `q = 24`. Sum = **86**.",
  "answer": [
   86,
   86
  ]
 },
 {
  "id": "2021set1-q22",
  "year": "2021 Set 1",
  "qno": 22,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A computer system has a byte-addressable primary memory of size $2^{32}$ bytes and a direct-mapped cache of size 32 KB ($1\\text{ KB} = 2^{10}$ bytes), with each cache block of size 64 bytes. The size of the tag field is ______ bits.",
  "exp": "Offset $= \\log_2 64 = 6$ bits. Lines $= 2^{15}/2^6 = 2^9$, so the index is 9 bits. Tag $= 32 - 9 - 6 = 17$.",
  "answer": [
   17,
   17
  ]
 },
 {
  "id": "2021set1-q23",
  "year": "2021 Set 1",
  "qno": 23,
  "subject": "Databases",
  "type": "NAT",
  "marks": 1,
  "q": "A relation $r(A, B)$ has 1200 tuples. Attribute A has integer values ranging from 6 to 20, and attribute B has integer values ranging from 1 to 20. Assume A and B are independently distributed. The estimated number of tuples in the output of $\\sigma_{(A > 10) \\vee (B = 18)}(r)$ is ______.",
  "exp": "A takes 15 values, of which 11–20 (10 values) satisfy $A > 10$: $P = \\frac23$. $P(B = 18) = \\frac1{20}$.\n$P(A>10 \\vee B=18) = \\frac23 + \\frac1{20} - \\frac23 \\cdot \\frac1{20} = \\frac{41}{60}$.\nEstimate $= 1200 \\times \\frac{41}{60} = 820$. (The official key also accepts 205.)",
  "answer": [
   [
    819,
    820
   ],
   [
    205,
    205
   ]
  ]
 },
 {
  "id": "2021set1-q24",
  "year": "2021 Set 1",
  "qno": 24,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following representation of a number in IEEE 754 single-precision floating point format with a bias of 127:\n\nS: 1   E: 10000001   F: 11110000000000000000000\n\nThe decimal value corresponding to this representation (rounded to 2 decimal places) is ______.",
  "exp": "- Exponent $= 129 - 127 = 2$.\n- Mantissa $= 1.1111_2 = 1.9375$.\n- With the sign bit, the value is $-1.9375 \\times 2^2 = -7.75$.",
  "answer": [
   -7.75,
   -7.75
  ]
 },
 {
  "id": "2021set1-q25",
  "year": "2021 Set 1",
  "qno": 25,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "Three processes arrive at time zero with CPU bursts of 16, 20 and 10 milliseconds. If the scheduler has prior knowledge about the length of the CPU bursts, the minimum achievable average waiting time for these three processes in a non-preemptive scheduler (rounded to nearest integer) is ______ milliseconds.",
  "exp": "Shortest Job First minimises waiting: run 10, then 16, then 20. The waits are 0, 10 and 26, so the average is $36/3 = 12$ ms.",
  "answer": [
   12,
   12
  ]
 },
 {
  "id": "2021set1-q26",
  "year": "2021 Set 1",
  "qno": 26,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following grammar (a series of declarations followed by expressions) and its syntax directed translation (SDT) actions:\n```\nP → D* E*\nD → int ID   {record that ID.lexeme is of type int}\nD → bool ID  {record that ID.lexeme is of type bool}\nE → E1 + E2  {check that E1.type = E2.type = int; set E.type := int}\nE → !E1      {check that E1.type = bool; set E.type := bool}\nE → ID       {set E.type := int}\n```\nWith respect to the above grammar, which one of the following choices is correct?",
  "exp": "`E → ID` always sets the type to int and never looks up the declared type. So a bool variable used in `!x` fails the check, while integer programs are handled correctly.",
  "options": [
   "The actions can be used to correctly type-check any syntactically correct program.",
   "The actions can be used to type-check syntactically correct integer variable declarations and integer expressions.",
   "The actions can be used to type-check syntactically correct boolean variable declarations and boolean expressions.",
   "The actions will lead to an infinite loop."
  ],
  "answer": 1
 },
 {
  "id": "2021set1-q27",
  "year": "2021 Set 1",
  "qno": 27,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "The relation empAge(<u>empNo</u>, age) records the age of 500 employees of a company. Consider the relational algebra expression:\n$\\Pi_{empNo}\\big(empAge \\bowtie_{(age > age1)} \\rho_{empNo1,\\,age1}(empAge)\\big)$\nWhat does the above expression generate?",
  "exp": "The join keeps an employee if there is at least one other employee who is younger. That is everyone except those with the minimum age.",
  "options": [
   "Employee numbers of only those employees whose age is the maximum.",
   "Employee numbers of only those employees whose age is more than the age of exactly one other employee.",
   "Employee numbers of all employees whose age is not the minimum.",
   "Employee numbers of all employees whose age is the minimum."
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q29",
  "year": "2021 Set 1",
  "qno": 29,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "A 12-bit Hamming codeword with 8 data bits and 4 check bits is $d_8d_7d_6d_5c_8d_4d_3d_2c_4d_1c_2c_1$ (even parity), where:\n\n| $d_8$ | $d_7$ | $d_6$ | $d_5$ | $d_4$ | $d_3$ | $d_2$ | $d_1$ |\n|---|---|---|---|---|---|---|---|\n| 1 | 1 | 0 | x | 0 | 1 | 0 | 1 |\n\n| $c_8$ | $c_4$ | $c_2$ | $c_1$ |\n|---|---|---|---|\n| y | 0 | 1 | 0 |\n\nWhich one of the following choices gives the correct values of x and y?",
  "exp": "Positions from the right: 1 = $c_1$, 2 = $c_2$, 3 = $d_1$, 4 = $c_4$, 5 = $d_2$, 6 = $d_3$, 7 = $d_4$, 8 = $c_8$, 9 = $d_5$, 10 = $d_6$, 11 = $d_7$, 12 = $d_8$.\n- $c_1$ covers 1, 3, 5, 7, 9, 11: $0 + 1 + 0 + 0 + x + 1$ must be even, so $x = 0$.\n- $c_8$ covers 8–12: $y + 0 + 0 + 1 + 1$ must be even, so $y = 0$.",
  "options": [
   "x is 0 and y is 0.",
   "x is 0 and y is 1.",
   "x is 1 and y is 0.",
   "x is 1 and y is 1."
  ],
  "answer": 0
 },
 {
  "id": "2021set1-q30",
  "year": "2021 Set 1",
  "qno": 30,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the recurrence $T(n) = T(n/2) + T(2n/5) + 7n$ for $n > 0$, and $T(0) = 1$. Which one of the following options is correct?",
  "exp": "Each level of the recursion does at most $\\frac12 + \\frac25 = 0.9$ times the work of the level above. The costs form a decreasing geometric series dominated by the top level, so $T(n) = \\Theta(n)$.",
  "options": [
   "$T(n) = \\Theta(n^{5/2})$",
   "$T(n) = \\Theta(n \\log n)$",
   "$T(n) = \\Theta(n)$",
   "$T(n) = \\Theta((\\log n)^{5/2})$"
  ],
  "answer": 2
 },
 {
  "id": "2021set1-q31",
  "year": "2021 Set 1",
  "qno": 31,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following context-free grammar where the set of terminals is $\\{a, b, c, d, f\\}$:\n$S \\to d\\,a\\,T \\mid R\\,f$\n$T \\to a\\,S \\mid b\\,a\\,T \\mid \\epsilon$\n$R \\to c\\,a\\,T\\,R \\mid \\epsilon$\n\nThe following is a partially-filled LL(1) parsing table:\n\n| | a | b | c | d | f | ＄ (end) |\n|---|---|---|---|---|---|---|\n| S | | | ① | S → daT | ② | |\n| T | T → aS | T → baT | ③ | | T → ε | ④ |\n| R | | | R → caTR | | R → ε | |\n\nWhich one of the following choices represents the correct combination for the numbered cells (\"blank\" means empty)?",
  "exp": "- FIRST($Rf$) $= \\{c, f\\}$, so $S \\to Rf$ goes in both (S, c) and (S, f).\n- $T \\to \\epsilon$ goes under FOLLOW(T). T ends S, and S ends T, so FOLLOW(T) includes FOLLOW(S) = {＄}. T also appears before R in $R \\to caTR$, so it includes FIRST(R) $= \\{c\\}$ and FOLLOW(R) $= \\{f\\}$.\n- So $T \\to \\epsilon$ goes in (T, c) and (T, ＄).",
  "options": [
   "① S → Rf  ② S → Rf  ③ T → ε  ④ T → ε",
   "① blank  ② S → Rf  ③ T → ε  ④ T → ε",
   "① S → Rf  ② blank  ③ blank  ④ T → ε",
   "① blank  ② S → Rf  ③ blank  ④ blank"
  ],
  "answer": 0
 },
 {
  "id": "2021set1-q32",
  "year": "2021 Set 1",
  "qno": 32,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $r_i(z)$ and $w_i(z)$ denote read and write operations on data item z by transaction $T_i$. Consider the two schedules:\n$S_1: r_1(x)\\,r_1(y)\\,r_2(x)\\,r_2(y)\\,w_2(y)\\,w_1(x)$\n$S_2: r_1(x)\\,r_2(x)\\,r_2(y)\\,w_2(y)\\,r_1(y)\\,w_1(x)$\nWhich one of the following options is correct?",
  "exp": "- $S_1$: $r_1(y)$ before $w_2(y)$ gives $T_1 \\to T_2$, and $r_2(x)$ before $w_1(x)$ gives $T_2 \\to T_1$. That is a cycle, so it is not serializable.\n- $S_2$: $r_2(x)$ before $w_1(x)$ and $w_2(y)$ before $r_1(y)$ both give $T_2 \\to T_1$. There is no cycle, so it is serializable.",
  "options": [
   "$S_1$ is conflict serializable, and $S_2$ is not conflict serializable.",
   "$S_1$ is not conflict serializable, and $S_2$ is conflict serializable.",
   "Both $S_1$ and $S_2$ are conflict serializable.",
   "Neither $S_1$ nor $S_2$ is conflict serializable."
  ],
  "answer": 1
 },
 {
  "id": "2021set1-q33",
  "year": "2021 Set 1",
  "qno": 33,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the relation $R(P, Q, S, T, X, Y, Z, W)$ with functional dependencies $PQ \\to X$, $P \\to YX$, $Q \\to Y$, $Y \\to ZW$. Consider two decompositions:\n$D_1$: $R = [(P,Q,S,T);\\ (P,T,X);\\ (Q,Y);\\ (Y,Z,W)]$\n$D_2$: $R = [(P,Q,S);\\ (T,X);\\ (Q,Y);\\ (Y,Z,W)]$\nWhich one of the following options is correct?",
  "exp": "- $D_1$: Join (PQST) with (PTX) on PT. Since $P \\to X$, PT is a key of PTX, so the join is lossless. Then join (QY) on Q ($Q \\to Y$), then (YZW) on Y ($Y \\to ZW$). Each step is lossless.\n- $D_2$: (T, X) shares no attribute with the other parts, so joining it is a cross product. That is lossy.",
  "options": [
   "$D_1$ is a lossless decomposition, but $D_2$ is a lossy decomposition.",
   "$D_1$ is a lossy decomposition, but $D_2$ is a lossless decomposition.",
   "Both $D_1$ and $D_2$ are lossless decompositions.",
   "Both $D_1$ and $D_2$ are lossy decompositions."
  ],
  "answer": 0
 },
 {
  "id": "2021set1-q34",
  "year": "2021 Set 1",
  "qno": 34,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let G be a group of order 6, and H be a subgroup of G such that 1 < |H| < 6. Which one of the following options is correct?",
  "exp": "$S_3$ has order 6 and is not cyclic, so G may not be cyclic. By Lagrange, $|H|$ is 2 or 3, which are primes, and every group of prime order is cyclic.",
  "options": [
   "Both G and H are always cyclic.",
   "G may not be cyclic, but H is always cyclic.",
   "G is always cyclic, but H may not be cyclic.",
   "Both G and H may not be cyclic."
  ],
  "answer": 1
 },
 {
  "id": "2021set1-q35",
  "year": "2021 Set 1",
  "qno": 35,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the two statements.\n$S_1$: There exist random variables X and Y such that $\\big(\\mathbb{E}[(X - \\mathbb{E}(X))(Y - \\mathbb{E}(Y))]\\big)^2 > \\text{Var}[X]\\,\\text{Var}[Y]$\n$S_2$: For all random variables X and Y, $\\text{Cov}[X, Y] = \\mathbb{E}\\big[\\,|X - \\mathbb{E}[X]|\\;|Y - \\mathbb{E}[Y]|\\,\\big]$\nWhich one of the following choices is correct?",
  "exp": "$S_1$ says $\\text{Cov}^2 > \\text{Var}\\cdot\\text{Var}$, which the Cauchy–Schwarz inequality forbids. $S_2$ would make covariance always ≥ 0, but covariance can be negative (e.g. $Y = -X$). Both are false.",
  "options": [
   "Both $S_1$ and $S_2$ are true.",
   "$S_1$ is true, but $S_2$ is false.",
   "$S_1$ is false, but $S_2$ is true.",
   "Both $S_1$ and $S_2$ are false."
  ],
  "answer": 3
 },
 {
  "id": "2021set1-q36",
  "year": "2021 Set 1",
  "qno": 36,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $G = (V, E)$ be an undirected unweighted connected graph. Its diameter is $\\text{diam}(G) = \\max_{u,v} \\{\\text{length of the shortest path between } u \\text{ and } v\\}$. Let M be the adjacency matrix of G. Define graph $G_2$ on the same vertices with adjacency matrix N, where $N_{ij} = 1$ if $M_{ij} > 0$ or $P_{ij} > 0$ (with $P = M^2$), and 0 otherwise.\nWhich one of the following statements is true?",
  "exp": "In $G_2$, two vertices are adjacent if they are within distance 2 in G. A shortest path of length $d$ can be covered two steps at a time, so the new distance is $\\lceil d/2 \\rceil$.",
  "options": [
   "$\\text{diam}(G_2) \\le \\lceil \\text{diam}(G)/2 \\rceil$",
   "$\\lceil \\text{diam}(G)/2 \\rceil < \\text{diam}(G_2) < \\text{diam}(G)$",
   "$\\text{diam}(G_2) = \\text{diam}(G)$",
   "$\\text{diam}(G) < \\text{diam}(G_2) \\le 2\\,\\text{diam}(G)$"
  ],
  "answer": 0
 },
 {
  "id": "2021set1-q37",
  "year": "2021 Set 1",
  "qno": 37,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following ANSI C program.\n```c\n#include <stdio.h>\nint main()\n{\n    int i, j, count;\n    count = 0;\n    i = 0;\n    for (j = -3; j <= 3; j++)\n    {\n        if ((j >= 0) && (i++))\n            count = count + j;\n    }\n    count = count + i;\n    printf(\"%d\", count);\n    return 0;\n}\n```\nWhich one of the following options is correct?",
  "exp": "For negative j, `&&` short-circuits and `i++` never runs.\n- j = 0: `i++` returns 0 (false), and i becomes 1.\n- j = 1, 2, 3: `i++` returns a non-zero value, so count becomes 1 + 2 + 3 = 6, and i becomes 4.\n- Finally count = 6 + 4 = **10**.",
  "options": [
   "The program will not compile successfully.",
   "The program will compile successfully and output 10 when executed.",
   "The program will compile successfully and output 8 when executed.",
   "The program will compile successfully and output 13 when executed."
  ],
  "answer": 1
 },
 {
  "id": "2021set1-q39",
  "year": "2021 Set 1",
  "qno": 39,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "For a Turing machine M, $\\langle M \\rangle$ denotes its encoding. Consider:\n$L_1 = \\{\\langle M \\rangle \\mid M$ takes more than 2021 steps on all inputs$\\}$\n$L_2 = \\{\\langle M \\rangle \\mid M$ takes more than 2021 steps on some input$\\}$\nWhich one of the following options is correct?",
  "exp": "In 2021 steps a machine can read at most the first 2021 symbols. So we only need to run M for 2021 steps on the finitely many inputs of length ≤ 2021, and that answers both questions.",
  "options": [
   "Both $L_1$ and $L_2$ are decidable.",
   "$L_1$ is decidable and $L_2$ is undecidable.",
   "$L_1$ is undecidable and $L_2$ is decidable.",
   "Both $L_1$ and $L_2$ are undecidable."
  ],
  "answer": 0
 },
 {
  "id": "2021set1-q40",
  "year": "2021 Set 1",
  "qno": 40,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 2,
  "q": "Define $R_n$ as the maximum amount earned by cutting a rod of length n meters into one or more pieces of integer length and selling them. For $i > 0$, let p[i] be the price of a piece of length i: p[1] = 1, p[2] = 5, p[3] = 8, p[4] = 9, p[5] = 10, p[6] = 17, p[7] = 18.\nWhich of the following statements is/are correct about $R_7$?",
  "exp": "Checking all cuts, the best is 18, reached by {7}, {6, 1} (17 + 1) and {2, 2, 3} (5 + 5 + 8). There are three solutions, and one of them has three pieces.",
  "options": [
   "$R_7 = 18$",
   "$R_7 = 19$",
   "$R_7$ is achieved by three different solutions.",
   "$R_7$ cannot be achieved by a solution consisting of three pieces."
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2021set1-q41",
  "year": "2021 Set 1",
  "qno": 41,
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 2,
  "q": "An articulation point in a connected graph is a vertex whose removal (with its edges) disconnects the graph. Let T be a DFS tree obtained by doing DFS in a connected undirected graph G. Which of the following options is/are correct?",
  "exp": "An undirected DFS has no cross edges, so the root's subtrees connect only through the root. The root is a cut vertex exactly when it has 2 or more children. Removing a leaf leaves the rest of the tree connected, and (D) fails because a back edge can bypass u for some descendants.",
  "options": [
   "Root of T can never be an articulation point in G.",
   "Root of T is an articulation point in G if and only if it has 2 or more children.",
   "A leaf of T can be an articulation point in G.",
   "If u is an articulation point in G such that x is an ancestor of u in T and y is a descendant of u in T, then all paths from x to y in G must pass through u."
  ],
  "answer": [
   1
  ]
 },
 {
  "id": "2021set1-q42",
  "year": "2021 Set 1",
  "qno": 42,
  "subject": "Digital Logic",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the Boolean expression $F = (X + Y + Z)(\\overline{X} + Y)(\\overline{Y} + Z)$. Which of the following Boolean expressions is/are equivalent to $\\overline{F}$ (complement of F)?",
  "exp": "By De Morgan, $\\overline{F} = \\overline{X}\\,\\overline{Y}\\,\\overline{Z} + X\\overline{Y} + Y\\overline{Z}$, which is option D.\nFrom the truth table, $\\overline F = 1$ exactly when $Z = 0$, or when $X = 1, Y = 0$. That is $X\\overline{Y} + \\overline{Z}$ (option B), and option C, $(X + \\overline Z)(\\overline Y + \\overline Z)$, expands to the same thing.\n- Option A is just F with every literal complemented, not $\\overline F$.",
  "options": [
   "$(\\overline{X} + \\overline{Y} + \\overline{Z})(X + \\overline{Y})(Y + \\overline{Z})$",
   "$X\\overline{Y} + \\overline{Z}$",
   "$(X + \\overline{Z})(\\overline{Y} + \\overline{Z})$",
   "$X\\overline{Y} + Y\\overline{Z} + \\overline{X}\\,\\overline{Y}\\,\\overline{Z}$"
  ],
  "answer": [
   1,
   2,
   3
  ]
 },
 {
  "id": "2021set1-q43",
  "year": "2021 Set 1",
  "qno": 43,
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "A relation R is said to be *circular* if aRb and bRc together imply cRa. Which of the following options is/are correct?",
  "exp": "For **reflexive + circular**:\n- **Symmetric:** from aRb and bRb, circularity gives bRa.\n- **Transitive:** aRb and bRc give cRa, and symmetry turns that into aRc.\n\nThe other combinations don't guarantee reflexivity (e.g. the empty relation), so only C always gives an equivalence relation.",
  "options": [
   "If a relation S is reflexive and symmetric, then S is an equivalence relation.",
   "If a relation S is circular and symmetric, then S is an equivalence relation.",
   "If a relation S is reflexive and circular, then S is an equivalence relation.",
   "If a relation S is transitive and circular, then S is an equivalence relation."
  ],
  "answer": [
   2
  ]
 },
 {
  "id": "2021set1-q44",
  "year": "2021 Set 1",
  "qno": 44,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 2,
  "q": "A TCP server application listens on port P on host S. A TCP client is connected to the server. While the connection was active, the server machine S crashed and rebooted. Assume the client does not use the TCP keepalive timer. Which of the following behaviors is/are possible?",
  "exp": "The rebooted server has no record of the old connection. A client that only waits never finds out, so it may wait forever. The server can listen on P again. A segment for the unknown connection gets a RST, not a FIN (FIN is only sent for a graceful close).",
  "options": [
   "If the client was waiting to receive a packet, it may wait indefinitely.",
   "The TCP server application on S can listen on P after reboot.",
   "If the client sends a packet after the server reboot, it will receive a RST segment.",
   "If the client sends a packet after the server reboot, it will receive a FIN segment."
  ],
  "answer": [
   0,
   1,
   2
  ]
 },
 {
  "id": "2021set1-q45",
  "year": "2021 Set 1",
  "qno": 45,
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 2,
  "q": "Hosts P and Q are connected through a router R. The MTU of the link P–R is 1500 bytes and of R–Q is 820 bytes. A TCP segment of size 1400 bytes is sent from P to Q through R, with IP identification value 0x1234. The IP header size is 20 bytes, and the Don't Fragment (DF) flag is not set. Which of the following statements is/are correct?",
  "exp": "- Each fragment on the R–Q link can carry 800 bytes of data (820 − 20, a multiple of 8). The 1400 bytes split into 800 + 600, so the second datagram is 620 bytes.\n- IP doesn't retransmit fragments. A lost fragment means TCP at P must resend the whole segment.\n- The TCP header, which holds the ports, is only in the first fragment.",
  "options": [
   "Two fragments are created at R and the IP datagram size carrying the second fragment is 620 bytes.",
   "If the second fragment is lost, R will resend the fragment with the IP identification value 0x1234.",
   "If the second fragment is lost, P is required to resend the whole TCP segment.",
   "TCP destination port can be determined by analysing *only* the second fragment."
  ],
  "answer": [
   0,
   2
  ]
 },
 {
  "id": "2021set1-q46",
  "year": "2021 Set 1",
  "qno": 46,
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 2,
  "q": "Consider the following pseudocode, where S is a semaphore initialized to 5 in line 2 and counter is a shared variable initialized to 0 in line 1. The increment in line 7 is *not* atomic.\n```\n1. int counter = 0;\n2. Semaphore S = init(5);\n3. void parop(void)\n4. {\n5.     wait(S);\n6.     wait(S);\n7.     counter++;\n8.     signal(S);\n9.     signal(S);\n10.}\n```\nIf five threads execute parop concurrently, which of the following program behavior(s) is/are possible?",
  "exp": "- **5:** If the threads run one after another, every increment counts.\n- **1:** Up to two threads can be inside together, so increments can be lost. A chain of overlapping lost updates can leave just 1.\n- **0:** Impossible, because whichever increment finishes last writes at least 1.\n- **Deadlock:** If all five threads do their first `wait`, S becomes 0 and every thread blocks on its second `wait`.",
  "options": [
   "The value of counter is 5 after all the threads successfully complete the execution of parop.",
   "The value of counter is 1 after all the threads successfully complete the execution of parop.",
   "The value of counter is 0 after all the threads successfully complete the execution of parop.",
   "There is a deadlock involving all the threads."
  ],
  "answer": [
   0,
   1,
   3
  ]
 },
 {
  "id": "2021set1-q48",
  "year": "2021 Set 1",
  "qno": 48,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following ANSI C function:\n```c\nint SimpleFunction(int Y[], int n, int x)\n{\n    int total = Y[0], loopIndex;\n    for (loopIndex = 1; loopIndex <= n - 1; loopIndex++)\n        total = x * total + Y[loopIndex];\n    return total;\n}\n```\nLet Z be an array of 10 elements with Z[i] = 1 for all 0 ≤ i ≤ 9. The value returned by SimpleFunction(Z, 10, 2) is ______.",
  "exp": "This is Horner's rule evaluating $1 + 2 + 2^2 + \\dots + 2^9$, i.e. the binary number 1111111111. That equals $2^{10} - 1 = 1023$.",
  "answer": [
   1023,
   1023
  ]
 },
 {
  "id": "2021set1-q49",
  "year": "2021 Set 1",
  "qno": 49,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the sliding window flow-control protocol between a sender and a receiver over a full-duplex error-free link. Assume:\n- Processing time for data frames at the receiver and ACK frames at the sender is negligible.\n- The sender has infinitely many frames to send.\n- Data frames are 2,000 bits and acknowledgement frames are 10 bits.\n- The link rate in each direction is 1 Mbps.\n- The one-way propagation delay is 100 milliseconds.\n\nThe minimum value of the sender's window size (in frames, rounded to the nearest integer) needed to achieve a link utilization of 50% is ______.",
  "exp": "- Data frame transmission time: $2000/10^6 = 2$ ms. ACK: 0.01 ms.\n- One cycle $= 2 + 100 + 0.01 + 100 = 202.01$ ms.\n- Utilisation $= \\frac{W \\times 2}{202.01} = 0.5$, so $W \\approx 50.5$, i.e. about **51** frames.",
  "answer": [
   50,
   52
  ]
 },
 {
  "id": "2021set1-q50",
  "year": "2021 Set 1",
  "qno": 50,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C code segment:\n```c\na = b + c;\ne = a + 1;\nd = b + c;\nf = d + 1;\ng = e + f;\n```\nIn a compiler, this code segment is represented internally as a directed acyclic graph (DAG). The number of nodes in the DAG is ______.",
  "exp": "The leaves are `b`, `c` and `1`. Then:\n- one `+` node for `b + c` (shared by a and d),\n- one `+` node for `(b + c) + 1` (shared by e and f, since d is the same node as a),\n- one `+` node for `g = e + f`, with both operands pointing to the same node.\n\nThat is 3 + 3 = **6** nodes.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2021set1-q51",
  "year": "2021 Set 1",
  "qno": 51,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "A pushdown automaton over input alphabet $\\{a, b\\}$ with stack alphabet $\\{\\#, A\\}$ has states $q_0$ (start), $q_1$, $q_2$ and $q_3$ (accepting). A label \"$x, X \\to Y$\" means: read $x$, pop $X$, push $Y$.\n- $q_0 \\to q_1$ on $\\epsilon, \\epsilon \\to \\#$\n- $q_1$ loops on $a, \\epsilon \\to A$\n- $q_1 \\to q_2$ on $\\epsilon, \\epsilon \\to \\epsilon$\n- $q_2$ loops on $b, A \\to \\epsilon$\n- $q_2 \\to q_3$ on $\\epsilon, A \\to A$\n\nThe number of strings of length 100 accepted by this PDA is ______.",
  "exp": "Each $a$ pushes an A and each $b$ pops one. To reach $q_3$, at least one A must remain, so the PDA accepts $a^m b^n$ with $m > n$.\nWith $m + n = 100$ and $m > n$: $m = 51, 52, \\dots, 100$, which gives **50** strings.",
  "answer": [
   50,
   50
  ]
 },
 {
  "id": "2021set1-q52",
  "year": "2021 Set 1",
  "qno": 52,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The largest eigenvalue of the matrix $\\begin{pmatrix}0&1&1&1\\\\1&0&1&1\\\\1&1&0&1\\\\1&1&1&0\\end{pmatrix}$ is ______.",
  "exp": "The matrix is $J - I$, where $J$ is the all-ones matrix. $J$ has eigenvalues 4, 0, 0, 0, so $J - I$ has 3, −1, −1, −1. The largest is **3** (the all-ones vector: each row sums to 3).",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2021set1-q53",
  "year": "2021 Set 1",
  "qno": 53,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A five-stage pipeline has stage delays of 150, 120, 150, 160 and 140 nanoseconds. The registers between the pipeline stages have a delay of 5 nanoseconds each. The total time to execute 100 independent instructions on this pipeline, assuming no pipeline stalls, is ______ nanoseconds.",
  "exp": "Cycle time $= 160 + 5 = 165$ ns (slowest stage plus register delay). Cycles $= 5 + 99 = 104$, so total $= 104 \\times 165 = 17160$ ns.",
  "answer": [
   17160,
   17160
  ]
 },
 {
  "id": "2021set1-q54",
  "year": "2021 Set 1",
  "qno": 54,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "A sender transmits a signal H or L with probabilities 0.1 and 0.9. The receiver gets: H as H with probability 0.3 and H as L with probability 0.7; L as H with probability 0.8 and L as L with probability 0.2.\n\nIf the received signal is H, the probability that the transmitted signal was H (rounded to 2 decimal places) is ______.",
  "exp": "By Bayes' rule: $P(\\text{sent }H \\mid \\text{got }H) = \\frac{0.1 \\times 0.3}{0.1 \\times 0.3 + 0.9 \\times 0.8} = \\frac{0.03}{0.75} = 0.04$.",
  "answer": [
   0.04,
   0.04
  ]
 },
 {
  "id": "2021set1-q55",
  "year": "2021 Set 1",
  "qno": 55,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following instruction sequence, where R1, R2 and R3 are general purpose registers and MEMORY[X] is the content of memory location X:\n\n| Instruction | Semantics | Size (bytes) |\n|---|---|---|\n| MOV R1, (5000) | R1 ← MEMORY[5000] | 4 |\n| MOV R2, (R3) | R2 ← MEMORY[R3] | 4 |\n| ADD R2, R1 | R2 ← R1 + R2 | 2 |\n| MOV (R3), R2 | MEMORY[R3] ← R2 | 4 |\n| INC R3 | R3 ← R3 + 1 | 2 |\n| DEC R1 | R1 ← R1 − 1 | 2 |\n| BNZ 1004 | Branch if not zero to address 1004 | 2 |\n| HALT | Stop | 1 |\n\nMEMORY[5000] = 10 and R3 = 3000. Each of the memory locations 3000 to 3010 contains 50. The program starts at memory location 1000, and memory is byte addressable. After the program runs, the content of memory location 3010 is ______.",
  "exp": "The loop starts at address 1004 (the second instruction) and runs while R1 counts down from 10 to 1, which is 10 iterations. Each iteration updates MEMORY[R3] and then moves R3 forward by 1.\n\nSo locations 3000–3009 are changed, and 3010 is never touched. It still holds **50**.",
  "answer": [
   50,
   50
  ]
 },
 {
  "id": "2020-qGA1",
  "year": "2020",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Raman is confident of speaking English _____ six months as he has been practising regularly _____ the last three weeks.",
  "exp": "*Within six months* gives a time limit, and *for the last three weeks* gives a duration.",
  "options": [
   "during, for",
   "for, since",
   "for, in",
   "within, for"
  ],
  "answer": 3
 },
 {
  "id": "2020-qGA2",
  "year": "2020",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "His knowledge of the subject was excellent but his classroom performance was _____.",
  "exp": "*But* signals a contrast with *excellent*, so the blank needs a negative word.",
  "options": [
   "extremely poor",
   "good",
   "desirable",
   "praiseworthy"
  ],
  "answer": 0
 },
 {
  "id": "2020-qGA3",
  "year": "2020",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Select the word that fits the analogy:\n\nCook : Cook :: Fly : _____",
  "exp": "The verb *cook* also names the person who cooks. For *fly*, the person who flies is a *flyer*.",
  "options": [
   "Flyer",
   "Flying",
   "Flew",
   "Flighter"
  ],
  "answer": 0
 },
 {
  "id": "2020-qGA4",
  "year": "2020",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The dawn of the 21st century witnessed the melting glaciers oscillating between giving too much and too little to billions of people who depend on them for fresh water. The UN climate report estimates that without deep cuts to man-made emissions, at least 30% of the northern hemisphere's surface permafrost could melt by the end of the century. Given this situation of imminent global exodus of billions of people displaced by rising seas, nation-states need to rethink their carbon footprint for political concerns, if not for environmental ones.\n\nWhich one of the following statements can be inferred from the given passage?",
  "exp": "The passage says billions depend on glaciers for water and could be displaced. None of the other options is stated.",
  "options": [
   "Nation-states do not have environmental concerns.",
   "Nation-states are responsible for providing fresh water to billions of people.",
   "Billions of people are responsible for man-made emissions.",
   "Billions of people are affected by melting glaciers."
  ],
  "answer": 3
 },
 {
  "id": "2020-qGA6",
  "year": "2020",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Goods and Services Tax (GST) is an indirect tax introduced in India in 2017 that is imposed on the supply of goods and services, and it subsumes all indirect taxes except few. It is a destination-based tax imposed on goods and services used, and it is not imposed at the point of origin from where goods come. GST also has a few components specific to state governments, central government and Union Territories (UTs).\n\nWhich one of the following statements can be inferred from the given passage?",
  "exp": "*Destination-based, imposed on goods and services used* means it is charged where they are consumed. (A) contradicts *not at the point of origin*, (B) ignores *except few*, and (C) contradicts the UT component.",
  "options": [
   "GST is imposed on the production of goods and services.",
   "GST includes all indirect taxes.",
   "GST does not have a component specific to UT.",
   "GST is imposed at the point of usage of goods and services."
  ],
  "answer": 3
 },
 {
  "id": "2020-qGA7",
  "year": "2020",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "If P = 3, R = 27, T = 243, then Q + S = _____.",
  "exp": "Successive letters are successive powers of 3: P = $3^1$, Q = $3^2$, R = $3^3$, S = $3^4$, T = $3^5$. So Q + S = 9 + 81 = **90**.",
  "options": [
   "40",
   "80",
   "90",
   "110"
  ],
  "answer": 2
 },
 {
  "id": "2020-qGA8",
  "year": "2020",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "An annular ring has outer radius b and inner radius a. The annular space is painted with blue circles that touch both the outer and inner peripheries. If a maximum of n such circles can be painted, the unpainted area available in the annular space is _____.",
  "exp": "Each circle spans the gap, so its diameter is $b - a$ and its area is $\\frac{\\pi}{4}(b - a)^2$. Unpainted $= \\pi(b^2 - a^2) - n\\cdot\\frac{\\pi}{4}(b-a)^2$.",
  "options": [
   "$\\pi\\left[(b^2 - a^2) - \\frac{n}{4}(b-a)^2\\right]$",
   "$\\pi\\left[(b^2 - a^2) - n(b-a)^2\\right]$",
   "$\\pi\\left[(b^2 - a^2) + \\frac{n}{4}(b-a)^2\\right]$",
   "$\\pi\\left[(b^2 - a^2) + n(b-a)^2\\right]$"
  ],
  "answer": 0
 },
 {
  "id": "2020-qGA9",
  "year": "2020",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Two straight lines are drawn perpendicular to each other in the X-Y plane. If $\\alpha$ and $\\beta$ are the acute angles the straight lines make with the X-axis, then $\\alpha + \\beta$ is _____.",
  "exp": "The lines and the X-axis form a triangle with one right angle (where the lines meet). The other two angles are $\\alpha$ and $\\beta$, so they add to $90°$.",
  "options": [
   "$60°$",
   "$90°$",
   "$120°$",
   "$180°$"
  ],
  "answer": 1
 },
 {
  "id": "2020-qGA10",
  "year": "2020",
  "qno": "GA10",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A company's total revenue (in million rupees) was 500 in 2014, 700 in 2015, 800 in 2016, 600 in 2017 and 400 in 2018. If the total expenditure of the company in each year is 500 million rupees, then the aggregate profit or loss (in percentage) on the total expenditure during 2014–2018 is ____.",
  "exp": "Revenue $= 500 + 700 + 800 + 600 + 400 = 3000$. Expenditure $= 5 \\times 500 = 2500$. Profit $= 500$, which is $\\frac{500}{2500} = 20\\%$.",
  "options": [
   "16.67 % profit",
   "16.67 % loss",
   "20 % profit",
   "20 % loss"
  ],
  "answer": 2
 },
 {
  "id": "2020-q1",
  "year": "2020",
  "qno": 1,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the functions\nI. $e^{-x}$\nII. $x^2 - \\sin x$\nIII. $\\sqrt{x^3 + 1}$\nWhich of the above functions is/are increasing everywhere in [0, 1]?",
  "exp": "- I: derivative $-e^{-x} < 0$, so it is decreasing.\n- II: derivative $2x - \\cos x$ is $-1$ at $x = 0$, so it decreases near 0.\n- III: derivative $\\frac{3x^2}{2\\sqrt{x^3+1}} \\ge 0$, so it is increasing.",
  "options": [
   "III only",
   "II only",
   "II and III only",
   "I and III only"
  ],
  "answer": 0
 },
 {
  "id": "2020-q2",
  "year": "2020",
  "qno": 2,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "For parameters $a$ and $b$, both of which are $\\omega(1)$, $T(n) = T(n^{1/a}) + 1$ and $T(b) = 1$. Then $T(n)$ is",
  "exp": "After $k$ steps the argument is $n^{1/a^k}$. We stop when $n^{1/a^k} = b$, i.e. $a^k = \\log_b n$, so $k = \\log_a \\log_b n$.",
  "options": [
   "$\\Theta(\\log_a \\log_b n)$",
   "$\\Theta(\\log_{ab} n)$",
   "$\\Theta(\\log_b \\log_a n)$",
   "$\\Theta(\\log_2 \\log_2 n)$"
  ],
  "answer": 0
 },
 {
  "id": "2020-q3",
  "year": "2020",
  "qno": 3,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements.\nI. Daisy chaining is used to assign priorities in attending interrupts.\nII. When a device raises a vectored interrupt, the CPU does polling to identify the source of interrupt.\nIII. In polling, the CPU periodically checks the status bits to know if any device needs its attention.\nIV. During DMA, both the CPU and DMA controller can be bus masters at the same time.\nWhich of the above statements is/are TRUE?",
  "exp": "With a vectored interrupt, the device supplies its own vector, so no polling is needed (II false). Only one bus master can drive the bus at a time (IV false). I and III are standard facts.",
  "options": [
   "I and II only",
   "I and IV only",
   "I and III only",
   "III only"
  ],
  "answer": 2
 },
 {
  "id": "2020-q4",
  "year": "2020",
  "qno": 4,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "A single-bus CPU has registers MAR, MDR, IR, PC, R0–R7, TEMP1 and TEMP2 on a common bus. The ALU takes one operand from TEMP1 and the other from the bus, and writes its result into TEMP2. Consider the instruction R0 ← R1 + R2. The following steps are used to execute it (subscripts r and w mean read and write; PC is incremented appropriately):\n1. R2r, TEMP1r, ALUadd, TEMP2w\n2. R1r, TEMP1w\n3. PCr, MARw, MEMr\n4. TEMP2r, R0w\n5. MDRr, IRw\n\nWhich one of the following is the correct order of execution of the above steps?",
  "exp": "First fetch the instruction: put the PC into MAR and read memory (3), then move MDR into IR (5). Then execute: load R1 into TEMP1 (2), add R2 from the bus into TEMP2 (1), and write TEMP2 to R0 (4).",
  "options": [
   "2, 1, 4, 5, 3",
   "1, 2, 4, 3, 5",
   "3, 5, 2, 1, 4",
   "3, 5, 1, 2, 4"
  ],
  "answer": 2
 },
 {
  "id": "2020-q5",
  "year": "2020",
  "qno": 5,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "The preorder traversal of a binary search tree is 15, 10, 12, 11, 20, 18, 16, 19. Which one of the following is the postorder traversal of the tree?",
  "exp": "The root is 15. Its left subtree is 10 → right 12 → left 11, and its right subtree is 20 → left 18 (children 16 and 19).\n- Postorder of the left subtree: 11, 12, 10\n- Postorder of the right subtree: 16, 19, 18, 20\n- Then the root: 15",
  "options": [
   "10, 11, 12, 15, 16, 18, 19, 20",
   "11, 12, 10, 16, 19, 18, 20, 15",
   "20, 19, 18, 16, 15, 12, 11, 10",
   "19, 16, 18, 20, 11, 12, 10, 15"
  ],
  "answer": 1
 },
 {
  "id": "2020-q6",
  "year": "2020",
  "qno": 6,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the worst case time complexity of inserting $n^2$ elements into an AVL-tree with $n$ elements initially?",
  "exp": "Each insertion costs $O(\\log(\\text{size}))$ with size at most $n + n^2$, and $\\log(n^2) = 2\\log n$. So the total is $n^2 \\cdot \\Theta(\\log n)$.",
  "options": [
   "$\\Theta(n^4)$",
   "$\\Theta(n^2)$",
   "$\\Theta(n^2 \\log n)$",
   "$\\Theta(n^3)$"
  ],
  "answer": 2
 },
 {
  "id": "2020-q8",
  "year": "2020",
  "qno": 8,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements.\nI. If $L_1 \\cup L_2$ is regular, then both $L_1$ and $L_2$ must be regular.\nII. The class of regular languages is closed under infinite union.\nWhich of the above statements is/are TRUE?",
  "exp": "I: $L \\cup \\overline{L} = \\Sigma^*$ is regular even when $L$ is not. II: $\\{a^nb^n\\}$ is an infinite union of single-string (regular) languages, but it is not regular.",
  "options": [
   "I only",
   "II only",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 3
 },
 {
  "id": "2020-q9",
  "year": "2020",
  "qno": 9,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements.\nI. Symbol table is accessed only during lexical analysis and syntax analysis.\nII. Compilers for programming languages that support recursion necessarily need heap storage for memory allocation in the run-time environment.\nIII. Errors violating the condition 'any variable must be declared before its use' are detected during syntax analysis.\nWhich of the above statements is/are TRUE?",
  "exp": "The symbol table is used in many phases, including semantic analysis and code generation. Recursion needs a stack, not a heap. Declare-before-use is a semantic check, not syntax. So all three are false.",
  "options": [
   "I only",
   "I and III only",
   "II only",
   "None of I, II, and III"
  ],
  "answer": 3
 },
 {
  "id": "2020-q10",
  "year": "2020",
  "qno": 10,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the language $L = \\{a^n \\mid n \\ge 0\\} \\cup \\{a^nb^n \\mid n \\ge 0\\}$ and the following statements.\nI. L is deterministic context-free.\nII. L is context-free but not deterministic context-free.\nIII. L is not LL(k) for any k.\nWhich of the above statements is/are TRUE?",
  "exp": "A DPDA pushes the a's and pops on b's, and it can accept with no b's at all. So L is a DCFL. An LL(k) parser must decide at the start whether b's will follow, but the first b can be arbitrarily far away, so no fixed k works.",
  "options": [
   "I only",
   "II only",
   "I and III only",
   "III only"
  ],
  "answer": 2
 },
 {
  "id": "2020-q11",
  "year": "2020",
  "qno": 11,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider allocation of memory to a new process. Assume that none of the existing holes in the memory will exactly fit the process's memory requirement. Hence, a new hole of smaller size will be created if allocation is made in any of the existing holes. Which one of the following statements is TRUE?",
  "exp": "Best fit picks the smallest hole that fits, so the leftover is the smallest possible. First fit may pick the same hole or a bigger one, never a smaller one. Worst fit can tie with first fit, so (B) is not *always* true.",
  "options": [
   "The hole created by first fit is always larger than the hole created by next fit.",
   "The hole created by worst fit is always larger than the hole created by first fit.",
   "The hole created by best fit is never larger than the hole created by first fit.",
   "The hole created by next fit is never larger than the hole created by best fit."
  ],
  "answer": 2
 },
 {
  "id": "2020-q12",
  "year": "2020",
  "qno": 12,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements about process state transitions for a system using preemptive scheduling.\nI. A running process can move to ready state.\nII. A ready process can move to running state.\nIII. A blocked process can move to running state.\nIV. A blocked process can move to ready state.\nWhich of the above statements are TRUE?",
  "exp": "Preemption moves running to ready, and dispatch moves ready to running. A blocked process goes to ready when its I/O finishes. It cannot jump straight to running.",
  "options": [
   "I, II, and III only",
   "II and III only",
   "I, II, and IV only",
   "I, II, III, and IV"
  ],
  "answer": 2
 },
 {
  "id": "2020-q13",
  "year": "2020",
  "qno": 13,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider a relational database with these tables (primary keys underlined):\n\nCatalogue(<u>sno</u>, <u>pno</u>, cost): (S1, P1, 150), (S1, P2, 50), (S1, P3, 100), (S2, P4, 200), (S2, P5, 250), (S3, P1, 250), (S3, P2, 150), (S3, P5, 300), (S3, P4, 250)\n\nSuppliers(<u>sno</u>, sname, location): (S1, M/s Royal furniture, Delhi), (S2, M/s Balaji furniture, Bangalore), (S3, M/s Premium furniture, Chennai)\n\nParts(<u>pno</u>, pname, part_spec): (P1, Table, Wood), (P2, Chair, Wood), (P3, Table, Steel), (P4, Almirah, Steel), (P5, Almirah, Wood)\n\n```sql\nSELECT s.sno, s.sname\nFROM   Suppliers s, Catalogue c\nWHERE  s.sno = c.sno AND\n       cost > (SELECT AVG (cost)\n               FROM Catalogue\n               WHERE pno = 'P4'\n               GROUP BY pno);\n```\nThe number of rows returned by the above SQL query is",
  "exp": "The average cost of P4 is (200 + 250) / 2 = 225. The Catalogue rows with cost > 225 are (S2, P5, 250), (S3, P1, 250), (S3, P5, 300) and (S3, P4, 250). The query has no DISTINCT, so each matching row appears: **4** rows.",
  "options": [
   "4",
   "5",
   "0",
   "2"
  ],
  "answer": 0
 },
 {
  "id": "2020-q14",
  "year": "2020",
  "qno": 14,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following is used to represent the supporting many-one relationships of a weak entity set in an entity-relationship diagram?",
  "exp": "The identifying relationship of a weak entity is drawn as a double diamond. A double rectangle is the weak entity itself, and a double oval is a multivalued attribute.",
  "options": [
   "Diamonds with double/bold border",
   "Rectangles with double/bold border",
   "Ovals with double/bold border",
   "Ovals that contain underlined identifiers"
  ],
  "answer": 0
 },
 {
  "id": "2020-q15",
  "year": "2020",
  "qno": 15,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following statements about the functionality of an IP based router.\nI. A router does not modify the IP packets during forwarding.\nII. It is not necessary for a router to implement any routing protocol.\nIII. A router should reassemble IP fragments if the MTU of the outgoing link is larger than the size of the incoming IP packet.\nWhich of the above statements is/are TRUE?",
  "exp": "A router decrements the TTL and updates the checksum, so I is false. Reassembly happens only at the destination, so III is false. A router can work with static routes only, so II is true.",
  "options": [
   "I and II only",
   "I only",
   "II and III only",
   "II only"
  ],
  "answer": 3
 },
 {
  "id": "2020-q16",
  "year": "2020",
  "qno": 16,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?",
  "exp": "The $i$-th insertion may scan $i$ nodes to find its place (a linked list has no binary search). $1 + 2 + \\dots + n = \\Theta(n^2)$.",
  "options": [
   "$\\Theta(n)$",
   "$\\Theta(n \\log n)$",
   "$\\Theta(n^2)$",
   "$\\Theta(1)$"
  ],
  "answer": 2
 },
 {
  "id": "2020-q17",
  "year": "2020",
  "qno": 17,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let $\\mathcal{R}$ be the set of all binary relations on the set {1, 2, 3}. Suppose a relation is chosen from $\\mathcal{R}$ at random. The probability that the chosen relation is reflexive (round off to 3 decimal places) is ______.",
  "exp": "There are $2^9$ relations. A reflexive one must contain the 3 diagonal pairs, and the other 6 pairs are free: $2^6$. Probability $= 2^6/2^9 = 1/8 = 0.125$.",
  "answer": [
   0.125,
   0.125
  ]
 },
 {
  "id": "2020-q18",
  "year": "2020",
  "qno": 18,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let G be a group of 35 elements. Then the largest possible size of a subgroup of G other than G itself is ______.",
  "exp": "By Lagrange's theorem, a subgroup's size divides 35, so it is 1, 5, 7 or 35. The largest proper one is **7**, and by Sylow's theorem it exists.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2020-q19",
  "year": "2020",
  "qno": 19,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "A multiplexer is placed between a group of 32 registers and an accumulator to regulate data movement such that at any given point in time the content of only one register will move to the accumulator. The minimum number of select lines needed for the multiplexer is ______.",
  "exp": "Choosing one of 32 inputs needs $\\log_2 32 = 5$ select lines.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2020-q20",
  "year": "2020",
  "qno": 20,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "If there are m input lines and n output lines for a decoder that is used to uniquely address a byte addressable 1 KB RAM, then the minimum value of m + n is ______.",
  "exp": "1 KB means $2^{10}$ bytes, so the decoder needs $m = 10$ inputs and $n = 1024$ outputs: $m + n = 1034$.",
  "answer": [
   1034,
   1034
  ]
 },
 {
  "id": "2020-q21",
  "year": "2020",
  "qno": 21,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A direct mapped cache memory of 1 MB has a block size of 256 bytes. The cache has an access time of 3 ns and a hit rate of 94%. During a cache miss, it takes 20 ns to bring the first word of a block from the main memory, while each subsequent word takes 5 ns. The word size is 64 bits. The average memory access time in ns (round off to 1 decimal place) is ______.",
  "exp": "A block has $256/8 = 32$ words, so the miss penalty is $20 + 31 \\times 5 = 175$ ns.\n- $0.94 \\times 3 + 0.06 \\times 175 = 13.32 \\approx 13.3$ (cache not accessed on a miss), or\n- $3 + 0.06 \\times 175 = 13.5$ (cache accessed first every time).\n\nThe official key accepts both.",
  "answer": [
   [
    13.3,
    13.3
   ],
   [
    13.5,
    13.5
   ]
  ]
 },
 {
  "id": "2020-q22",
  "year": "2020",
  "qno": 22,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following C program.\n```c\n#include <stdio.h>\nint main() {\n    int a[4][5] = {{1, 2, 3, 4, 5},\n                   {6, 7, 8, 9, 10},\n                   {11, 12, 13, 14, 15},\n                   {16, 17, 18, 19, 20}};\n    printf(\"%d\\n\", *(*(a+**a+2)+3));\n    return(0);\n}\n```\nThe output of the program is ______.",
  "exp": "`**a` is `a[0][0]` = 1, so `a + 1 + 2` points to row 3. Then `*(row 3) + 3` points to `a[3][3]`, which is **19**.",
  "answer": [
   19,
   19
  ]
 },
 {
  "id": "2020-q23",
  "year": "2020",
  "qno": 23,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 1,
  "q": "Consider a double hashing scheme in which the primary hash function is $h_1(k) = k \\bmod 23$, and the secondary hash function is $h_2(k) = 1 + (k \\bmod 19)$. Assume the table size is 23. The address returned by probe 1 in the probe sequence (probe 0 is the first) for key value $k = 90$ is ______.",
  "exp": "$h_1(90) = 90 \\bmod 23 = 21$ and $h_2(90) = 1 + (90 \\bmod 19) = 1 + 14 = 15$.\nProbe $i$ is $(h_1 + i \\cdot h_2) \\bmod 23$, so probe 1 is $(21 + 15) \\bmod 23 = 13$.",
  "answer": [
   13,
   13
  ]
 },
 {
  "id": "2020-q24",
  "year": "2020",
  "qno": 24,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following grammar:\n$S \\to aSB \\mid d$\n$B \\to b$\nThe number of reduction steps taken by a bottom-up parser while accepting the string `aaadbbb` is ______.",
  "exp": "The parse uses $S \\to d$ once, $B \\to b$ three times and $S \\to aSB$ three times. Each production use is one reduction, so there are **7**.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2020-q25",
  "year": "2020",
  "qno": 25,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 1,
  "q": "You request a web page through your browser. Initially the browser cache is empty. The browser is configured to send HTTP requests in non-persistent mode. The web page contains text and five very small images. The minimum number of TCP connections required to display the web page completely in your browser is ______.",
  "exp": "Non-persistent HTTP opens a new TCP connection for every object: 1 for the base HTML plus 5 for the images, so **6**.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2020-q26",
  "year": "2020",
  "qno": 26,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Which of the following languages are undecidable? Note that $\\langle M \\rangle$ indicates the encoding of Turing machine M.\n$L_1 = \\{\\langle M \\rangle \\mid L(M) = \\emptyset\\}$\n$L_2 = \\{\\langle M, w, q \\rangle \\mid M$ on input $w$ reaches state $q$ in exactly 100 steps$\\}$\n$L_3 = \\{\\langle M \\rangle \\mid L(M)$ is not recursive$\\}$\n$L_4 = \\{\\langle M \\rangle \\mid L(M)$ contains at least 21 members$\\}$",
  "exp": "$L_1$, $L_3$ and $L_4$ are non-trivial properties of $L(M)$, so they are undecidable by Rice's theorem. $L_2$ is decidable: just simulate M on $w$ for 100 steps.",
  "options": [
   "$L_1$, $L_3$, and $L_4$ only",
   "$L_1$ and $L_3$ only",
   "$L_2$ and $L_3$ only",
   "$L_2$, $L_3$, and $L_4$ only"
  ],
  "answer": 0
 },
 {
  "id": "2020-q27",
  "year": "2020",
  "qno": 27,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let A and B be two $n \\times n$ matrices over real numbers. Consider the following statements.\nI. $\\text{rank}(AB) = \\text{rank}(A)\\,\\text{rank}(B)$\nII. $\\det(AB) = \\det(A)\\det(B)$\nIII. $\\text{rank}(A + B) \\le \\text{rank}(A) + \\text{rank}(B)$\nIV. $\\det(A + B) \\le \\det(A) + \\det(B)$\nWhich of the above statements are TRUE?",
  "exp": "II is the product rule for determinants, and III is the subadditivity of rank.\n- I fails: with $A = B = I_2$, $\\text{rank}(AB) = 2 \\ne 4$.\n- IV fails: with $A = B = I_2$, $\\det(2I) = 4 > 1 + 1$.",
  "options": [
   "I and II only",
   "I and IV only",
   "II and III only",
   "III and IV only"
  ],
  "answer": 2
 },
 {
  "id": "2020-q28",
  "year": "2020",
  "qno": 28,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "A circuit computes $z(a, b, c)$ as follows: b goes through a NOT gate, the result is ANDed with c, and that is ORed with a. That is, $z = a + \\overline{b}c$. Which one of the following minterm lists represents the circuit?",
  "exp": "With $abc$ as a 3-bit number: $a = 1$ gives minterms 4, 5, 6, 7, and $\\overline{b}c$ gives 001 = 1 and 101 = 5. Together: $\\Sigma(1, 4, 5, 6, 7)$.",
  "options": [
   "$z = \\Sigma(0, 1, 3, 7)$",
   "$z = \\Sigma(1, 4, 5, 6, 7)$",
   "$z = \\Sigma(2, 4, 5, 6, 7)$",
   "$z = \\Sigma(2, 3, 5)$"
  ],
  "answer": 1
 },
 {
  "id": "2020-q29",
  "year": "2020",
  "qno": 29,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "Registers R1, R2 and R3 store numbers in IEEE-754 single precision format. R1 and R2 contain (in hex) 0x42200000 and 0xC1200000. If $R3 = \\frac{R1}{R2}$, what is stored in R3?",
  "exp": "- R1: exponent 132, mantissa 1.25, so $1.25 \\times 2^5 = 40$.\n- R2: $-1.25 \\times 2^3 = -10$.\n- $40 / -10 = -4 = -1.0 \\times 2^2$: sign 1, exponent 129 (`10000001`), mantissa 0, which is **0xC0800000**.",
  "options": [
   "0x40800000",
   "0xC0800000",
   "0x83400000",
   "0xC8500000"
  ],
  "answer": 1
 },
 {
  "id": "2020-q30",
  "year": "2020",
  "qno": 30,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "A computer with a 32-bit word length has a 16 MB byte-addressable main memory and a 64 KB, 4-way set associative cache with a block size of 256 bytes. Consider the physical addresses (hex): A1 = 0x42C8A4, A2 = 0x546888, A3 = 0x6A289C, A4 = 0x5E4880. Which one of the following is TRUE?",
  "exp": "Sets $= \\frac{64\\text{K}}{4 \\times 256} = 64$, so there are 8 offset bits and the next 6 bits are the set index. Drop the last two hex digits and take the remaining value mod 64:\n- A1: 0x42C8 → set 8\n- A2: 0x5468 → set 40\n- A3: 0x6A28 → set 40\n- A4: 0x5E48 → set 8\n\nA2 and A3 share set 40.",
  "options": [
   "A1 and A4 are mapped to different cache sets.",
   "A2 and A3 are mapped to the same cache set.",
   "A3 and A4 are mapped to the same cache set.",
   "A1 and A3 are mapped to the same cache set."
  ],
  "answer": 1
 },
 {
  "id": "2020-q31",
  "year": "2020",
  "qno": 31,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $G = (V, E)$ be a weighted undirected graph and let T be a Minimum Spanning Tree (MST) of G maintained using adjacency lists. Suppose a new weighted edge $(u, v) \\in V \\times V$ is added to G. The worst case time complexity of determining if T is still an MST of the resultant graph is",
  "exp": "T stays an MST unless the new edge is lighter than the heaviest edge on the tree path from u to v. Finding that path in T (which has $|V| - 1$ edges) with DFS takes $\\Theta(|V|)$.",
  "options": [
   "$\\Theta(|E| + |V|)$",
   "$\\Theta(|E||V|)$",
   "$\\Theta(|E| \\log |V|)$",
   "$\\Theta(|V|)$"
  ],
  "answer": 3
 },
 {
  "id": "2020-q32",
  "year": "2020",
  "qno": 32,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following languages.\n$L_1 = \\{wxyx \\mid w, x, y \\in (0+1)^+\\}$\n$L_2 = \\{xy \\mid x, y \\in (a+b)^*,\\ |x| = |y|,\\ x \\ne y\\}$\nWhich one of the following is TRUE?",
  "exp": "- $L_1$: you can always choose $x$ to be a single symbol, so $L_1$ is the strings of length ≥ 4 whose last symbol appears earlier (but not in the first position). That is regular.\n- $L_2$: a PDA can guess one position where $x$ and $y$ differ and check it with a counter, so it is context-free.",
  "options": [
   "$L_1$ is regular and $L_2$ is context-free.",
   "$L_1$ is context-free but not regular and $L_2$ is context-free.",
   "Neither $L_1$ nor $L_2$ is context-free.",
   "$L_1$ is context-free but not regular and $L_2$ is not context-free."
  ],
  "answer": 0
 },
 {
  "id": "2020-q33",
  "year": "2020",
  "qno": 33,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the productions A → PQ and A → XY. Each of the five non-terminals A, P, Q, X and Y has two attributes: s is a synthesized attribute, and i is an inherited attribute. Consider the following rules.\nRule 1: P.i = A.i + 2, Q.i = P.i + A.i, and A.s = P.s + Q.s\nRule 2: X.i = A.i + Y.s and Y.i = X.s + A.i\nWhich one of the following is TRUE?",
  "exp": "In an L-attributed definition, an inherited attribute may only use the parent's inherited attributes and attributes of siblings to its **left**. Rule 2 sets X.i using Y.s, and Y is to X's right, so Rule 2 is not L-attributed. Rule 1 follows the rule.",
  "options": [
   "Both Rule 1 and Rule 2 are L-attributed.",
   "Only Rule 1 is L-attributed.",
   "Only Rule 2 is L-attributed.",
   "Neither Rule 1 nor Rule 2 is L-attributed."
  ],
  "answer": 1
 },
 {
  "id": "2020-q34",
  "year": "2020",
  "qno": 34,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Each of a set of n processes executes the following code using two semaphores a and b initialized to 1 and 0, respectively. Assume that count is a shared variable initialized to 0 and not used in CODE SECTION P.\n```\nCODE SECTION P\n\nwait(a); count=count+1;\nif (count==n) signal(b);\nsignal(a); wait(b); signal(b);\n\nCODE SECTION Q\n```\nWhat does the code achieve?",
  "exp": "This is a barrier. Each process counts itself in (protected by a) and then waits on b. Only the n-th arrival signals b, and each released process signals b again to wake the next. So nobody reaches Q until all n have finished P.",
  "options": [
   "It ensures that no process executes CODE SECTION Q before every process has finished CODE SECTION P.",
   "It ensures that at most two processes are in CODE SECTION Q at any time.",
   "It ensures that all processes execute CODE SECTION P mutually exclusively.",
   "It ensures that at most n−1 processes are in CODE SECTION P at any time."
  ],
  "answer": 0
 },
 {
  "id": "2020-q35",
  "year": "2020",
  "qno": 35,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Five disk requests (request id, cylinder) are in the scheduler queue: (P, 155), (Q, 85), (R, 110), (S, 30), (T, 115). The head is at cylinder 100 and the scheduler follows Shortest Seek Time First. Which one of the following statements is FALSE?",
  "exp": "SSTF from 100: R (110), T (115), Q (85), S (30), P (155). Q is serviced **before** S and after T, so (B) is false. The head turns around after S to go to P, so (C) is true.",
  "options": [
   "T is serviced before P.",
   "Q is serviced after S, but before T.",
   "The head reverses its direction of movement between servicing of Q and P.",
   "R is serviced before P."
  ],
  "answer": 1
 },
 {
  "id": "2020-q36",
  "year": "2020",
  "qno": 36,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider a relational table R that is in 3NF, but not in BCNF. Which one of the following statements is TRUE?",
  "exp": "Not BCNF means some FD X → A has X that is not a superkey. 3NF still allows this only when A is prime. Options B and C would violate 3NF or 2NF.",
  "options": [
   "R has a nontrivial functional dependency X → A, where X is not a superkey and A is a prime attribute.",
   "R has a nontrivial functional dependency X → A, where X is not a superkey and A is a non-prime attribute and X is not a proper subset of any key.",
   "R has a nontrivial functional dependency X → A, where X is not a superkey and A is a non-prime attribute and X is a proper subset of some key.",
   "A cell in R holds a set instead of an atomic value."
  ],
  "answer": 0
 },
 {
  "id": "2020-q37",
  "year": "2020",
  "qno": 37,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider this schedule of transactions T1 and T2 (RX = Read(X), WX = Write(X)), in time order:\n\nT1: RA → T2: RB → T2: WB → T1: RC → T2: RD → T1: WD → T2: WC → T1: WB → T1: Commit → T2: Commit\n\nWhich one of the following schedules is conflict equivalent to the above schedule?",
  "exp": "The conflicting pairs in the original, in order:\n- T2's RB and WB come before T1's WB.\n- T2's RD comes before T1's WD.\n- T1's RC comes before T2's WC.\n\nOnly option A keeps all three orders. B and C put T1's WB or WD too early, and D puts WC before RC.",
  "options": [
   "T2: RB, WB, RD → T1: RA, RC, WD, WB → T2: WC → T1: Commit → T2: Commit",
   "T1: RA, RC, WD, WB → T2: RB, WB, RD, WC → T1: Commit → T2: Commit",
   "T1: RA, RC, WD → T2: RB, WB, RD → T1: WB → T2: WC → T1: Commit → T2: Commit",
   "T2: RB, WB, RD, WC → T1: RA, RC, WD, WB, Commit → T2: Commit"
  ],
  "answer": 0
 },
 {
  "id": "2020-q38",
  "year": "2020",
  "qno": 38,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "An organization requires a range of IP addresses to assign one to each of its 1500 computers. The ISP uses CIDR and serves requests from the available IP address space 202.61.0.0/17. The ISP wants to assign an address space that minimizes the number of routing entries in its router using route aggregation. Which of the following address spaces are potential candidates from which the ISP can allot any one to the organization?\nI. 202.61.84.0/21\nII. 202.61.104.0/21\nIII. 202.61.64.0/21\nIV. 202.61.144.0/21",
  "exp": "1500 hosts need $2^{11} = 2048$ addresses, i.e. a /21 block. A /21 must start at a third octet that is a multiple of 8 and lie inside 202.61.0.0/17 (third octet 0–127). 104 and 64 qualify. 84 isn't a multiple of 8, and 144 is outside the /17.",
  "options": [
   "I and II only",
   "II and III only",
   "III and IV only",
   "I and IV only"
  ],
  "answer": 1
 },
 {
  "id": "2020-q39",
  "year": "2020",
  "qno": 39,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following predicate formulae is NOT logically valid? Note that W is a predicate formula without any free occurrence of x.",
  "exp": "$\\forall x(p(x) \\to W)$ means \\\"if any $x$ has $p$, then $W$\\\", which is $\\exists x\\, p(x) \\to W$, not $\\forall x\\, p(x) \\to W$. The other three are standard valid equivalences.",
  "options": [
   "$\\forall x(p(x) \\vee W) \\equiv \\forall x\\, p(x) \\vee W$",
   "$\\exists x(p(x) \\wedge W) \\equiv \\exists x\\, p(x) \\wedge W$",
   "$\\forall x(p(x) \\to W) \\equiv \\forall x\\, p(x) \\to W$",
   "$\\exists x(p(x) \\to W) \\equiv \\forall x\\, p(x) \\to W$"
  ],
  "answer": 2
 },
 {
  "id": "2020-q40",
  "year": "2020",
  "qno": 40,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Let $G = (V, E)$ be a directed, weighted graph with weight function $w: E \\to \\mathbb{R}$. For some function $f: V \\to \\mathbb{R}$, for each edge $(u, v) \\in E$, define $w'(u, v) = w(u, v) + f(u) - f(v)$.\nWhich one of the options completes this sentence so that it is TRUE? \"The shortest paths in G under w are shortest paths under w′ too, _________\".",
  "exp": "Along any path from $s$ to $t$, the $f$ terms telescope: $w'(\\text{path}) = w(\\text{path}) + f(s) - f(t)$. Every $s$–$t$ path shifts by the same constant, so the shortest paths stay shortest for any $f$. (This is the idea behind Johnson's algorithm.)",
  "options": [
   "for every $f: V \\to \\mathbb{R}$",
   "if and only if $\\forall u \\in V$, $f(u)$ is positive",
   "if and only if $\\forall u \\in V$, $f(u)$ is negative",
   "if and only if f(u) is the distance from s to u in the graph obtained by adding a new vertex s to G and edges of zero weight from s to every vertex of G"
  ],
  "answer": 0
 },
 {
  "id": "2020-q41",
  "year": "2020",
  "qno": 41,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "In a balanced binary search tree with n elements, what is the worst case time complexity of reporting all elements in range [a, b]? Assume that the number of reported elements is k.",
  "exp": "Search for $a$ in $\\Theta(\\log n)$, then walk the tree in order, outputting the $k$ elements until passing $b$. That walk costs $O(k + \\log n)$.",
  "options": [
   "$\\Theta(\\log n)$",
   "$\\Theta(\\log n + k)$",
   "$\\Theta(k \\log n)$",
   "$\\Theta(n \\log k)$"
  ],
  "answer": 1
 },
 {
  "id": "2020-q42",
  "year": "2020",
  "qno": 42,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The number of permutations of the characters in LILAC so that no character appears in its original position, if the two L's are indistinguishable, is ______.",
  "exp": "The positions are 1 = L, 2 = I, 3 = L, 4 = A, 5 = C. The two L's can't use positions 1 or 3, so they take 2 of positions {2, 4, 5}:\n- L's at {2, 4}: I, A, C fill {1, 3, 5} with C not at 5, giving 4 ways.\n- L's at {2, 5}: they fill {1, 3, 4} with A not at 4, giving 4 ways.\n- L's at {4, 5}: they fill {1, 2, 3} with I not at 2, giving 4 ways.\n\nTotal **12**.",
  "answer": [
   12,
   12
  ]
 },
 {
  "id": "2020-q43",
  "year": "2020",
  "qno": 43,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A non-pipelined processor operates at 2.5 GHz and takes 5 clock cycles to complete an instruction. It is converted into a 5-stage pipeline, which due to overheads runs at 2 GHz. In a given program, 30% are memory instructions, 60% are ALU instructions and the rest are branch instructions. 5% of the memory instructions cause stalls of 50 clock cycles each due to cache misses, and 50% of the branch instructions cause stalls of 2 cycles each. ALU instructions have no stalls. The speedup of the pipelined processor over the non-pipelined processor (round off to 2 decimal places) is ______.",
  "exp": "- Non-pipelined: $5 \\times 0.4 = 2$ ns per instruction.\n- Pipelined CPI $= 1 + 0.3 \\times 0.05 \\times 50 + 0.1 \\times 0.5 \\times 2 = 1 + 0.75 + 0.1 = 1.85$, so $1.85 \\times 0.5 = 0.925$ ns.\n- Speedup $= 2 / 0.925 \\approx 2.16$.",
  "answer": [
   2.15,
   2.18
  ]
 },
 {
  "id": "2020-q44",
  "year": "2020",
  "qno": 44,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A processor has 64 registers and uses a 16-bit instruction format. It has two types of instructions: I-type and R-type. Each I-type instruction contains an opcode, a register name, and a 4-bit immediate value. Each R-type instruction contains an opcode and two register names. If there are 8 distinct I-type opcodes, then the maximum number of distinct R-type opcodes is ______.",
  "exp": "A register name takes 6 bits.\n- I-type has 6 opcode bits, and each I-type opcode uses $2^{10}$ of the $2^{16}$ encodings: $8 \\times 2^{10} = 2^{13}$.\n- R-type leaves 4 opcode bits, and each R-type opcode uses $2^{12}$ encodings.\n- Remaining: $(2^{16} - 2^{13}) / 2^{12} = 16 - 2 = 14$.",
  "answer": [
   14,
   14
  ]
 },
 {
  "id": "2020-q45",
  "year": "2020",
  "qno": 45,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "For $n > 2$, let $a \\in \\{0,1\\}^n$ be a non-zero vector. Suppose that $x$ is chosen uniformly at random from $\\{0,1\\}^n$. Then, the probability that $\\sum_{i=1}^{n} a_i x_i$ is an odd number is ______.",
  "exp": "Pick any $j$ with $a_j = 1$. Flipping $x_j$ flips the parity of the sum, which pairs up every odd-sum $x$ with an even-sum $x$. So exactly half are odd: **0.5**.",
  "answer": [
   0.5,
   0.5
  ]
 },
 {
  "id": "2020-q46",
  "year": "2020",
  "qno": 46,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C functions.\n```c\nint fun1(int n) {               int fun2(int n) {\n  static int i = 0;               static int i = 0;\n  if (n > 0) {                    if (n > 0) {\n    ++i;                            i = i + fun1(n);\n    fun1(n-1);                      fun2(n-1);\n  }                               }\n  return(i);                      return(i);\n}                               }\n```\nThe return value of fun2(5) is ______.",
  "exp": "`fun1(n)` adds n to its static counter and returns the running total.\n- fun2(5): fun1(5) returns 5, so i = 5.\n- fun2(4): fun1 returns 9, so i = 14.\n- fun2(3): fun1 returns 12, so i = 26.\n- fun2(2): fun1 returns 14, so i = 40.\n- fun2(1): fun1 returns 15, so i = 55.\n\nEvery call returns the shared static i, which is **55**.",
  "answer": [
   55,
   55
  ]
 },
 {
  "id": "2020-q47",
  "year": "2020",
  "qno": 47,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the array representation of a binary min-heap containing 1023 elements. The minimum number of comparisons required to find the maximum in the heap is ______.",
  "exp": "In a min-heap the maximum must be a leaf. 1023 nodes form a full tree with 512 leaves, and finding the largest of 512 values takes **511** comparisons.",
  "answer": [
   511,
   511
  ]
 },
 {
  "id": "2020-q48",
  "year": "2020",
  "qno": 48,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C functions.\n```c\nint tob(int b, int* arr) {        int pp(int a, int b) {\n  int i;                            int arr[20];\n  for (i=0; b>0; i++) {             int i, tot = 1, ex, len;\n    if (b%2) arr[i]=1;              ex = a;\n    else     arr[i]=0;              len = tob(b, arr);\n    b = b/2;                        for (i=0; i<len; i++) {\n  }                                   if (arr[i]==1)\n  return(i);                            tot = tot * ex;\n}                                     ex = ex * ex;\n                                    }\n                                    return(tot);\n                                  }\n```\nThe value returned by pp(3, 4) is ______.",
  "exp": "`pp` computes $a^b$ by repeated squaring.\n`tob(4)` stores the bits of 4, least significant first: [0, 0, 1], length 3.\n`ex` goes 3 → 9 → 81, and only the third bit is 1, so `tot` $= 81 = 3^4$.",
  "answer": [
   81,
   81
  ]
 },
 {
  "id": "2020-q49",
  "year": "2020",
  "qno": 49,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Consider a graph $G = (V, E)$, where $V = \\{v_1, v_2, \\dots, v_{100}\\}$, $E = \\{(v_i, v_j) \\mid 1 \\le i < j \\le 100\\}$, and the weight of edge $(v_i, v_j)$ is $|i - j|$. The weight of the minimum spanning tree of G is ______.",
  "exp": "Every edge has weight at least 1, and the 99 edges $(v_i, v_{i+1})$ of weight 1 already form a spanning path. So the MST weight is **99**.",
  "answer": [
   99,
   99
  ]
 },
 {
  "id": "2020-q50",
  "year": "2020",
  "qno": 50,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following processes, all arriving at time 0, with CPU scheduling algorithms SJF and Round Robin (RR). For RR, assume the processes are scheduled in the order P1, P2, P3, P4.\n\n| Process | P1 | P2 | P3 | P4 |\n|---|---|---|---|---|\n| Burst time (ms) | 8 | 7 | 2 | 4 |\n\nIf the time quantum for RR is 4 ms, the absolute value of the difference between the average turnaround times (in ms) of SJF and RR (round off to 2 decimal places) is ______.",
  "exp": "- **SJF:** P3, P4, P2, P1 complete at 2, 6, 13, 21, so the average is $42/4 = 10.5$.\n- **RR (q = 4):** P1 0–4, P2 4–8, P3 8–10, P4 10–14, P1 14–18, P2 18–21. Completions are P1 = 18, P2 = 21, P3 = 10, P4 = 14, so the average is $63/4 = 15.75$.\n\nDifference $= 5.25$.",
  "answer": [
   5.25,
   5.25
  ]
 },
 {
  "id": "2020-q51",
  "year": "2020",
  "qno": 51,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the language $L = \\{x \\in \\{a, b\\}^* \\mid$ number of a's in $x$ is divisible by 2 but not divisible by 3$\\}$. The minimum number of states in a DFA that accepts L is ______.",
  "exp": "Track the number of a's mod 6. Accept when the count mod 6 is 2 or 4 (even, not a multiple of 3). All 6 remainders are distinguishable, so **6** states.",
  "answer": [
   6,
   6
  ]
 },
 {
  "id": "2020-q52",
  "year": "2020",
  "qno": 52,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Graph G is obtained by adding vertex s to $K_{3,4}$ and making s adjacent to every vertex of $K_{3,4}$. The minimum number of colours required to edge-colour G is ______.",
  "exp": "Vertex s has degree 7, so at least 7 colours are needed, since all its edges meet at s. 7 colours are also enough for this graph, so the answer is **7**.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2020-q53",
  "year": "2020",
  "qno": 53,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A paging system uses a 1-level page table residing in main memory and a TLB for address translation. Each main memory access takes 100 ns and TLB lookup takes 20 ns. Each page transfer to/from the disk takes 5000 ns. Assume that the TLB hit ratio is 95% and the page fault rate is 10%. For 20% of the total page faults, a dirty page has to be written back to disk before the required page is read in from disk. TLB update time is negligible. The average memory access time in ns (round off to 1 decimal place) is ______.",
  "exp": "- **TLB hit (95%):** 20 + 100.\n- **TLB miss (5%):** 20 + 100 for the page table, then:\n  - no page fault (90%): +100 for the data\n  - page fault (10%): $5000 + 0.2 \\times 5000 + 100 = 6100$\n\nEMAT $= 20 + 0.95 \\times 100 + 0.05 \\times (100 + 0.9 \\times 100 + 0.1 \\times 6100) = 115 + 0.05 \\times 800 = 155$ ns.",
  "answer": [
   154.5,
   155.5
  ]
 },
 {
  "id": "2020-q54",
  "year": "2020",
  "qno": 54,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "A database uses a B+ tree for file indexing, on a disk with block size 4 KB. The search key is 12 bytes and a tree/disk pointer is 8 bytes. The database has one million records, no part of the B+ tree or records is initially in main memory, and each record fits into one disk block. The minimum number of disk accesses required to retrieve any record in the database is ______.",
  "exp": "Node order $p$: $8p + 12(p - 1) \\le 4096$, so $p = 205$.\n$205^2 = 42025 < 10^6 \\le 205^3$, so the tree needs 3 levels. Reading 3 index blocks plus 1 data block gives **4** accesses.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2020-q55",
  "year": "2020",
  "qno": 55,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "Consider a TCP connection between a client and a server where the round trip time is 6 ms, the receiver advertised window is 50 KB, the slow-start threshold at the client is 32 KB, and the maximum segment size is 2 KB. The connection is established at time t = 0, and there are no timeouts or errors. The size of the congestion window (in KB) at time t + 60 ms after all acknowledgements are processed is ______.",
  "exp": "60 ms is 10 RTTs.\n- **Slow start** doubles each RTT: 2, 4, 8, 16, 32 KB (reaching the threshold at 24 ms).\n- **Congestion avoidance** then adds 1 MSS (2 KB) per RTT: 34, 36, 38, 40, 42, 44.\n\nAt 60 ms the window is **44 KB**, which is still under the 50 KB receiver window.",
  "answer": [
   44,
   44
  ]
 },
 {
  "id": "2019set2-qGA1",
  "year": "2019 Set 2",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The expenditure on the project _____ as follows: equipment Rs.20 lakhs, salaries Rs.12 lakhs, and contingency Rs.3 lakhs.",
  "exp": "*Expenditure* is singular, so it takes *breaks*, and *break down* means to split into parts. So *breaks down as follows*.",
  "options": [
   "break down",
   "break",
   "breaks down",
   "breaks"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA2",
  "year": "2019 Set 2",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The search engine's business model ___________ around the fulcrum of trust.",
  "exp": "Things *revolve around* a fulcrum (a central point). The other verbs don't go with *around the fulcrum*.",
  "options": [
   "revolves",
   "plays",
   "sinks",
   "bursts"
  ],
  "answer": 0,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA3",
  "year": "2019 Set 2",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Two cars start at the same time from the same location and go in the same direction. The speed of the first car is 50 km/h and the speed of the second car is 60 km/h. The number of hours it takes for the distance between the two cars to be 20 km is ___.",
  "exp": "The gap grows at 60 − 50 = 10 km/h, so reaching 20 km takes 2 hours.",
  "options": [
   "1",
   "2",
   "3",
   "6"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA4",
  "year": "2019 Set 2",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Ten friends planned to share equally the cost of buying a gift for their teacher. When two of them decided not to contribute, each of the other friends had to pay Rs 150 more. The cost of the gift was Rs. ____.",
  "exp": "$\\frac{x}{8} - \\frac{x}{10} = 150$, so $\\frac{x}{40} = 150$ and $x = 6000$.",
  "options": [
   "666",
   "3000",
   "6000",
   "12000"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA5",
  "year": "2019 Set 2",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A court is to a judge as _____________ is to a teacher.",
  "exp": "A judge works in a court, and a teacher works in a school.",
  "options": [
   "a student",
   "a punishment",
   "a syllabus",
   "a school"
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA6",
  "year": "2019 Set 2",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "The police arrested four criminals – P, Q, R and S. The criminals knew each other. They made the following statements:\nP says \"Q committed the crime.\"\nQ says \"S committed the crime.\"\nR says \"I did not do it.\"\nS says \"What Q said about me is false.\"\n\nAssume only one of the arrested four committed the crime and only one of the statements made above is true. Who committed the crime?",
  "exp": "Try each suspect and count the true statements:\n- **P did it:** R's and S's statements are true, so 2 true.\n- **Q did it:** P's, R's and S's statements are true, so 3 true.\n- **S did it:** Q's and R's statements are true, so 2 true.\n- **R did it:** only S's statement is true, so exactly 1 true. ✓",
  "options": [
   "P",
   "R",
   "S",
   "Q"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA8",
  "year": "2019 Set 2",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "\"A recent High Court judgement has sought to dispel the idea of begging as a disease — which leads to its stigmatization and criminalization — and to regard it as a symptom. The underlying disease is the failure of the state to protect citizens who fall through the social security net.\"\n\nWhich one of the following statements can be inferred from the given passage?",
  "exp": "The passage calls begging a symptom of the state failing to protect people through social security. That is option B. The other options contradict the passage.",
  "options": [
   "Beggars are lazy people who beg because they are unwilling to work",
   "Beggars are created because of the lack of social welfare schemes",
   "Begging is an offence that has to be dealt with firmly",
   "Begging has to be banned because it adversely affects the welfare of the state"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-qGA9",
  "year": "2019 Set 2",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "In a college, there are three student clubs. Sixty students are only in the Drama club, 80 students are only in the Dance club, 30 students are only in the Maths club, 40 students are in both Drama and Dance clubs, 12 students are in both Dance and Maths clubs, 7 students are in both Drama and Maths clubs, and 2 students are in all the clubs. If 75% of the students in the college are not in any of these clubs, then the total number of students in the college is _____.",
  "exp": "The \"both\" counts include the 2 students in all three clubs, so exactly-two counts are 38, 10 and 5.\nClub members $= 60 + 80 + 30 + 38 + 10 + 5 + 2 = 225$. They are 25% of the college, so the total is $225 \\times 4 = 900$.",
  "options": [
   "1000",
   "975",
   "900",
   "225"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q1",
  "year": "2019 Set 2",
  "qno": 1,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "A certain processor uses a fully associative cache of size 16 kB. The cache block size is 16 bytes. Assume that the main memory is byte addressable and uses a 32-bit address. How many bits are required for the Tag and the Index fields respectively in the addresses generated by the processor?",
  "exp": "A fully associative cache has no index, since a block can go anywhere. The offset is log₂16 = 4 bits, so the tag is 32 − 4 = 28 bits.",
  "options": [
   "24 bits and 0 bits",
   "28 bits and 4 bits",
   "24 bits and 4 bits",
   "28 bits and 0 bits"
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q3",
  "year": "2019 Set 2",
  "qno": 3,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following kinds of derivation is used by LR parsers?",
  "exp": "LR parsers work bottom-up, reducing the handle each step. That traces a rightmost derivation backwards.",
  "options": [
   "Leftmost",
   "Leftmost in reverse",
   "Rightmost",
   "Rightmost in reverse"
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q4",
  "year": "2019 Set 2",
  "qno": 4,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "In 16-bit 2's complement representation, the decimal number −28 is:",
  "exp": "28 = `0000 0000 0001 1100`. Inverting gives `1111 1111 1110 0011`, and adding 1 gives `1111 1111 1110 0100`.",
  "options": [
   "1111 1111 0001 1100",
   "0000 0000 1110 0100",
   "1111 1111 1110 0100",
   "1000 0000 1110 0100"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q5",
  "year": "2019 Set 2",
  "qno": 5,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $U = \\{1, 2, \\dots, n\\}$ and $A = \\{(x, X) \\mid x \\in X, X \\subseteq U\\}$. Consider:\nI. $|A| = n\\,2^{n-1}$\nII. $|A| = \\sum_{k=1}^{n} k\\binom{n}{k}$\nWhich of the above statements is/are TRUE?",
  "exp": "- Count by subset size: a set of size $k$ gives $k$ pairs, so $|A| = \\sum k\\binom nk$.\n- Count by element: each $x$ is in $2^{n-1}$ subsets, so $|A| = n2^{n-1}$.\n\nBoth are correct, and they are equal.",
  "options": [
   "Only I",
   "Only II",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q6",
  "year": "2019 Set 2",
  "qno": 6,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following is NOT a valid identity? ($\\oplus$ is XOR.)",
  "exp": "Try $x = 0, y = 1, z = 1$: the left side is $(0 + 1) \\oplus 1 = 0$, but the right side is $0 \\oplus (1 + 1) = 1$. So (B) is not an identity. The others are associativity, XOR = OR when the bits never overlap, and XOR = NOT XNOR.",
  "options": [
   "$(x \\oplus y) \\oplus z = x \\oplus (y \\oplus z)$",
   "$(x + y) \\oplus z = x \\oplus (y + z)$",
   "$x \\oplus y = x + y$, if $xy = 0$",
   "$x \\oplus y = (xy + x'y')'$"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q7",
  "year": "2019 Set 2",
  "qno": 7,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "If $L$ is a regular language over $\\Sigma = \\{a, b\\}$, which one of the following languages is NOT regular?",
  "exp": "With $L = \\Sigma^*$, $\\{ww^R\\}$ is the set of even palindromes, which is not regular. Regular languages are closed under reversal, concatenation, prefix and suffix, so A, C and D are always regular.",
  "options": [
   "$L \\cdot L^R = \\{xy \\mid x \\in L, y^R \\in L\\}$",
   "$\\{ww^R \\mid w \\in L\\}$",
   "Prefix$(L) = \\{x \\in \\Sigma^* \\mid \\exists y \\in \\Sigma^*$ such that $xy \\in L\\}$",
   "Suffix$(L) = \\{y \\in \\Sigma^* \\mid \\exists x \\in \\Sigma^*$ such that $xy \\in L\\}$"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q8",
  "year": "2019 Set 2",
  "qno": 8,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider Z = X – Y, where X, Y and Z are all in sign-magnitude form. X and Y are each represented in n bits. To avoid overflow, the representation of Z would require a minimum of:",
  "exp": "The magnitude of X − Y can be as large as |X| + |Y|, which needs one more magnitude bit. So n + 1 bits.",
  "options": [
   "n bits",
   "n − 1 bits",
   "n + 1 bits",
   "n + 2 bits"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q9",
  "year": "2019 Set 2",
  "qno": 9,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let X be a square matrix. Consider: I. X is invertible. II. Determinant of X is non-zero. Which one of the following is TRUE?",
  "exp": "A square matrix is invertible exactly when its determinant is non-zero.",
  "options": [
   "I implies II; II does not imply I.",
   "II implies I; I does not imply II.",
   "I does not imply II; II does not imply I.",
   "I and II are equivalent statements."
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q10",
  "year": "2019 Set 2",
  "qno": 10,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let G be an arbitrary group. Consider the following relations on G:\n$R_1$: $a\\,R_1\\,b$ iff $\\exists g \\in G$ such that $a = g^{-1}bg$\n$R_2$: $a\\,R_2\\,b$ iff $a = b^{-1}$\nWhich of the above is/are equivalence relations?",
  "exp": "- $R_1$ is conjugacy. It is reflexive ($g = e$), symmetric (use $g^{-1}$) and transitive (multiply the $g$'s), so it is an equivalence relation.\n- $R_2$ is not reflexive: $a = a^{-1}$ fails for most elements, e.g. in the integers under addition.",
  "options": [
   "$R_1$ and $R_2$",
   "$R_1$ only",
   "$R_2$ only",
   "Neither $R_1$ nor $R_2$"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q11",
  "year": "2019 Set 2",
  "qno": 11,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following two statements about database transaction schedules:\nI. Strict two-phase locking protocol generates conflict serializable schedules that are also recoverable.\nII. Timestamp-ordering concurrency control protocol with Thomas' Write Rule can generate view serializable schedules that are not conflict serializable.\nWhich of the above statements is/are TRUE?",
  "exp": "Strict 2PL holds write locks until commit, so its schedules are serializable and recoverable (even cascadeless). Thomas' Write Rule ignores obsolete writes, which allows blind-write schedules that are view serializable but not conflict serializable.",
  "options": [
   "I only",
   "II only",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q12",
  "year": "2019 Set 2",
  "qno": 12,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let G be an undirected complete graph on n vertices, where n > 2. Then, the number of different Hamiltonian cycles in G is equal to",
  "exp": "Fix a starting vertex and order the other $n - 1$ vertices: $(n-1)!$ ways. Each cycle is counted twice (once per direction), so there are $\\frac{(n-1)!}{2}$.",
  "options": [
   "$n!$",
   "$(n-1)!$",
   "1",
   "$\\frac{(n-1)!}{2}$"
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q13",
  "year": "2019 Set 2",
  "qno": 13,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Compute $\\displaystyle\\lim_{x \\to 3} \\frac{x^4 - 81}{2x^2 - 5x - 3}$.",
  "exp": "At $x = 3$ it is $\\frac00$. Factor: $x^4 - 81 = (x-3)(x+3)(x^2+9)$ and $2x^2 - 5x - 3 = (x-3)(2x+1)$.\nCancel $(x - 3)$: $\\frac{6 \\cdot 18}{7} = \\frac{108}{7}$.",
  "options": [
   "1",
   "53/12",
   "108/7",
   "Limit does not exist"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q14",
  "year": "2019 Set 2",
  "qno": 14,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following statements is NOT correct about the B+ tree data structure used for creating an index of a relational database table?",
  "exp": "In a B+ tree, only the leaves point to data records. Internal nodes hold keys and child pointers just for navigation.",
  "options": [
   "B+ Tree is a height-balanced tree",
   "Non-leaf nodes have pointers to data records",
   "Key values in each node are kept in sorted order",
   "Each leaf node has a pointer to the next leaf node"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q15",
  "year": "2019 Set 2",
  "qno": 15,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "For $\\Sigma = \\{a, b\\}$, consider the regular language $L = \\{x \\mid x = a^{2+3k} \\text{ or } x = b^{10+12k},\\ k \\ge 0\\}$. Which one of the following can be a pumping length (the constant guaranteed by the pumping lemma) for L?",
  "exp": "Every string in L of length ≥ p must be pumpable with $|y| \\le p$.\n- $b^{10}$ can only be pumped by a block of 12 b's, which is longer than the string. So $b^{10}$ must be shorter than p, giving $p > 10$.\n- Longer b-strings need a 12-symbol pump, so $p \\ge 12$ also works for them.\n\nAmong the options, only **24** is large enough.",
  "options": [
   "3",
   "5",
   "9",
   "24"
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q16",
  "year": "2019 Set 2",
  "qno": 16,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following protocol pairs can be used to send and retrieve e-mails (in that order)?",
  "exp": "SMTP sends mail, and POP3 or IMAP retrieves it. MIME is a message format, not a transfer protocol.",
  "options": [
   "IMAP, POP3",
   "SMTP, POP3",
   "SMTP, MIME",
   "IMAP, SMTP"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q17",
  "year": "2019 Set 2",
  "qno": 17,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "The following C program is executed on a Unix/Linux system:\n```c\n#include <unistd.h>\nint main()\n{\n    int i;\n    for (i=0; i<10; i++)\n        if (i%2 == 0) fork();\n    return 0;\n}\n```\nThe total number of child processes created is ________.",
  "exp": "`fork()` runs for i = 0, 2, 4, 6, 8, which is 5 times. Each fork doubles the number of processes, giving $2^5 = 32$ processes in total, so $32 - 1 = 31$ are children.",
  "answer": [
   31,
   31
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q18",
  "year": "2019 Set 2",
  "qno": 18,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint jumble(int x, int y){\n    x = 2*x + y;\n    return x;\n}\nint main(){\n    int x=2, y=5;\n    y = jumble(y, x);\n    x = jumble(y, x);\n    printf(\"%d \\n\", x);\n    return 0;\n}\n```\nThe value printed by the program is ________.",
  "exp": "`y = jumble(5, 2) = 12`, then `x = jumble(12, 2) = 26`.",
  "answer": [
   26,
   26
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q19",
  "year": "2019 Set 2",
  "qno": 19,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the grammar:\n$S \\to Aa$\n$A \\to BD$\n$B \\to b \\mid \\epsilon$\n$D \\to d \\mid \\epsilon$\n\nIndex the symbols as a = 3, b = 2, d = 1, end-marker ＄ = 0. Compute FOLLOW(B) and write the index values of its symbols in descending order (e.g. if FOLLOW were {a, b, d, end} the answer would be 3210).",
  "exp": "FOLLOW(B) includes FIRST(D) = {d}. Since D can be empty, it also includes FOLLOW(A) = {a}.\nFOLLOW(B) = {a, d}, so the answer is **31**.",
  "answer": [
   31,
   31
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q20",
  "year": "2019 Set 2",
  "qno": 20,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 1,
  "q": "An array of 25 distinct elements is to be sorted using quicksort. The pivot is chosen uniformly at random. The probability that the pivot element gets placed in the worst possible location in the first round of partitioning (rounded off to 2 decimal places) is ________.",
  "exp": "The worst placement is at either end, which happens when the pivot is the smallest or the largest element: $2/25 = 0.08$.",
  "answer": [
   0.08,
   0.08
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q21",
  "year": "2019 Set 2",
  "qno": 21,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The value of $3^{51} \\bmod 5$ is ________.",
  "exp": "$3^4 = 81 \\equiv 1 \\pmod 5$, so $3^{51} = (3^4)^{12} \\cdot 3^3 \\equiv 27 \\equiv 2$.",
  "answer": [
   2,
   2
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q22",
  "year": "2019 Set 2",
  "qno": 22,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Two numbers are chosen independently and uniformly at random from the set {1, 2, ..., 13}. The probability (rounded off to 3 decimal places) that their 4-bit (unsigned) binary representations have the same most significant bit is ___________.",
  "exp": "MSB 0 covers 1–7 (7 numbers), and MSB 1 covers 8–13 (6 numbers). $P = \\left(\\frac{7}{13}\\right)^2 + \\left(\\frac{6}{13}\\right)^2 = \\frac{85}{169} \\approx 0.503$.",
  "answer": [
   0.502,
   0.504
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q23",
  "year": "2019 Set 2",
  "qno": 23,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "Three concurrent processes P1, P2 and P3 access a shared variable D initialized to 100. P1 does D = D + 20, P2 does D = D − 50, and P3 does D = D + 10. They run on a uniprocessor with time-sharing. If the minimum and maximum possible values of D after all three complete are X and Y respectively, then Y − X is ______.",
  "exp": "Each update is read, compute, write, so an update can be overwritten.\n- **Minimum:** P2 reads 100, the others finish, then P2 writes 50. So X = 50.\n- **Maximum:** P2's write is lost and both additions survive: 100 + 20 + 10 = 130. So Y = 130.\n\nY − X = **80**.",
  "answer": [
   80,
   80
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q24",
  "year": "2019 Set 2",
  "qno": 24,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint main(){\n    int arr[] = {1,2,3,4,5,6,7,8,9,0,1,2,5}, *ip = arr+4;\n    printf(\"%d\\n\", ip[1]);\n    return 0;\n}\n```\nThe number displayed on execution is ________.",
  "exp": "`ip` points to `arr[4]`, so `ip[1]` is `arr[5]` = **6**.",
  "answer": [
   6,
   6
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q25",
  "year": "2019 Set 2",
  "qno": 25,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the sequence A = [−5, −10, 6, 3, −1, −2, 13, 4, −9, −1, 4, 12, −3, 0]. The subsequence sum $S(i, j) = \\sum_{k=i}^{j} A[k]$. Determine the maximum of $S(i, j)$ over $0 \\le i \\le j < 14$.",
  "exp": "Kadane's algorithm gives the best run from index 2 (value 6) to index 11 (value 12): 6 + 3 − 1 − 2 + 13 + 4 − 9 − 1 + 4 + 12 = **29**.",
  "answer": [
   29,
   29
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q26",
  "year": "2019 Set 2",
  "qno": 26,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following C function.\n```c\nvoid convert(int n){\n    if(n<0)\n        printf(\"%d\", n);\n    else {\n        convert(n/2);\n        printf(\"%d\", n%2);\n    }\n}\n```\nWhich one of the following will happen when convert is called with any positive integer n?",
  "exp": "n/2 eventually reaches 0, and `convert(0)` calls `convert(0)` again forever, since 0 is not < 0. Every `printf` comes after the recursive call, so nothing is ever printed before the stack overflows.",
  "options": [
   "It will print the binary representation of n and terminate",
   "It will print the binary representation of n in the reverse order and terminate",
   "It will print the binary representation of n but will not terminate",
   "It will not print anything and will not terminate"
  ],
  "answer": 3,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q27",
  "year": "2019 Set 2",
  "qno": 27,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint r(){\n    static int num=7;\n    return num--;\n}\nint main(){\n    for (r(); r(); r())\n        printf(\"%d\", r());\n    return 0;\n}\n```\nWhich one of the following values will be displayed?",
  "exp": "Each `r()` returns the current value and then decrements it.\n- init: 7\n- test: 6 (true), body prints **5**, update: 4\n- test: 3 (true), body prints **2**, update: 1\n- test: 0, so the loop stops\n\nOutput: 52.",
  "options": [
   "41",
   "52",
   "63",
   "630"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q28",
  "year": "2019 Set 2",
  "qno": 28,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "Machines M, N, and P have IP addresses 100.10.5.2, 100.10.5.5, and 100.10.5.6 respectively. The subnet mask is 255.255.255.252 for all three. Which one of the following is true?",
  "exp": "A /30 mask makes blocks of 4: .0–.3, .4–.7 and so on. M (.2) is in the .0 block, while N (.5) and P (.6) are both in the .4 block.",
  "options": [
   "M, N, and P all belong to the same subnet",
   "Only M and N belong to the same subnet",
   "Only N and P belong to the same subnet",
   "M, N, and P belong to three different subnets"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q29",
  "year": "2019 Set 2",
  "qno": 29,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "In an IP-over-Ethernet network, a machine X wishes to find the MAC address of another machine Y in its subnet. Which one of the following techniques can be used for this?",
  "exp": "ARP works at layer 2. X broadcasts the request to FF:FF:FF:FF:FF:FF asking who has Y's IP, and Y replies with its MAC.",
  "options": [
   "X sends an ARP request packet to the local gateway's IP address which then finds the MAC address of Y and sends to X",
   "X sends an ARP request packet to the local gateway's MAC address which then finds the MAC address of Y and sends to X",
   "X sends an ARP request packet with broadcast MAC address in its local subnet",
   "X sends an ARP request packet with broadcast IP address in its local subnet"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q30",
  "year": "2019 Set 2",
  "qno": 30,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider three 4-variable functions in sum-of-minterms form:\n$f_1 = \\Sigma(0, 2, 5, 8, 14)$, $f_2 = \\Sigma(2, 3, 6, 8, 14, 15)$, $f_3 = \\Sigma(2, 7, 11, 14)$.\nIn a circuit, $f_1$ and $f_2$ go into an AND gate, and its output is XORed with $f_3$ to give $f$. The output function f can be expressed as:",
  "exp": "$f_1 \\cdot f_2$ has the common minterms {2, 8, 14}. XOR with $f_3 = \\{2, 7, 11, 14\\}$ keeps the minterms in exactly one of the two: {8} ∪ {7, 11} = $\\Sigma(7, 8, 11)$.",
  "options": [
   "$\\Sigma(7, 8, 11)$",
   "$\\Sigma(2, 7, 8, 11, 14)$",
   "$\\Sigma(2, 14)$",
   "$\\Sigma(0, 2, 3, 5, 6, 7, 8, 11, 14, 15)$"
  ],
  "answer": 0,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q31",
  "year": "2019 Set 2",
  "qno": 31,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following languages over $\\Sigma = \\{a, b\\}$ is NOT context-free?",
  "exp": "In (C), $w$ must match $w^R$ while $a^n$ must match $b^n$, and the two pairs cross each other. A single stack can't check crossing pairs. The others are nested (A, B) or a union of three CFLs (D).",
  "options": [
   "$\\{ww^R \\mid w \\in \\{a,b\\}^*\\}$",
   "$\\{wa^nb^nw^R \\mid w \\in \\{a,b\\}^*, n \\ge 0\\}$",
   "$\\{wa^nw^Rb^n \\mid w \\in \\{a,b\\}^*, n \\ge 0\\}$",
   "$\\{a^nb^i \\mid i \\in \\{n, 3n, 5n\\}, n \\ge 0\\}$"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q32",
  "year": "2019 Set 2",
  "qno": 32,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Let F = {QR → S, R → P, S → Q} hold on relation schema X = (PQRS). X is not in BCNF. X is decomposed into Y = (PR) and Z = (QRS).\nI. Both Y and Z are in BCNF.\nII. Decomposition of X into Y and Z is dependency preserving and lossless.\nWhich of the above statements is/are correct?",
  "exp": "- In Z, $S \\to Q$ holds but S is not a superkey of QRS, so Z is not in BCNF. Statement I is false.\n- Each FD lies inside Y or Z, so dependencies are preserved. The common attribute R is a key of Y ($R \\to P$), so the join is lossless. Statement II is true.",
  "options": [
   "Both I and II",
   "I only",
   "II only",
   "Neither I nor II"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q33",
  "year": "2019 Set 2",
  "qno": 33,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "In a certain computer, virtual addresses are 64 bits and physical addresses are 48 bits. Memory is word addressable. The page size is 8 kB and the word size is 4 bytes. The TLB has 128 valid entries. At most how many distinct virtual addresses can be translated without any TLB miss?",
  "exp": "Each TLB entry covers one page: $8\\text{ kB}/4\\text{ B} = 2^{11}$ word addresses. $128 \\times 2^{11} = 2^{18} = 256 \\times 2^{10}$.",
  "options": [
   "$16 \\times 2^{10}$",
   "$256 \\times 2^{10}$",
   "$4 \\times 2^{20}$",
   "$8 \\times 2^{20}$"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q34",
  "year": "2019 Set 2",
  "qno": 34,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following sets:\nS1. Set of all recursively enumerable languages over the alphabet {0,1}\nS2. Set of all syntactically valid C programs\nS3. Set of all languages over the alphabet {0,1}\nS4. Set of all non-regular languages over the alphabet {0,1}\nWhich of the above sets are uncountable?",
  "exp": "RE languages and C programs are each described by finite strings, so both sets are countable. All languages form the power set of a countable set, which is uncountable. Removing the countably many regular languages leaves an uncountable set.",
  "options": [
   "S1 and S2",
   "S3 and S4",
   "S2 and S3",
   "S1 and S4"
  ],
  "answer": 1,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q36",
  "year": "2019 Set 2",
  "qno": 36,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following grammar and semantic actions for inherited type declaration attributes. Let X1–X6 be placeholders for the non-terminals D, T, L or L1:\n\n| Production rule | Semantic action |\n|---|---|\n| D → T L | X1.type = X2.type |\n| T → int | T.type = int |\n| T → float | T.type = float |\n| L → L1 , id | X3.type = X4.type; addType(id.entry, X5.type) |\n| L → id | addType(id.entry, X6.type) |\n\nWhich one of the following are the appropriate choices for X1, X2, X3 and X4?",
  "exp": "The type flows from T down into the list. In D → T L, L inherits T's type (L.type = T.type). In L → L1, id, the inner list inherits from its parent (L1.type = L.type).",
  "options": [
   "X1 = L, X2 = T, X3 = L1, X4 = L",
   "X1 = T, X2 = L, X3 = L1, X4 = T",
   "X1 = L, X2 = L, X3 = L1, X4 = T",
   "X1 = T, X2 = L, X3 = T, X4 = L1"
  ],
  "answer": 0,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q37",
  "year": "2019 Set 2",
  "qno": 37,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "There are n unsorted arrays A1, A2, …, An, where n is odd. Each contains n distinct elements, and no two arrays share an element. The worst-case time complexity of computing the median of the medians of A1, A2, …, An is",
  "exp": "Linear-time selection finds each array's median in $O(n)$, so all $n$ medians take $O(n^2)$. The median of those $n$ values takes another $O(n)$, for a total of $O(n^2)$.",
  "options": [
   "O(n)",
   "O(n log n)",
   "$O(n^2)$",
   "$\\Omega(n^2 \\log n)$"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q38",
  "year": "2019 Set 2",
  "qno": 38,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Let G be any connected, weighted, undirected graph.\nI. G has a unique minimum spanning tree, if no two edges of G have the same weight.\nII. G has a unique minimum spanning tree, if, for every cut of G, there is a unique minimum-weight edge crossing the cut.\nWhich of the above two statements is/are TRUE?",
  "exp": "If every cut has a unique lightest edge, the cut property forces exactly one choice everywhere, so the MST is unique. Distinct weights guarantee that condition, so I follows from II.",
  "options": [
   "I only",
   "II only",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 2,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q39",
  "year": "2019 Set 2",
  "qno": 39,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Process $i$ holds $X_i$ instances of a resource R ($1 \\le i \\le n$), and all instances of R are in use. Process $i$ may request at most $Y_i$ more instances while holding its $X_i$. Exactly two processes p and q have $Y_p = Y_q = 0$. Which one of the following conditions guarantees that no other process apart from p and q can complete execution?",
  "exp": "Only p and q can finish, and they free $X_p + X_q$ instances. If that is still less than the smallest remaining need, no other process can ever get what it needs.",
  "options": [
   "$X_p + X_q < \\min\\{Y_k \\mid k \\ne p, q\\}$",
   "$X_p + X_q < \\max\\{Y_k \\mid k \\ne p, q\\}$",
   "$\\min(X_p, X_q) \\ge \\min\\{Y_k \\mid k \\ne p, q\\}$",
   "$\\min(X_p, X_q) \\le \\max\\{Y_k \\mid k \\ne p, q\\}$"
  ],
  "answer": 0,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q40",
  "year": "2019 Set 2",
  "qno": 40,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following statements:\nI. The smallest element in a max-heap is always at a leaf node\nII. The second largest element in a max-heap is always a child of the root node\nIII. A max-heap can be constructed from a binary search tree in $\\Theta(n)$ time\nIV. A binary search tree can be constructed from a max-heap in $\\Theta(n)$ time\nWhich of the above statements are TRUE?",
  "exp": "- **I and II** follow from the heap order.\n- **III:** Bottom-up heapify builds a heap from any array in $\\Theta(n)$.\n- **IV is false:** A heap gives no sorted order, and building a BST needs $\\Omega(n \\log n)$ comparisons.",
  "options": [
   "I, II and III",
   "I, II and IV",
   "I, III and IV",
   "II, III and IV"
  ],
  "answer": 0,
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q41",
  "year": "2019 Set 2",
  "qno": 41,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Four processes run on a single processor using preemptive Shortest Remaining Time First scheduling:\n\n| Process | P1 | P2 | P3 | P4 |\n|---|---|---|---|---|\n| Arrival time (ms) | 0 | 1 | 3 | 4 |\n| CPU burst time (ms) | 3 | 1 | 3 | Z |\n\nIf the average waiting time of the processes is 1 millisecond, then the value of Z is ________.",
  "exp": "With Z = 2:\n- P1 runs 0–1, P2 preempts and runs 1–2, then P1 finishes 2–4.\n- At t = 4, P4 (2) is shorter than P3 (3), so P4 runs 4–6, then P3 runs 6–9.\n\nWaiting times are P1 1, P2 0, P3 3, P4 0. Total 4, so the average is 1 ✓. (Z = 1 gives 0.75, and Z ≥ 3 gives 1.25.)",
  "answer": [
   2,
   2
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q42",
  "year": "2019 Set 2",
  "qno": 42,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "The inode of a Unix-like file system has 12 direct, one single-indirect and one double-indirect pointers. The disk block size is 4 kB, and the disk block address is 32 bits long. The maximum possible file size is (rounded off to 1 decimal place) _________ GB.",
  "exp": "Pointers per block $= 4096/4 = 1024$.\nSize $= (12 + 1024 + 1024^2) \\times 4\\text{ KB} \\approx 4\\text{ GB} + 4\\text{ MB} + 48\\text{ KB} \\approx 4.0$ GB.",
  "answer": [
   4.0,
   4.0
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q43",
  "year": "2019 Set 2",
  "qno": 43,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the augmented grammar:\n$S' \\to S$\n$S \\to \\langle L \\rangle \\mid id$\n$L \\to L, S \\mid S$\nLet $I_0$ = CLOSURE({[S' → •S]}). The number of items in the set GOTO($I_0$, ⟨) is ________.",
  "exp": "Moving over ⟨ gives $S \\to \\langle \\bullet L \\rangle$. Its closure adds:\n- $L \\to \\bullet L, S$ and $L \\to \\bullet S$\n- $S \\to \\bullet\\langle L\\rangle$ and $S \\to \\bullet id$\n\nThat is **5** items.",
  "answer": [
   5,
   5
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q44",
  "year": "2019 Set 2",
  "qno": 44,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the matrix $R = \\begin{pmatrix}1&2&4&8\\\\1&3&9&27\\\\1&4&16&64\\\\1&5&25&125\\end{pmatrix}$. The absolute value of the product of the eigenvalues of R is ______.",
  "exp": "The product of the eigenvalues is $\\det R$. R is a Vandermonde matrix in 2, 3, 4, 5, so\n$\\det R = \\prod_{i<j}(x_j - x_i) = (1)(2)(3)(1)(2)(1) = 12$.",
  "answer": [
   12,
   12
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q45",
  "year": "2019 Set 2",
  "qno": 45,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A processor has a single-level cache with block size 8 words and word size 4 bytes. The memory system uses a 60-MHz clock. To service a cache miss, the memory controller takes 1 cycle to accept the starting address of the block, 3 cycles to fetch all eight words, and then transmits the words at 1 word per cycle. The maximum bandwidth for the memory system when the program issues a series of read operations is ______ $\\times 10^6$ bytes/sec.",
  "exp": "One block takes $1 + 3 + 8 = 12$ cycles and delivers 32 bytes.\n$\\frac{32}{12} \\times 60 \\times 10^6 = 160 \\times 10^6$ bytes/s.",
  "answer": [
   160,
   160
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q46",
  "year": "2019 Set 2",
  "qno": 46,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Let T be a full binary tree with 8 leaves (every level full). Two leaves a and b of T are chosen uniformly and independently at random. The expected value of the distance between a and b (the number of edges on the path between them), rounded off to 2 decimal places, is ______.",
  "exp": "Fix $a$. Then $b$ is:\n- the same leaf with probability 1/8 (distance 0)\n- its sibling with probability 1/8 (distance 2)\n- in the neighbouring pair with probability 2/8 (distance 4)\n- in the other half with probability 4/8 (distance 6)\n\n$E = \\frac{0 + 2 + 8 + 24}{8} = 4.25$.",
  "answer": [
   4.25,
   4.25
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q47",
  "year": "2019 Set 2",
  "qno": 47,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Suppose Y is distributed uniformly in the open interval (1, 6). The probability that the polynomial $3x^2 + 6xY + 3Y + 6$ has only real roots is (rounded off to 1 decimal place) ________.",
  "exp": "Real roots need discriminant ≥ 0: $36Y^2 - 12(3Y + 6) \\ge 0$, i.e. $Y^2 - Y - 2 \\ge 0$, i.e. $(Y-2)(Y+1) \\ge 0$.\nIn (1, 6) this means $Y \\ge 2$, so $P = \\frac{6-2}{6-1} = 0.8$.",
  "answer": [
   0.8,
   0.8
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q48",
  "year": "2019 Set 2",
  "qno": 48,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "Let Σ be the set of all bijections from {1, …, 5} to {1, …, 5}, and let id be the identity function. For a string $x = x_1x_2\\cdots x_n \\in \\Sigma^n$, let $\\pi(x) = x_1 \\circ x_2 \\circ \\cdots \\circ x_n$. Consider $L = \\{x \\in \\Sigma^* \\mid \\pi(x) = id\\}$. The minimum number of states in any DFA accepting L is ______.",
  "exp": "The DFA tracks the composed permutation so far, giving one state per permutation: $5! = 120$. Any two different permutations can be told apart (append the inverse of one), so all 120 states are needed.",
  "answer": [
   120,
   120
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q49",
  "year": "2019 Set 2",
  "qno": 49,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "15 machines need to be connected in a LAN using 8-port Ethernet switches. The switches have no separate uplink ports. The minimum number of switches needed is __________.",
  "exp": "Connecting $k$ switches in a tree uses $k - 1$ links, each taking 2 ports. Free ports $= 8k - 2(k - 1) = 6k + 2$.\n$k = 2$ gives 14 < 15, and $k = 3$ gives 20 ≥ 15. So **3** switches.",
  "answer": [
   3,
   3
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q50",
  "year": "2019 Set 2",
  "qno": 50,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 2,
  "q": "What is the minimum number of 2-input NOR gates required to implement the 4-variable function $f = \\Sigma(0, 2, 5, 7, 8, 10, 13, 15)$? Assume that all the inputs and their complements are available.",
  "exp": "The minterms are exactly those with $B = D$ (in ABCD order), so $f = B \\odot D = (B + D')(B' + D)$.\nIn NOR form: $f = \\text{NOR}(\\text{NOR}(B, D'), \\text{NOR}(B', D))$, which is **3** gates.",
  "answer": [
   3,
   3
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q51",
  "year": "2019 Set 2",
  "qno": 51,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "A database contains tables Student and Performance:\n\nStudent(Roll_no, Student_name): (1, Amit), (2, Priya), (3, Vinit), (4, Rohan), (5, Smita)\n\nPerformance(Roll_no, Subject_code, Marks): (1, A, 86), (1, B, 95), (1, C, 90), (2, A, 89), (2, C, 92), (3, C, 80)\n\n```sql\nSELECT S.Student_name, sum(P.Marks)\nFROM Student S, Performance P\nWHERE P.Marks > 84\nGROUP BY S.Student_name;\n```\nThe number of rows returned by the above SQL query is ________.",
  "exp": "There is no join condition, so every student is paired with every Performance row that has Marks > 84 (5 such rows). Grouping by student name gives one row per student: **5** rows.",
  "answer": [
   5,
   5
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q52",
  "year": "2019 Set 2",
  "qno": 52,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint main(){\n    float sum = 0.0, j = 1.0, i = 2.0;\n    while (i/j > 0.0625){\n        j = j + j;\n        sum = sum + i/j;\n        printf(\"%f\\n\", sum);\n    }\n    return 0;\n}\n```\nThe number of times sum will be printed is ________.",
  "exp": "i/j takes the values 2, 1, 0.5, 0.25 and 0.125 at the loop test (j doubles each time), and the loop prints once for each. At 0.0625 the test fails. So **5** prints.",
  "answer": [
   5,
   5
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q53",
  "year": "2019 Set 2",
  "qno": 53,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint main()\n{\n    int a[] = {2, 4, 6, 8, 10};\n    int i, sum = 0, *b = a + 4;\n    for (i = 0; i < 5; i++)\n        sum = sum + (*b - i) - *(b - i);\n    printf(\"%d\\n\", sum);\n    return 0;\n}\n```\nThe output of the above C program is ______.",
  "exp": "`*b` is 10. Each term is (10 − i) − a[4 − i]: i = 0 gives 0, i = 1 gives 9 − 8 = 1, i = 2 gives 2, i = 3 gives 3, i = 4 gives 4. The sum is **10**.",
  "answer": [
   10,
   10
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q54",
  "year": "2019 Set 2",
  "qno": 54,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "In an RSA cryptosystem, the public modulus is n = 3007 and $\\varphi(n) = 2880$. The prime factor of n which is greater than 50 is ______.",
  "exp": "With $n = pq$: $\\varphi(n) = n - (p + q) + 1$, so $p + q = 3007 - 2880 + 1 = 128$ and $pq = 3007$.\nSolving gives $p = 31$, $q = 97$.",
  "answer": [
   97,
   97
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2019set2-q55",
  "year": "2019 Set 2",
  "qno": 55,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the relations:\n\nP(X, Y, Z): (X1, Y1, Z1), (X1, Y1, Z2), (X2, Y2, Z2), (X2, Y4, Z4)\nQ(X, Y, T): (X2, Y1, 2), (X1, Y2, 5), (X1, Y1, 6), (X3, Y3, 1)\nR(Y, V): (Y1, V1), (Y3, V2), (Y2, V3), (Y2, V2)\n\nHow many tuples does this query return?\n$\\Pi_X\\big(\\sigma_{P.Y = R.Y \\wedge R.V = V2}(P \\times R)\\big) - \\Pi_X\\big(\\sigma_{Q.Y = R.Y \\wedge Q.T > 2}(Q \\times R)\\big)$",
  "exp": "- **First part:** R rows with V2 have Y3 or Y2. P has Y2 only for X2, giving {X2}.\n- **Second part:** Q rows with T > 2 are (X1, Y2) and (X1, Y1), and both Y values appear in R, giving {X1}.\n\n{X2} − {X1} = {X2}, so **1** tuple.",
  "answer": [
   1,
   1
  ],
  "note": "No official answer key was provided for 2019. This answer was worked out for the app."
 },
 {
  "id": "2018-qGA1",
  "year": "2018",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "\"From where are they bringing their books? ________ bringing _______ books from _____.\" The words that best fill the blanks are",
  "exp": "*They're* (they are) bringing *their* (belonging to them) books from *there* (that place).",
  "options": [
   "Their, they're, there",
   "They're, their, there",
   "There, their, they're",
   "They're, there, there"
  ],
  "answer": 1
 },
 {
  "id": "2018-qGA2",
  "year": "2018",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "\"A _________ investigation can sometimes yield new facts, but typically organized ones are more successful.\" The word that best fills the blank is",
  "exp": "The blank must contrast with *organized*. *Meandering* means wandering without a clear plan.",
  "options": [
   "meandering",
   "timely",
   "consistent",
   "systematic"
  ],
  "answer": 0
 },
 {
  "id": "2018-qGA3",
  "year": "2018",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The area of a square is d. What is the area of the circle which has the diagonal of the square as its diameter?",
  "exp": "The diagonal squared is $2 \\times$ the area, i.e. $2d$. The circle's area is $\\pi\\left(\\frac{\\text{diag}}{2}\\right)^2 = \\pi \\cdot \\frac{2d}{4} = \\frac{\\pi d}{2}$.",
  "options": [
   "$\\frac14\\pi d$",
   "$\\pi d^2$",
   "$\\frac14\\pi d^2$",
   "$\\frac12\\pi d$"
  ],
  "answer": 3
 },
 {
  "id": "2018-qGA4",
  "year": "2018",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "What would be the smallest natural number which when divided either by 20 or by 42 or by 76 leaves a remainder of 7 in each case?",
  "exp": "LCM(20, 42, 76) = 7980, and 7980 + 7 = 7987.",
  "options": [
   "3047",
   "6047",
   "7987",
   "63847"
  ],
  "answer": 2
 },
 {
  "id": "2018-qGA5",
  "year": "2018",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the missing number in the sequence: 2, 12, 60, 240, 720, 1440, _____, 0",
  "exp": "Each term is multiplied by 6, 5, 4, 3, 2, then 1, then 0. So 1440 × 1 = 1440, and 1440 × 0 = 0.",
  "options": [
   "2880",
   "1440",
   "720",
   "0"
  ],
  "answer": 1
 },
 {
  "id": "2018-qGA6",
  "year": "2018",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A philanthropist decided to gift Rs 750 to each male senior citizen and Rs 1000 to each female senior citizen in a town. There were 300 eligible senior citizens in all. Only 8/9th of the eligible men and 2/3rd of the eligible women claimed the gift. How much money (in Rupees) was given away in total?",
  "exp": "Each eligible man brings in $750 \\times \\frac89 = \\frac{2000}{3}$ and each eligible woman $1000 \\times \\frac23 = \\frac{2000}{3}$, the same amount. Total $= 300 \\times \\frac{2000}{3} = 2{,}00{,}000$.",
  "options": [
   "1,50,000",
   "2,00,000",
   "1,75,000",
   "1,51,000"
  ],
  "answer": 1
 },
 {
  "id": "2018-qGA7",
  "year": "2018",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "If $pqr \\ne 0$ and $p^{-x} = \\frac1q$, $q^{-y} = \\frac1r$, $r^{-z} = \\frac1p$, what is the value of the product $xyz$?",
  "exp": "$q = p^x$, $r = q^y = p^{xy}$ and $p = r^z = p^{xyz}$, so $xyz = 1$.",
  "options": [
   "−1",
   "$\\frac{1}{pqr}$",
   "1",
   "pqr"
  ],
  "answer": 2
 },
 {
  "id": "2018-qGA8",
  "year": "2018",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "In a party, 60% of the invited guests are male and 40% are female. If 80% of the invited guests attended the party and all the invited female guests attended, what is the ratio of males to females among the attendees?",
  "exp": "Out of 100 guests, 80 attended. All 40 women came, so 40 were men: 1:1.",
  "options": [
   "2:3",
   "1:1",
   "3:2",
   "2:1"
  ],
  "answer": 1
 },
 {
  "id": "2018-qGA10",
  "year": "2018",
  "qno": "GA10",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A six sided unbiased die with four green faces and two red faces is rolled seven times. Which of the following combinations is the most likely outcome?",
  "exp": "$P(k \\text{ green}) = \\binom7k\\left(\\frac23\\right)^k\\left(\\frac13\\right)^{7-k}$ peaks at $k = \\lfloor 8 \\cdot \\frac23 \\rfloor = 5$.",
  "options": [
   "Three green faces and four red faces.",
   "Four green faces and three red faces.",
   "Five green faces and two red faces.",
   "Six green faces and one red face."
  ],
  "answer": 2
 },
 {
  "id": "2018-q1",
  "year": "2018",
  "qno": 1,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following is a closed form expression for the generating function of the sequence $\\{a_n\\}$, where $a_n = 2n + 3$ for all $n = 0, 1, 2, \\dots$?",
  "exp": "$\\sum 2n x^n = \\frac{2x}{(1-x)^2}$ and $\\sum 3x^n = \\frac{3}{1-x}$. Adding them: $\\frac{2x + 3(1-x)}{(1-x)^2} = \\frac{3-x}{(1-x)^2}$.",
  "options": [
   "$\\frac{3}{(1-x)^2}$",
   "$\\frac{3x}{(1-x)^2}$",
   "$\\frac{2-x}{(1-x)^2}$",
   "$\\frac{3-x}{(1-x)^2}$"
  ],
  "answer": 3
 },
 {
  "id": "2018-q2",
  "year": "2018",
  "qno": 2,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C program.\n```c\n#include<stdio.h>\nstruct Ournode{\n    char x,y,z;\n};\nint main(){\n    struct Ournode p = {'1', '0', 'a'+2};\n    struct Ournode *q = &p;\n    printf(\"%c, %c\", *((char*)q+1), *((char*)q+2));\n    return 0;\n}\n```\nThe output of this program is:",
  "exp": "The struct's chars sit one after another, so byte 1 is y = '0' and byte 2 is z = 'a' + 2 = 'c'. `%c` prints the characters without quotes: 0, c.",
  "options": [
   "0, c",
   "0, a+2",
   "'0', 'a+2'",
   "'0', 'c'"
  ],
  "answer": 0
 },
 {
  "id": "2018-q3",
  "year": "2018",
  "qno": 3,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "A queue is implemented using a non-circular singly linked list with a head pointer and a tail pointer (links run from head towards tail). Enqueue inserts a new node at the head, and dequeue deletes a node from the tail. What is the time complexity of the most time-efficient implementation of enqueue and dequeue, respectively?",
  "exp": "Inserting at the head is O(1). Deleting the tail needs the node before it, and in a singly linked list that means walking from the head: θ(n).",
  "options": [
   "$\\theta(1), \\theta(1)$",
   "$\\theta(1), \\theta(n)$",
   "$\\theta(n), \\theta(1)$",
   "$\\theta(n), \\theta(n)$"
  ],
  "answer": 1
 },
 {
  "id": "2018-q4",
  "year": "2018",
  "qno": 4,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $\\oplus$ and $\\odot$ denote XOR and XNOR. Which one of the following is NOT CORRECT?",
  "exp": "Left side: $1 \\oplus Q = \\overline Q$. Right side: $0 \\odot \\overline Q = Q$ (XNOR with 0 inverts). They differ, so D is wrong. A, B and C are standard identities.",
  "options": [
   "$\\overline{P \\oplus Q} = P \\odot Q$",
   "$\\overline{P} \\oplus Q = P \\odot Q$",
   "$\\overline{P} \\oplus \\overline{Q} = P \\oplus Q$",
   "$(P \\oplus \\overline{P}) \\oplus Q = (P \\odot \\overline{P}) \\odot \\overline{Q}$"
  ],
  "answer": 3
 },
 {
  "id": "2018-q5",
  "year": "2018",
  "qno": 5,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the processor design characteristics: I. Register-to-register arithmetic operations only; II. Fixed-length instruction format; III. Hardwired control unit. Which of these are used in the design of a RISC processor?",
  "exp": "RISC designs use load/store with register-only ALU operations, fixed-length instructions, and fast hardwired control. All three apply.",
  "options": [
   "I and II only",
   "II and III only",
   "I and III only",
   "I, II and III"
  ],
  "answer": 3
 },
 {
  "id": "2018-q6",
  "year": "2018",
  "qno": 6,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Let N be an NFA with n states, and let k be the number of states of a minimal DFA equivalent to N. Which one of the following is necessarily true?",
  "exp": "The subset construction gives a DFA with at most $2^n$ states, so the minimal one has $k \\le 2^n$. k can also be much smaller than n.",
  "options": [
   "$k \\ge 2^n$",
   "$k \\ge n$",
   "$k \\le n^2$",
   "$k \\le 2^n$"
  ],
  "answer": 3
 },
 {
  "id": "2018-q7",
  "year": "2018",
  "qno": 7,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "The set of all recursively enumerable languages is",
  "exp": "Run both TMs in parallel and accept if both accept. RE languages are not closed under complement, include non-recursive languages, and are countable.",
  "options": [
   "closed under complementation.",
   "closed under intersection.",
   "a subset of the set of all recursive languages.",
   "an uncountable set."
  ],
  "answer": 1
 },
 {
  "id": "2018-q8",
  "year": "2018",
  "qno": 8,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following statements is FALSE?",
  "exp": "Type checking is part of semantic analysis, which runs after parsing (it needs the syntax tree).",
  "options": [
   "Context-free grammar can be used to specify both lexical and syntax rules.",
   "Type checking is done before parsing.",
   "High-level language programs can be translated to different Intermediate Representations.",
   "Arguments to a function can be passed using the program stack."
  ],
  "answer": 1
 },
 {
  "id": "2018-q9",
  "year": "2018",
  "qno": 9,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "These events occur after a device controller issues an interrupt while process L is running:\n(P) The processor pushes the process status of L onto the control stack.\n(Q) The processor finishes the execution of the current instruction.\n(R) The processor executes the interrupt service routine.\n(S) The processor pops the process status of L from the control stack.\n(T) The processor loads the new PC value based on the interrupt.\nWhich is the correct order?",
  "exp": "The CPU finishes the current instruction (Q), saves L's state (P), jumps to the handler (T), runs it (R), then restores L (S).",
  "options": [
   "QPTRS",
   "PTRSQ",
   "TRPQS",
   "QTPRS"
  ],
  "answer": 0
 },
 {
  "id": "2018-q10",
  "year": "2018",
  "qno": 10,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "In a demand-paging system, a memory access takes M units if the page is in memory and D units if it causes a page fault. The measured average memory access time is X units. What is the page fault rate?",
  "exp": "$X = (1-p)M + pD$, so $p = \\frac{X - M}{D - M}$.",
  "options": [
   "(D – M) / (X – M)",
   "(X – M) / (D – M)",
   "(D – X) / (D – M)",
   "(X – M) / (D – X)"
  ],
  "answer": 1
 },
 {
  "id": "2018-q11",
  "year": "2018",
  "qno": 11,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "In an ER model, R is a many-to-one relationship from entity set E1 to E2. E1 and E2 participate totally in R, and the cardinality of E1 is greater than that of E2. Which one of the following is true about R?",
  "exp": "Many-to-one means each E1 entity links to at most one E2 entity, and total participation makes it at least one. So it is exactly one.",
  "options": [
   "Every entity in E1 is associated with exactly one entity in E2.",
   "Some entity in E1 is associated with more than one entity in E2.",
   "Every entity in E2 is associated with exactly one entity in E1.",
   "Every entity in E2 is associated with at most one entity in E1."
  ],
  "answer": 0
 },
 {
  "id": "2018-q12",
  "year": "2018",
  "qno": 12,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider tables Book(isbn, bname) and Stock(isbn, copies) and four queries:\nQuery 1: `SELECT B.isbn, S.copies FROM Book B INNER JOIN Stock S ON B.isbn = S.isbn;`\nQuery 2: same with LEFT OUTER JOIN\nQuery 3: same with RIGHT OUTER JOIN\nQuery 4: same with FULL OUTER JOIN\nWhich one is certain to have an output that is a superset of the outputs of the other three?",
  "exp": "A full outer join contains the inner join rows plus the unmatched rows from both sides, so it contains the left and right join results too.",
  "options": [
   "Query 1",
   "Query 2",
   "Query 3",
   "Query 4"
  ],
  "answer": 3
 },
 {
  "id": "2018-q13",
  "year": "2018",
  "qno": 13,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the fields with their length in bits:\nP. UDP Header's Port Number; Q. Ethernet MAC Address; R. IPv6 Next Header; S. TCP Header's Sequence Number\nI. 48; II. 8; III. 32; IV. 16",
  "exp": "A port is 16 bits, a MAC address 48, IPv6 Next Header 8, and a TCP sequence number 32.",
  "options": [
   "P-III, Q-IV, R-II, S-I",
   "P-II, Q-I, R-IV, S-III",
   "P-IV, Q-I, R-II, S-III",
   "P-IV, Q-I, R-III, S-II"
  ],
  "answer": 2
 },
 {
  "id": "2018-q14",
  "year": "2018",
  "qno": 14,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider these statements about TCP slow start (cwnd = congestion window, MSS = maximum segment size):\n(i) cwnd increases by 2 MSS on every successful acknowledgment.\n(ii) cwnd approximately doubles on every successful acknowledgement.\n(iii) cwnd increases by 1 MSS every round trip time.\n(iv) cwnd approximately doubles every round trip time.\nWhich one is correct?",
  "exp": "In slow start, each ACK adds 1 MSS. Over one RTT the whole window is acknowledged, so cwnd roughly doubles every RTT.",
  "options": [
   "Only (ii) and (iii) are true",
   "Only (i) and (iii) are true",
   "Only (iv) is true",
   "Only (i) and (iv) are true"
  ],
  "answer": 2
 },
 {
  "id": "2018-q15",
  "year": "2018",
  "qno": 15,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Two people P and Q each roll a fair 6-faced die. The lower number wins; on a tie they roll again until there is no tie. A trial is one throw by both. The probability (rounded to 3 decimal places) that one of them wins on the third trial is _____.",
  "exp": "$P(\\text{tie}) = \\frac16$. Winning on trial 3 means two ties, then no tie: $\\left(\\frac16\\right)^2 \\cdot \\frac56 = \\frac{5}{216} \\approx 0.023$.",
  "answer": [
   0.021,
   0.024
  ]
 },
 {
  "id": "2018-q16",
  "year": "2018",
  "qno": 16,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The value of $\\int_0^{\\pi/4} x\\cos(x^2)\\,dx$, correct to three decimal places (assuming $\\pi = 3.14$), is _____.",
  "exp": "Substitute $u = x^2$: the integral is $\\frac12\\sin(x^2)\\Big|_0^{\\pi/4} = \\frac12\\sin(0.616) \\approx 0.289$.",
  "answer": [
   0.27,
   0.3
  ]
 },
 {
  "id": "2018-q17",
  "year": "2018",
  "qno": 17,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the matrix $A = uv^T$ where $u = \\begin{pmatrix}1\\\\2\\end{pmatrix}$ and $v = \\begin{pmatrix}1\\\\1\\end{pmatrix}$. The largest eigenvalue of A is _____.",
  "exp": "$A$ has rank 1, so its only non-zero eigenvalue is $v^Tu = 1 + 2 = 3$ (eigenvector $u$).",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2018-q19",
  "year": "2018",
  "qno": 19,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let G be a finite group on 84 elements. The size of a largest possible proper subgroup of G is ________.",
  "exp": "A subgroup's order divides 84. The largest proper divisor is 42, and for example the cyclic group of order 84 has a subgroup of order 42.",
  "answer": [
   42,
   42
  ]
 },
 {
  "id": "2018-q20",
  "year": "2018",
  "qno": 20,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "The postorder traversal of a binary tree is 8,9,6,7,4,5,2,3,1, and its inorder traversal is 8,6,9,4,7,2,5,1,3. The height of a tree is the length of the longest path from the root to any leaf. The height of this binary tree is ______.",
  "exp": "Rebuild the tree:\n- The root is 1, with left part 8,6,9,4,7,2,5 and right child 3.\n- The left root is 2: its left part 8,6,9,4,7 has root 4, and its right child is 5.\n- 4 has left child 6 (with children 8 and 9) and right child 7.\n\nThe longest path is 1→2→4→6→8, which has 4 edges.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2018-q21",
  "year": "2018",
  "qno": 21,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following C program:\n```c\n#include <stdio.h>\nint counter = 0;\nint calc (int a, int b) {\n    int c;\n    counter++;\n    if (b==3) return (a*a*a);\n    else {\n        c = calc(a, b/3);\n        return (c*c*c);\n    }\n}\nint main (){\n    calc(4, 81);\n    printf (\"%d\", counter);\n}\n```\nThe output of this program is _____.",
  "exp": "b goes 81 → 27 → 9 → 3, so `calc` is called 4 times.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2018-q22",
  "year": "2018",
  "qno": 22,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "A sequential circuit has two positive edge-triggered D flip-flops in series: input `in` drives the first flip-flop's D, its Q drives the second flip-flop's D, and the second Q is `out`. Both share the clock. The number of states in the state transition diagram of this circuit that have a transition back to the same state on some value of \"in\" is _____.",
  "exp": "The next state of (Q1, Q2) is (in, Q1). It equals the current state only if Q2 = Q1 = in, which happens for 00 (with in = 0) and 11 (with in = 1). So 2 states.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2018-q23",
  "year": "2018",
  "qno": 23,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A 32-bit wide main memory unit with a capacity of 1 GB is built using 256M × 4-bit DRAM chips. The number of rows of memory cells in each DRAM chip is $2^{14}$. One refresh operation takes 50 ns, and the refresh period is 2 ms. The percentage (rounded to the closest integer) of time available for memory read/write operations is ______.",
  "exp": "All chips refresh in parallel, so each period refreshes $2^{14}$ rows: $16384 \\times 50\\text{ ns} = 0.819$ ms out of 2 ms, i.e. 41%. That leaves about **59%**.",
  "answer": [
   59,
   60
  ]
 },
 {
  "id": "2018-q24",
  "year": "2018",
  "qno": 24,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "A system has 3 processes that share 4 instances of the same resource type. Each process can request a maximum of K instances, one at a time. The largest value of K that will always avoid deadlock is ____.",
  "exp": "Deadlock is impossible if $3(K - 1) + 1 \\le 4$, i.e. even when everyone holds $K - 1$, one instance is left to let someone finish. So $K \\le 2$.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2018-q25",
  "year": "2018",
  "qno": 25,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 1,
  "q": "A long-lived TCP session has an end-to-end bandwidth of 1 Gbps ($10^9$ bits/s) and starts with sequence number 1234. The minimum time (in seconds, rounded to the closest integer) before this sequence number can be used again is _______.",
  "exp": "The sequence space is $2^{32}$ bytes, and the link sends $1.25 \\times 10^8$ bytes/s. Wrap time $= \\frac{4.29 \\times 10^9}{1.25 \\times 10^8} \\approx 34$ s.",
  "answer": [
   34,
   34
  ]
 },
 {
  "id": "2018-q26",
  "year": "2018",
  "qno": 26,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider a matrix P whose only eigenvectors are the multiples of $\\begin{pmatrix}1\\\\4\\end{pmatrix}$.\n(I) P does not have an inverse\n(II) P has a repeated eigenvalue\n(III) P cannot be diagonalized\nWhich option is correct?",
  "exp": "A 2×2 matrix with only one independent eigenvector must have a repeated eigenvalue and cannot be diagonalised. That eigenvalue needn't be 0: e.g. $\\begin{pmatrix}1&*\\\\0&1\\end{pmatrix}$-type matrices are invertible.",
  "options": [
   "Only I and III are necessarily true",
   "Only II is necessarily true",
   "Only I and II are necessarily true",
   "Only II and III are necessarily true"
  ],
  "answer": 3
 },
 {
  "id": "2018-q27",
  "year": "2018",
  "qno": 27,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let N be the natural numbers. P: set of rational numbers; Q: set of functions from {0, 1} to N; R: set of functions from N to {0, 1}; S: set of finite subsets of N. Which of these sets are countable?",
  "exp": "The rationals, pairs of naturals (Q) and finite subsets are all countable. Functions N → {0,1} correspond to all subsets of N, which is uncountable (Cantor).",
  "options": [
   "Q and S only",
   "P and S only",
   "P and R only",
   "P, Q and S only"
  ],
  "answer": 3
 },
 {
  "id": "2018-q28",
  "year": "2018",
  "qno": 28,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider $\\varphi \\equiv \\exists s\\exists t\\exists u\\,\\forall v\\forall w\\forall x\\forall y\\ \\psi(s,t,u,v,w,x,y)$, where ψ is quantifier-free, uses only predicate symbols and possibly equality, and has no function symbols. Suppose φ has a model with a universe of 7 elements. Which one is necessarily true?",
  "exp": "Take the 7-element model and keep only the witnesses for s, t and u. Universal statements stay true in a sub-structure (there are no functions to break closure), so φ has a model with at most 3 elements.",
  "options": [
   "There exists at least one model of φ with universe of size less than or equal to 3.",
   "There exists no model of φ with universe of size less than or equal to 3.",
   "There exists no model of φ with universe of size greater than 7.",
   "Every model of φ has a universe of size equal to 7."
  ],
  "answer": 0
 },
 {
  "id": "2018-q29",
  "year": "2018",
  "qno": 29,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following C program:\n```c\n#include<stdio.h>\nvoid fun1(char *s1, char *s2){\n    char *tmp;\n    tmp = s1; s1 = s2; s2 = tmp;\n}\nvoid fun2(char **s1, char **s2){\n    char *tmp;\n    tmp = *s1; *s1 = *s2; *s2 = tmp;\n}\nint main(){\n    char *str1 = \"Hi\", *str2 = \"Bye\";\n    fun1(str1, str2); printf(\"%s %s \", str1, str2);\n    fun2(&str1, &str2); printf(\"%s %s\", str1, str2);\n    return 0;\n}\n```\nThe output of the program is",
  "exp": "`fun1` swaps local copies of the pointers, so main sees no change: Hi Bye. `fun2` gets the addresses of the pointers and really swaps them: Bye Hi.",
  "options": [
   "Hi Bye Bye Hi",
   "Hi Bye Hi Bye",
   "Bye Hi Hi Bye",
   "Bye Hi Bye Hi"
  ],
  "answer": 0
 },
 {
  "id": "2018-q30",
  "year": "2018",
  "qno": 30,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Let G be a simple undirected graph, TD a depth first search tree of G, and TB a breadth first search tree of G.\n(I) No edge of G is a cross edge with respect to TD.\n(II) For every edge (u, v) of G, if u is at depth i and v at depth j in TB, then |i − j| = 1.\nWhich must necessarily be true?",
  "exp": "In an undirected DFS every non-tree edge goes to an ancestor, so there are no cross edges. In BFS, edges can join two vertices at the same depth (e.g. in a triangle), so |i − j| can be 0.",
  "options": [
   "I only",
   "II only",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 0
 },
 {
  "id": "2018-q31",
  "year": "2018",
  "qno": 31,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Multiplying a p×q matrix by a q×r matrix takes pqr scalar multiplications. In a parenthesization, GiGi+1 is an *explicitly computed pair* if they are multiplied directly. For the chain F1F2F3F4F5 with dimensions 2×25, 25×3, 3×16, 16×1 and 1×1000, in the parenthesization that minimizes total scalar multiplications, the explicitly computed pairs is/are",
  "exp": "The best order is $(F_1(F_2(F_3F_4)))F_5$: $48 + 75 + 50 + 2000 = 2173$ multiplications. Shrinking to the width-1 dimension early keeps every product cheap. Only $F_3F_4$ are multiplied directly as a pair.",
  "options": [
   "F1F2 and F3F4 only",
   "F2F3 only",
   "F3F4 only",
   "F1F2 and F4F5 only"
  ],
  "answer": 2
 },
 {
  "id": "2018-q32",
  "year": "2018",
  "qno": 32,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following C code, where `unsigned long int` is 64 bits.\n```c\nunsigned long int fun(unsigned long int n){\n    unsigned long int i, j = 0, sum = 0;\n    for (i = n; i > 1; i = i/2) j++;\n    for ( ; j > 1; j = j/2) sum++;\n    return(sum);\n}\n```\nThe value returned when we call fun with the input $2^{40}$ is",
  "exp": "The first loop counts halvings: j = 40. The second loop runs while j > 1: 40, 20, 10, 5, 2. That is 5 times.",
  "options": [
   "4",
   "5",
   "6",
   "40"
  ],
  "answer": 1
 },
 {
  "id": "2018-q33",
  "year": "2018",
  "qno": 33,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the unsigned 8-bit fixed point representation b7 b6 b5 b4 b3 . b2 b1 b0, with the binary point between b3 and b2. Which of these decimal numbers cannot be represented exactly?\n(i) 31.500 (ii) 0.875 (iii) 12.100 (iv) 3.001",
  "exp": "There are 3 fractional bits, so only multiples of 1/8 (up to 31.875) are representable. 31.5 and 0.875 = 7/8 are fine. 12.1 and 3.001 are not multiples of 1/8.",
  "options": [
   "None of (i), (ii), (iii), (iv) can be exactly represented",
   "Only (ii) cannot be exactly represented",
   "Only (iii) and (iv) cannot be exactly represented",
   "Only (i) and (ii) cannot be exactly represented"
  ],
  "answer": 2
 },
 {
  "id": "2018-q34",
  "year": "2018",
  "qno": 34,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "The physical address space is $2^P$ bytes, the word length is $2^W$ bytes, the cache capacity is $2^N$ bytes, and each cache block is $2^M$ words. For a K-way set-associative cache, the length (in bits) of the tag field is",
  "exp": "Index + offset address one way of the cache: $2^N / K$ bytes, i.e. $N - \\log_2 K$ bits. So tag $= P - N + \\log_2 K$.",
  "options": [
   "$P - N - \\log_2 K$",
   "$P - N + \\log_2 K$",
   "$P - N - M - W - \\log_2 K$",
   "$P - N - M - W + \\log_2 K$"
  ],
  "answer": 1
 },
 {
  "id": "2018-q35",
  "year": "2018",
  "qno": 35,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Which of the following languages are context-free?\nI. $\\{a^mb^nc^pd^q \\mid m + p = n + q\\}$\nII. $\\{a^mb^nc^pd^q \\mid m = n \\text{ and } p = q\\}$\nIII. $\\{a^mb^nc^pd^q \\mid m = n = p \\text{ and } p \\ne q\\}$\nIV. $\\{a^mb^nc^pd^q \\mid mn = p + q\\}$\n(all exponents ≥ 0)",
  "exp": "I: a single counter goes up on a, down on b, up on c and down on d, and must end at 0, so it is CF. II: two separate matched pairs, so CF. III needs $a^nb^nc^n$, which is not CF. IV needs multiplication, which is not CF.",
  "options": [
   "I and IV only",
   "I and II only",
   "II and III only",
   "II and IV only"
  ],
  "answer": 1
 },
 {
  "id": "2018-q36",
  "year": "2018",
  "qno": 36,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider these problems:\n(I) For an unrestricted grammar G and a string w, whether w ∈ L(G)\n(II) Given a Turing machine M, whether L(M) is regular\n(III) Given two grammars G1 and G2, whether L(G1) = L(G2)\n(IV) Given an NFA N, whether there is a deterministic PDA P such that N and P accept the same language.\nWhich statement is correct?",
  "exp": "I is TM membership, II follows from Rice's theorem, and III includes CFG equivalence. All three are undecidable. IV is always yes: every regular language is a DCFL.",
  "options": [
   "Only I and II are undecidable",
   "Only III is undecidable",
   "Only II and IV are undecidable",
   "Only I, II and III are undecidable"
  ],
  "answer": 3
 },
 {
  "id": "2018-q37",
  "year": "2018",
  "qno": 37,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "A lexical analyzer recognises three tokens over {a, b, c}:\nT1: a?(b|c)*a\nT2: b?(a|c)*b\nT3: c?(b|a)*c\nHere x? means 0 or 1 occurrence of x, and the analyzer outputs the token that matches the longest possible prefix. For the string `bbaacabc`, which sequence of tokens does it output?",
  "exp": "T3 matches `bbaac` (no leading c, then (b|a)* = bbaa, then c), which is longer than any T1 or T2 match. The rest, `abc`, is again T3: ab, then c.",
  "options": [
   "T1 T2 T3",
   "T1 T1 T3",
   "T2 T1 T3",
   "T3 T3"
  ],
  "answer": 3
 },
 {
  "id": "2018-q39",
  "year": "2018",
  "qno": 39,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "A system has resources E, F and G and processes P0–P3. Only 3 instances of E and 3 of F are available.\n\n| | Alloc E | Alloc F | Alloc G | Max E | Max F | Max G |\n|---|---|---|---|---|---|---|\n| P0 | 1 | 0 | 1 | 4 | 3 | 1 |\n| P1 | 1 | 1 | 2 | 2 | 1 | 4 |\n| P2 | 1 | 0 | 3 | 1 | 3 | 3 |\n| P3 | 2 | 0 | 0 | 5 | 4 | 1 |\n\nFrom the perspective of deadlock avoidance, which one is true?",
  "exp": "Need = Max − Alloc: P0 (3,3,0), P1 (1,0,2), P2 (0,3,0), P3 (3,4,1). Available is (3,3,0).\n- P0 can run, giving (4,3,1). Then P2 runs, giving (5,3,4).\n- Then P1 runs, giving (6,4,6), and finally P3.\n\nA safe sequence exists.",
  "options": [
   "The system is in safe state.",
   "The system is not in safe state, but would be safe if one more instance of E were available",
   "The system is not in safe state, but would be safe if one more instance of F were available",
   "The system is not in safe state, but would be safe if one more instance of G were available"
  ],
  "answer": 0
 },
 {
  "id": "2018-q40",
  "year": "2018",
  "qno": 40,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "In a producer-consumer solution with buffer size N, semaphores empty, full and mutex start at 0, N and 1. *empty* counts filled slots the consumer can read, and *full* counts free slots the producer can write.\n```\nProducer:              Consumer:\ndo{                    do{\n  wait(P);               wait(R);\n  wait(mutex);           wait(mutex);\n  //Add item             //Consume item\n  signal(mutex);         signal(mutex);\n  signal(Q);             signal(S);\n}while(1);             }while(1);\n```\nWhich assignment to P, Q, R and S is correct?",
  "exp": "With these (unusual) names, the producer waits for a free slot (full) and then signals an item (empty). The consumer waits for an item (empty) and signals a free slot (full).",
  "options": [
   "P: full, Q: full, R: empty, S: empty",
   "P: empty, Q: empty, R: full, S: full",
   "P: full, Q: empty, R: empty, S: full",
   "P: empty, Q: full, R: full, S: empty"
  ],
  "answer": 2
 },
 {
  "id": "2018-q41",
  "year": "2018",
  "qno": 41,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider relations r(A, B) and s(B, C), where s.B is a primary key and r.B is a foreign key referencing s.B. Neither has null values. Let LOJ be natural left outer join. Which query is NOT equivalent to $Q: r \\bowtie (\\sigma_{B<5}(s))$?",
  "exp": "In (C), r tuples with B ≥ 5 have no partner but are still kept, padded with NULLs. Q drops them. In the other options the foreign key guarantees a match, so they equal Q.",
  "options": [
   "$\\sigma_{B<5}(r \\bowtie s)$",
   "$\\sigma_{B<5}(r \\text{ LOJ } s)$",
   "$r \\text{ LOJ } (\\sigma_{B<5}(s))$",
   "$\\sigma_{B<5}(r) \\text{ LOJ } s$"
  ],
  "answer": 2
 },
 {
  "id": "2018-q42",
  "year": "2018",
  "qno": 42,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Which of these schemas is in 3NF but not in BCNF?\nSchema I: Registration(rollno, courses), where courses is set-valued; rollno → courses\nSchema II: Registration(rollno, courseid, email); rollno, courseid → email; email → rollno\nSchema III: Registration(rollno, courseid, marks, grade); rollno, courseid → marks, grade; marks → grade\nSchema IV: Registration(rollno, courseid, credit); rollno, courseid → credit; courseid → credit",
  "exp": "In II, email → rollno has a non-superkey on the left, so it is not BCNF. rollno is prime (part of key {email, courseid}), so 3NF holds. I isn't even 1NF, III has a transitive dependency, and IV has a partial dependency.",
  "options": [
   "Schema I",
   "Schema II",
   "Schema III",
   "Schema IV"
  ],
  "answer": 1
 },
 {
  "id": "2018-q43",
  "year": "2018",
  "qno": 43,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Let G be a graph with 100! vertices, each labelled by a distinct permutation of 1, 2, …, 100. There is an edge between u and v iff u's label can be obtained by swapping two adjacent numbers in v's label. Let y be the degree of a vertex and z the number of connected components. Then y + 10z = _____.",
  "exp": "Each permutation has 99 adjacent swaps, so y = 99. Adjacent swaps generate every permutation (bubble sort), so the graph is connected: z = 1. 99 + 10 = **109**.",
  "answer": [
   109,
   109
  ]
 },
 {
  "id": "2018-q44",
  "year": "2018",
  "qno": 44,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The temperature of Guwahati (G) and Delhi (D) is high (H), medium (M) or low (L). The table gives P(Delhi | Guwahati):\n\n| | H_D | M_D | L_D |\n|---|---|---|---|\n| H_G | 0.40 | 0.48 | 0.12 |\n| M_G | 0.10 | 0.65 | 0.25 |\n| L_G | 0.01 | 0.50 | 0.49 |\n\nIf P(H_G) = 0.2, P(M_G) = 0.5 and P(L_G) = 0.3, the probability (to two decimal places) that Guwahati has high temperature given that Delhi has high temperature is _______.",
  "exp": "$P(H_D) = 0.2(0.4) + 0.5(0.1) + 0.3(0.01) = 0.133$. By Bayes, $P(H_G \\mid H_D) = \\frac{0.08}{0.133} \\approx 0.60$.",
  "answer": [
   0.6,
   0.62
  ]
 },
 {
  "id": "2018-q45",
  "year": "2018",
  "qno": 45,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following pseudo-code (x and y are integers).\n```\nCount(x,y) {\n    if (y != 1){\n        if (x != 1) {\n            print(\"*\");\n            Count(x/2, y);\n        }\n        else {\n            y = y-1;\n            Count(1024, y);\n        }\n    }\n}\n```\nThe number of times the print statement runs for Count(1024, 1024) is _____.",
  "exp": "For each y from 1024 down to 2 (1023 values), x halves from 1024 to 1, printing 10 times. 1023 × 10 = **10230**.",
  "answer": [
   10230,
   10230
  ]
 },
 {
  "id": "2018-q46",
  "year": "2018",
  "qno": 46,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "The number of possible min-heaps containing each value from {1, 2, 3, 4, 5, 6, 7} exactly once is _____.",
  "exp": "1 is the root. Choose which 3 of the remaining 6 go to the left subtree: $\\binom63 = 20$. Each 3-node subtree can be a heap in 2 ways: $20 \\times 2 \\times 2 = 80$.",
  "answer": [
   80,
   80
  ]
 },
 {
  "id": "2018-q48",
  "year": "2018",
  "qno": 48,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Items (one unit each), with a knapsack limit of 11 kg:\n\n| Item | Weight (kg) | Value (Rs) |\n|---|---|---|\n| 1 | 10 | 60 |\n| 2 | 7 | 28 |\n| 3 | 4 | 20 |\n| 4 | 2 | 24 |\n\nV_opt is the best total value (no splitting). A greedy algorithm sorts items by value/weight in descending order and packs them in that order; its total value is V_greedy. The value of V_opt − V_greedy is ______.",
  "exp": "The optimum takes item 1 alone (60). Greedy order by ratio is 4 (12), 1 (6), 3 (5), 2 (4): it takes 4, skips 1 (12 kg > 11), takes 3, skips 2, for 24 + 20 = 44. 60 − 44 = **16**.",
  "answer": [
   16,
   16
  ]
 },
 {
  "id": "2018-q49",
  "year": "2018",
  "qno": 49,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 2,
  "q": "For $F(P, Q, R, S) = \\sum m(0, 2, 5, 7, 9, 11) + d(3, 8, 10, 12, 14)$, the number of essential prime implicants is ______.",
  "exp": "The prime implicants are $\\overline{Q}\\,\\overline{S}$, $\\overline{P}QS$, $P\\overline{Q}$, $\\overline{P}RS$, $\\overline{Q}R$ and $P\\overline{S}$. The essential ones are:\n- $\\overline{Q}\\,\\overline{S}$, the only cover for 0\n- $\\overline{P}QS$, the only cover for 5\n- $P\\overline{Q}$, the only cover for 9\n\nThat is **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2018-q50",
  "year": "2018",
  "qno": 50,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A RISC pipeline has stages IF, ID, OF, PO and WB. IF, ID, OF and WB take 1 cycle each. For 100 instructions, in PO 40 instructions take 3 cycles, 35 take 2 cycles and 25 take 1 cycle. There are no data or control hazards. The number of clock cycles required to complete all 100 instructions is ______.",
  "exp": "An ideal 5-stage pipeline needs 5 + 99 = 104 cycles. Every extra PO cycle stalls the pipeline: 40 × 2 + 35 × 1 = 115 extra. Total **219**.",
  "answer": [
   219,
   219
  ]
 },
 {
  "id": "2018-q51",
  "year": "2018",
  "qno": 51,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A processor has 16 integer registers and 64 floating point registers and a 2-byte instruction format. Type-1: 4 instructions with 3 integer register operands. Type-2: 8 instructions with 2 FP register operands. Type-3: 14 instructions with one integer and one FP register operand. Type-4: N instructions with one FP register operand. The maximum value of N is ______.",
  "exp": "Integer registers need 4 bits and FP registers 6 bits. Out of $2^{16}$ encodings:\n- Type-1 uses $4 \\times 2^{12}$\n- Type-2 uses $8 \\times 2^{12}$\n- Type-3 uses $14 \\times 2^{10}$\n\nThe rest is $65536 - 63488 = 2048$. Each Type-4 instruction needs $2^6$ encodings, so $N = 32$.",
  "answer": [
   32,
   32
  ]
 },
 {
  "id": "2018-q53",
  "year": "2018",
  "qno": 53,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A disk has 4 platters, 200 cylinders (0–199) and 256 sectors per track. Six requests [sector, cylinder, platter] arrive together: [120, 72, 2], [180, 134, 1], [60, 20, 0], [212, 86, 3], [56, 116, 2], [118, 16, 1]. The head is at cylinder 80 (sector 100), moving towards higher cylinders. Moving the head over 100 cylinders costs 20 mW, and each reversal of direction costs 15 mW; other costs are negligible. The total power consumption (mW) to serve all requests with SSTF is _______.",
  "exp": "SSTF order: 80 → 86 → 72 → 116 → 134 → 20 → 16.\n- Movement: 6 + 14 + 44 + 18 + 114 + 4 = 200 cylinders, which costs 40 mW.\n- Reversals: at 86, at 72 and at 134, which costs 3 × 15 = 45 mW.\n\nTotal **85 mW**.",
  "answer": [
   85,
   85
  ]
 },
 {
  "id": "2018-q54",
  "year": "2018",
  "qno": 54,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "An IP packet of 4,500 bytes (including a 20-byte IPv4 header and a 40-byte TCP header) is forwarded to a router with MTU 600 bytes. Every fragment has a 20-byte IP header, and the first fragment's offset is 0. The fragmentation offset value stored in the third fragment is _______.",
  "exp": "Each fragment can carry 580 bytes, rounded down to a multiple of 8: 576. The third fragment starts at byte 1152, and the offset is stored in 8-byte units: 1152 / 8 = **144**.",
  "answer": [
   144,
   144
  ]
 },
 {
  "id": "2018-q55",
  "year": "2018",
  "qno": 55,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "Nodes share a broadcast medium. A node with a packet carrier-senses for 5 time units; if idle, it transmits in the next unit; if busy, it waits until the medium is free and senses for 5 units again. Transmissions last 20 units, with no collision detection. The signal travels 10 meters per unit time. Nodes P and Q are d meters apart. P starts transmitting at t = 0; Q gets a packet at t = 0 and begins carrier-sensing. The maximum d (meters, rounded) that lets Q avoid colliding with P's transmission is _____.",
  "exp": "Q senses during t = 0 to 5. To notice P, P's signal must reach Q within those 5 units: d / 10 ≤ 5, so d ≤ **50** m.",
  "answer": [
   50,
   50
  ]
 },
 {
  "id": "2017set1-q1",
  "year": "2017 Set 1",
  "qno": 1,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "The statement $(\\lnot p) \\Rightarrow (\\lnot q)$ is logically equivalent to which of the statements below?\nI. $p \\Rightarrow q$  II. $q \\Rightarrow p$  III. $(\\lnot q) \\vee p$  IV. $(\\lnot p) \\vee q$",
  "exp": "$\\lnot p \\Rightarrow \\lnot q$ is $p \\vee \\lnot q$, which is the contrapositive $q \\Rightarrow p$. So II and III.",
  "options": [
   "I only",
   "I and IV only",
   "II only",
   "II and III only"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q2",
  "year": "2017 Set 1",
  "qno": 2,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the first-order logic sentence $F: \\forall x(\\exists y\\, R(x, y))$. Assuming non-empty logical domains, which of the sentences below are *implied* by F?\nI. $\\exists y(\\exists x\\, R(x,y))$  II. $\\exists y(\\forall x\\, R(x,y))$  III. $\\forall y(\\exists x\\, R(x,y))$  IV. $\\lnot\\exists x(\\forall y\\, \\lnot R(x,y))$",
  "exp": "F says every x has some partner y. Then some pair exists (I), and no x lacks a partner (IV is F rewritten). II and III would need a single y for all x, or every y to be hit, which F doesn't guarantee.",
  "options": [
   "IV only",
   "I and IV only",
   "II only",
   "II and III only"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q3",
  "year": "2017 Set 1",
  "qno": 3,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $c_1, \\dots, c_n$ be scalars, not all zero, such that $\\sum_{i=1}^n c_ia_i = 0$, where the $a_i$ are column vectors in $\\mathbb{R}^n$. Consider the system $Ax = b$, where $A = [a_1, \\dots, a_n]$ and $b = \\sum_{i=1}^n a_i$. The set of equations has",
  "exp": "$x = J_n$ is a solution, since $AJ_n = b$. The columns are dependent ($Ac = 0$ with $c \\ne 0$), so $J_n + tc$ is a solution for every $t$: infinitely many.",
  "options": [
   "a unique solution at $x = J_n$, where $J_n$ is the n-dimensional vector of all 1s",
   "no solution",
   "infinitely many solutions",
   "finitely many solutions"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q4",
  "year": "2017 Set 1",
  "qno": 4,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following functions from positive integers to real numbers: $10, \\sqrt n, n, \\log_2 n, \\frac{100}{n}$. The CORRECT arrangement in increasing order of asymptotic complexity is:",
  "exp": "$\\frac{100}{n} \\to 0$, 10 is constant, and $\\log n < \\sqrt n < n$.",
  "options": [
   "$\\log_2 n, \\frac{100}{n}, 10, \\sqrt n, n$",
   "$\\frac{100}{n}, 10, \\log_2 n, \\sqrt n, n$",
   "$10, \\frac{100}{n}, \\sqrt n, \\log_2 n, n$",
   "$\\frac{100}{n}, \\log_2 n, 10, \\sqrt n, n$"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q5",
  "year": "2017 Set 1",
  "qno": 5,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the algorithms to their design paradigms: (P) Kruskal, (Q) Quicksort, (R) Floyd-Warshall; (i) Divide and Conquer, (ii) Greedy, (iii) Dynamic Programming.",
  "exp": "Kruskal greedily picks the cheapest safe edge. Quicksort partitions and recurses. Floyd-Warshall builds a DP table.",
  "options": [
   "P↔ii, Q↔iii, R↔i",
   "P↔iii, Q↔i, R↔ii",
   "P↔ii, Q↔i, R↔iii",
   "P↔i, Q↔ii, R↔iii"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q6",
  "year": "2017 Set 1",
  "qno": 6,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Let T be a binary search tree with 15 nodes. The minimum and maximum possible heights of T are (a single node has height 0):",
  "exp": "The most balanced tree is a perfect tree of height 3 ($2^4 - 1 = 15$). The tallest is a chain of 15 nodes, which has height 14.",
  "options": [
   "4 and 15 respectively",
   "3 and 14 respectively",
   "4 and 14 respectively",
   "3 and 15 respectively"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q7",
  "year": "2017 Set 1",
  "qno": 7,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "The n-bit fixed-point representation of an unsigned real number X uses f bits for the fraction part. Let i = n − f. The range of decimal values for X in this representation is",
  "exp": "All zeros gives 0. All ones gives $2^i - 1$ for the integer part plus $1 - 2^{-f}$ for the fraction: $2^i - 2^{-f}$.",
  "options": [
   "$2^{-f}$ to $2^i$",
   "$2^{-f}$ to $(2^i - 2^{-f})$",
   "0 to $2^i$",
   "0 to $(2^i - 2^{-f})$"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q8",
  "year": "2017 Set 1",
  "qno": 8,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the C code fragment below.\n```c\ntypedef struct node {\n    int data;\n    node* next;\n} node;\n\nvoid join(node* m, node* n){\n    node* p = n;\n    while(p->next != NULL) {\n        p = p->next;\n    }\n    p->next = m;\n}\n```\nAssuming that m and n point to valid NULL-terminated linked lists, invocation of join will",
  "exp": "If n is an empty list (NULL), `p->next` dereferences NULL. Otherwise the loop finds n's last node and attaches m there.",
  "options": [
   "append list m to the end of list n for all inputs.",
   "either cause a null pointer dereference or append list m to the end of list n.",
   "cause a null pointer dereference for all inputs.",
   "append list n to the end of list m for all inputs."
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q9",
  "year": "2017 Set 1",
  "qno": 9,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Two 8-bit numbers $A_7\\cdots A_0$ and $B_7\\cdots B_0$ in 2's complement ($A_0$, $B_0$ least significant) are added using a ripple-carry adder, giving sum bits $S_7\\cdots S_0$ and carry bits $C_7\\cdots C_0$. An overflow is said to have occurred if",
  "exp": "Overflow happens when two numbers of the same sign give a result of the opposite sign. The sign bits are $A_7$, $B_7$ and $S_7$.",
  "options": [
   "the carry bit $C_7$ is 1",
   "all the carry bits ($C_7, \\dots, C_0$) are 1",
   "$(A_7 \\cdot B_7 \\cdot \\overline{S_7} + \\overline{A_7} \\cdot \\overline{B_7} \\cdot S_7)$ is 1",
   "$(A_0 \\cdot B_0 \\cdot \\overline{S_0} + \\overline{A_0} \\cdot \\overline{B_0} \\cdot S_0)$ is 1"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q10",
  "year": "2017 Set 1",
  "qno": 10,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the grammar over $\\{a, b, c\\}$ with start symbol S:\n$S \\to abScT \\mid abcT$\n$T \\to bT \\mid b$\nWhich one represents the language generated by the grammar?",
  "exp": "Each use of S adds one $ab$ at the front and one $cT$ at the back, and every T independently becomes $b^{m_i}$ with $m_i \\ge 1$. So the counts after each c can differ.",
  "options": [
   "$\\{(ab)^n(cb)^n \\mid n \\ge 1\\}$",
   "$\\{(ab)^ncb^{m_1}cb^{m_2}\\cdots cb^{m_n} \\mid n, m_1, \\dots, m_n \\ge 1\\}$",
   "$\\{(ab)^n(cb^m)^n \\mid m, n \\ge 1\\}$",
   "$\\{(ab)^n(cb^n)^m \\mid m, n \\ge 1\\}$"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q11",
  "year": "2017 Set 1",
  "qno": 11,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the C struct defined below:\n```c\nstruct data {\n    int marks [100];\n    char grade;\n    int cnumber;\n};\nstruct data student;\n```\nThe base address of student is in register R1. The field student.grade can be accessed efficiently using",
  "exp": "grade sits at a fixed offset (400 bytes) from the struct's base address. Base register plus constant offset is indexed addressing.",
  "options": [
   "Post-increment addressing mode, (R1)+",
   "Pre-decrement addressing mode, −(R1)",
   "Register direct addressing mode, R1",
   "Index addressing mode, X(R1), where X is an offset represented in 2's complement 16-bit representation."
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q12",
  "year": "2017 Set 1",
  "qno": 12,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the intermediate program in three address code:\n```\np = a - b\nq = p * c\np = u * v\nq = p + q\n```\nWhich one of the following corresponds to a static single assignment form of the above code?",
  "exp": "In SSA every assignment gets a new name and every use refers to the latest definition. Only B does both (the subscripts don't need to start at 1). A reassigns p1 and q1; C and D use undefined or stale names.",
  "options": [
   "p1 = a − b; q1 = p1 * c; p1 = u * v; q1 = p1 + q1",
   "p3 = a − b; q4 = p3 * c; p4 = u * v; q5 = p4 + q4",
   "p1 = a − b; q1 = p2 * c; p3 = u * v; q2 = p4 + q3",
   "p1 = a − b; q1 = p * c; p2 = u * v; q2 = p + q"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q13",
  "year": "2017 Set 1",
  "qno": 13,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C code:\n```c\n#include <stdio.h>\nint *assignval(int *x, int val) {\n    *x = val;\n    return x;\n}\nvoid main () {\n    int *x = malloc(sizeof(int));\n    if(NULL == x) return;\n    x = assignval(x,0);\n    if(x) {\n        x = (int *)malloc(sizeof(int));\n        if(NULL == x) return;\n        x = assignval(x,10);\n    }\n    printf(\"%d\\n\", *x);\n    free(x);\n}\n```\nThe code suffers from which one of the following problems:",
  "exp": "The first malloc'd block is lost when x is overwritten by the second malloc and is never freed. That is a memory leak. In C, `void*` converts automatically and `NULL == x` is valid.",
  "options": [
   "compiler error as the return of malloc is not typecast appropriately",
   "compiler error because the comparison should be made as x == NULL and not as shown",
   "compiles successfully but execution may result in dangling pointer",
   "compiles successfully but execution may result in memory leak"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q14",
  "year": "2017 Set 1",
  "qno": 14,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "After completing data transfer, a TCP client calls close and a FIN segment is sent to the TCP server. Server-side TCP responds with an ACK, which the client receives. As per the TCP state diagram (RFC 793), in which state does the client-side TCP connection wait for the FIN from the server?",
  "exp": "The client sends FIN and enters FIN-WAIT-1. When the ACK arrives it moves to FIN-WAIT-2 and waits there for the server's FIN.",
  "options": [
   "LAST-ACK",
   "TIME-WAIT",
   "FIN-WAIT-1",
   "FIN-WAIT-2"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q15",
  "year": "2017 Set 1",
  "qno": 15,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "A sender S sends a message m to receiver R, digitally signed by S with its private key. Which of these security violations are possible?\n(I) S can launch a birthday attack to replace m with a fraudulent message.\n(II) A third party attacker can launch a birthday attack to replace m with a fraudulent message.\n(III) R can launch a birthday attack to replace m with a fraudulent message.",
  "exp": "A birthday attack needs to find two messages with the same hash before signing. Only the signer S can then get one signed and later swap in the other. Others can't produce a new valid signature.",
  "options": [
   "(I) and (II) only",
   "(I) only",
   "(II) only",
   "(II) and (III) only"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q16",
  "year": "2017 Set 1",
  "qno": 16,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "The FDs $V \\to W$, $VW \\to X$, $Y \\to VX$, $Y \\to Z$ hold on R(V, W, X, Y, Z). Which is an irreducible equivalent (minimal cover)?",
  "exp": "Since $V \\to W$, W is extraneous in $VW \\to X$, giving $V \\to X$. Split $Y \\to VX$; $Y \\to X$ then follows from $Y \\to V \\to X$, so drop it.",
  "options": [
   "$V \\to W$, $V \\to X$, $Y \\to V$, $Y \\to Z$",
   "$V \\to W$, $W \\to X$, $Y \\to V$, $Y \\to Z$",
   "$V \\to W$, $V \\to X$, $Y \\to V$, $Y \\to X$, $Y \\to Z$",
   "$V \\to W$, $W \\to X$, $Y \\to V$, $Y \\to X$, $Y \\to Z$"
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q17",
  "year": "2017 Set 1",
  "qno": 17,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the grammar:\n$P \\to xQRS$\n$Q \\to yz \\mid z$\n$R \\to w \\mid \\varepsilon$\n$S \\to y$\nWhat is FOLLOW(Q)?",
  "exp": "R follows Q, so FIRST(R) = {w} is in FOLLOW(Q). R can be empty, so FIRST(S) = {y} is too.",
  "options": [
   "$\\{R\\}$",
   "$\\{w\\}$",
   "$\\{w, y\\}$",
   "{w, ＄}"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q18",
  "year": "2017 Set 1",
  "qno": 18,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "Threads of a process share",
  "exp": "Threads share the whole address space (code, globals, heap). Only stacks and registers are per-thread.",
  "options": [
   "global variables but not heap.",
   "heap but not global variables.",
   "neither global variables nor heap.",
   "both heap and global variables."
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q19",
  "year": "2017 Set 1",
  "qno": 19,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let X be a Gaussian random variable with mean 0 and variance $\\sigma^2$. Let $Y = \\max(X, 0)$. The median of Y is ______.",
  "exp": "$P(Y = 0) = P(X \\le 0) = 0.5$, so $P(Y \\le 0) \\ge 0.5$ and $P(Y \\ge 0) = 1$. The median is **0**.",
  "answer": [
   0,
   0
  ]
 },
 {
  "id": "2017set1-q20",
  "year": "2017 Set 1",
  "qno": 20,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let T be a tree with 10 vertices. The sum of the degrees of all the vertices in T is ______.",
  "exp": "A tree with 10 vertices has 9 edges, and each edge adds 2 to the degree sum: **18**.",
  "answer": [
   18,
   18
  ]
 },
 {
  "id": "2017set1-q21",
  "year": "2017 Set 1",
  "qno": 21,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the Karnaugh map below (rows dc, columns ba; X = don't care, blank = 0):\n\n| dc \\\\ ba | 00 | 01 | 11 | 10 |\n|---|---|---|---|---|\n| 00 | | X | X | |\n| 01 | 1 | | | X |\n| 11 | 1 | | | 1 |\n| 10 | | X | X | |\n\nAll inputs and their complements are available. The logic is implemented using 2-input NOR gates only. The minimum number of gates required is ______.",
  "exp": "The 1s (with one don't care) form the group $c = 1, a = 0$, so $F = c\\,\\bar a = \\overline{\\bar c + a} = \\text{NOR}(\\bar c, a)$. That is **1** gate.",
  "answer": [
   1,
   1
  ]
 },
 {
  "id": "2017set1-q22",
  "year": "2017 Set 1",
  "qno": 22,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the language L given by the regular expression $(a + b)^*b(a + b)$ over {a, b}. The smallest number of states needed in a DFA accepting L is ______.",
  "exp": "L means the second-to-last symbol is b. The DFA must remember the last 2 symbols: $2^2 = 4$ states.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2017set1-q23",
  "year": "2017 Set 1",
  "qno": 23,
  "subject": "Databases",
  "type": "NAT",
  "marks": 1,
  "q": "The relation EMP(EmpId, EmpName, DeptName) has 13 employees: 4 in department AA, 3 in AB, 3 in AC, 2 in AD and 1 in AE.\n```sql\nSELECT AVG(EC.Num)\nFROM EC\nWHERE (DeptName, Num) IN\n      (SELECT DeptName, COUNT(EmpId) AS EC(DeptName, Num)\n       FROM EMP\n       GROUP BY DeptName)\n```\nThe output of executing the SQL query is ______.",
  "exp": "EC holds the per-department counts 4, 3, 3, 2, 1. Their average is 13 / 5 = **2.6**.",
  "answer": [
   2.6,
   2.6
  ]
 },
 {
  "id": "2017set1-q24",
  "year": "2017 Set 1",
  "qno": 24,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the processes:\n\n| Process | Arrival (ms) | Burst (ms) |\n|---|---|---|\n| P1 | 0 | 7 |\n| P2 | 3 | 3 |\n| P3 | 5 | 5 |\n| P4 | 6 | 2 |\n\nWith pre-emptive shortest remaining time first, the average waiting time across all processes is ______ ms.",
  "exp": "Timeline: P1 0–3, P2 3–6, P4 6–8, P1 8–12, P3 12–17. Waiting times: P1 5, P2 0, P3 7, P4 0. Average 12 / 4 = **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2017set1-q25",
  "year": "2017 Set 1",
  "qno": 25,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "In a two-level cache hierarchy with L1 and L2, an application makes 1.4 memory accesses per instruction on average. The L1 miss rate is 0.1, and L2 has on average 7 misses per 1000 instructions. The miss rate of L2, correct to two decimal places, is ______.",
  "exp": "Accesses reaching L2 per instruction: 1.4 × 0.1 = 0.14. L2 misses per instruction: 0.007. Miss rate = 0.007 / 0.14 = **0.05**.",
  "answer": [
   0.05,
   0.05
  ]
 },
 {
  "id": "2017set1-q26",
  "year": "2017 Set 1",
  "qno": 26,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Let G be any connected undirected edge-weighted graph with positive and distinct weights. (I) The Minimum Spanning Tree of G is always unique. (II) The shortest path between any two vertices of G is always unique. Which are necessarily true?",
  "exp": "Distinct weights make the MST unique. Two different paths can still have the same total weight, e.g. 1 + 4 = 2 + 3, so shortest paths need not be unique.",
  "options": [
   "(I) only",
   "(II) only",
   "both (I) and (II)",
   "neither (I) nor (II)"
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q27",
  "year": "2017 Set 1",
  "qno": 27,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "A multithreaded program P runs with x threads and uses y locks. All locks are non-reentrant: a thread holding lock l cannot re-acquire l without releasing it. A thread that can't get a lock blocks until it is available. The minimum values of x and y together for which P can deadlock are:",
  "exp": "One thread trying to acquire a lock it already holds blocks forever, waiting on itself.",
  "options": [
   "x = 1, y = 2",
   "x = 2, y = 1",
   "x = 2, y = 2",
   "x = 1, y = 1"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q28",
  "year": "2017 Set 1",
  "qno": 28,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "The value of $\\displaystyle\\lim_{x \\to 1} \\frac{x^7 - 2x^5 + 1}{x^3 - 3x^2 + 2}$",
  "exp": "At $x = 1$ it is $\\frac00$. By L'Hôpital: $\\frac{7x^6 - 10x^4}{3x^2 - 6x}$ at 1 gives $\\frac{-3}{-3} = 1$.",
  "options": [
   "is 0",
   "is −1",
   "is 1",
   "does not exist"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q29",
  "year": "2017 Set 1",
  "qno": 29,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let p, q and r be propositions and the expression $(p \\to q) \\to r$ be a contradiction. Then the expression $(r \\to p) \\to q$ is",
  "exp": "For $(p \\to q) \\to r$ to always be false, r must be false (and $p \\to q$ true). Then $r \\to p$ is true, so the expression reduces to just q. It is true whenever q is true.",
  "options": [
   "a tautology.",
   "a contradiction.",
   "always TRUE when p is FALSE.",
   "always TRUE when q is TRUE."
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q30",
  "year": "2017 Set 1",
  "qno": 30,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let u and v be two vectors in $\\mathbb{R}^2$ with $\\|u\\| = 2\\|v\\|$. What is the value of α such that $w = u + \\alpha v$ bisects the angle between u and v?",
  "exp": "The bisector points along $\\frac{u}{\\|u\\|} + \\frac{v}{\\|v\\|} = \\frac{1}{\\|u\\|}(u + 2v)$, so $\\alpha = 2$.",
  "options": [
   "2",
   "1/2",
   "1",
   "−1/2"
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q31",
  "year": "2017 Set 1",
  "qno": 31,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Let A be an $n \\times n$ real symmetric matrix of rank 2 with $\\sum_{i=1}^n\\sum_{j=1}^n A_{ij}^2 = 50$.\n(I) One eigenvalue must be in [−5, 5]\n(II) The eigenvalue with the largest magnitude must be strictly greater than 5\nWhich are necessarily CORRECT?",
  "exp": "For a symmetric matrix, $\\sum A_{ij}^2 = \\sum \\lambda_i^2$. Rank 2 means two non-zero eigenvalues with $\\lambda_1^2 + \\lambda_2^2 = 50$, and the rest are 0, which lies in [−5, 5]. With $\\lambda_1 = \\lambda_2 = 5$, the largest magnitude is exactly 5, so (II) fails.",
  "options": [
   "Both (I) and (II)",
   "(I) only",
   "(II) only",
   "Neither (I) nor (II)"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q32",
  "year": "2017 Set 1",
  "qno": 32,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "A network uses polynomials over GF(2) for error checking with 8 information bits and uses $x^3 + x + 1$ as the generator polynomial to generate the check bits. The message 01011011 is transmitted as",
  "exp": "The generator is 1011. Append 3 zeros (01011011000) and divide mod 2. The remainder is 101, which gets appended: 01011011**101**.",
  "options": [
   "01011011010",
   "01011011011",
   "01011011101",
   "01011011100"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q33",
  "year": "2017 Set 1",
  "qno": 33,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "A T flip-flop (output $Q_1$) and a D flip-flop (output $Q_0$) share a clock. The D flip-flop's output feeds the T input, and the T flip-flop's output feeds the D input. Initially $Q_0 = Q_1 = 1$. The outputs $Q_1Q_0$ after the 3rd cycle and after the 4th cycle are, respectively,",
  "exp": "Next state: $Q_1 \\leftarrow Q_1 \\oplus Q_0$ and $Q_0 \\leftarrow Q_1$. Starting from 11: 01, 10, **11** (3rd), **01** (4th).",
  "options": [
   "11 and 00",
   "11 and 01",
   "00 and 11",
   "01 and 01"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q34",
  "year": "2017 Set 1",
  "qno": 34,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "If G is a grammar with productions $S \\to SaS \\mid aSb \\mid bSa \\mid SS \\mid \\epsilon$, which one of the following strings is not generated by G?",
  "exp": "Every production adds at least as many a's as b's, so generated strings never have more b's than a's. babba has 3 b's and 2 a's.",
  "options": [
   "abab",
   "aaab",
   "abbaa",
   "babba"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q35",
  "year": "2017 Set 1",
  "qno": 35,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following two functions.\n```c\nvoid fun1(int n) {           void fun2(int n) {\n    if(n == 0) return;           if(n == 0) return;\n    printf(\"%d\", n);             printf(\"%d\", n);\n    fun2(n - 2);                 fun1(++n);\n    printf(\"%d\", n);             printf(\"%d\", n);\n}                            }\n```\nThe output printed when fun1(5) is called is",
  "exp": "fun2 increments n before calling fun1, then prints the incremented value. Tracing the calls prints 5 3 4 2 3 1 2 on the way down; fun2(0) returns at once. On the way back each call prints its own n: 2 2 3 3 4 4 5. Output: 53423122233445.",
  "options": [
   "53423122233445",
   "53423120112233",
   "53423122132435",
   "53423120213243"
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q36",
  "year": "2017 Set 1",
  "qno": 36,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the C functions foo and bar:\n```c\nint foo(int val) {\n    int x = 0;\n    while(val > 0) {\n        x = x + foo(val--);\n    }\n    return val;\n}\nint bar(int val) {\n    int x = 0;\n    while(val > 0) {\n        x = x + bar(val-1);\n    }\n    return val;\n}\n```\nInvocations of foo(3) and bar(3) will result in:",
  "exp": "`foo(val--)` passes the old value (3), so foo(3) calls foo(3) forever until the stack overflows (abnormal termination). bar(1) calls bar(0), which returns, but bar(1)'s own val never changes, so its while loop runs forever.",
  "options": [
   "Return of 6 and 6 respectively.",
   "Infinite loop and abnormal termination respectively.",
   "Abnormal termination and infinite loop respectively.",
   "Both terminating abnormally."
  ],
  "answer": 2
 },
 {
  "id": "2017set1-q37",
  "year": "2017 Set 1",
  "qno": 37,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the grammars over {a, b, c} (S and T are non-terminals):\n$G_1: S \\to aSb \\mid T,\\ T \\to cT \\mid \\epsilon$\n$G_2: S \\to bSa \\mid T,\\ T \\to cT \\mid \\epsilon$\nThe language $L(G_1) \\cap L(G_2)$ is",
  "exp": "$L(G_1) = \\{a^nc^mb^n\\}$ and $L(G_2) = \\{b^nc^ma^n\\}$. A string in both must have $n = 0$, so the intersection is $c^*$: infinite but regular.",
  "options": [
   "Finite.",
   "Not finite but regular.",
   "Context-Free but not regular.",
   "Recursive but not context-free."
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q38",
  "year": "2017 Set 1",
  "qno": 38,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Over {a, b, c}, let $L_1 = \\{a^nb^nc^m \\mid m, n \\ge 0\\}$ and $L_2 = \\{a^mb^nc^n \\mid m, n \\ge 0\\}$. Which are context-free? I. $L_1 \\cup L_2$  II. $L_1 \\cap L_2$",
  "exp": "CFLs are closed under union. $L_1 \\cap L_2 = \\{a^nb^nc^n\\}$ is not context-free.",
  "options": [
   "I only",
   "II only",
   "I and II",
   "Neither I nor II"
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q39",
  "year": "2017 Set 1",
  "qno": 39,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Let A and B be finite alphabets and # a symbol outside both. Let f be a total function from $A^*$ to $B^*$. f is *computable* if some Turing machine, given input x, always halts with f(x) on its tape. Let $L_f = \\{x\\#f(x) \\mid x \\in A^*\\}$. Which statement is true?",
  "exp": "If f is computable, compute f(x) and compare: $L_f$ is decidable. Conversely, if $L_f$ is decidable, try every y in order until $x\\#y$ is accepted. f is total, so this always halts with f(x).",
  "options": [
   "f is computable if and only if $L_f$ is recursive.",
   "f is computable if and only if $L_f$ is recursively enumerable.",
   "If f is computable then $L_f$ is recursive, but not conversely.",
   "If f is computable then $L_f$ is recursively enumerable, but not conversely."
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q40",
  "year": "2017 Set 1",
  "qno": 40,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Belady's anomaly is that the page-fault rate may increase as the number of allocated frames increases. S1: Random page replacement suffers from Belady's anomaly. S2: LRU page replacement suffers from Belady's anomaly. Which is CORRECT?",
  "exp": "Random replacement can behave like FIFO, so it can show the anomaly. LRU is a stack algorithm, which means more frames never cause more faults.",
  "options": [
   "S1 is true, S2 is true",
   "S1 is true, S2 is false",
   "S1 is false, S2 is true",
   "S1 is false, S2 is false"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-q41",
  "year": "2017 Set 1",
  "qno": 41,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Relations EMP(EmpId, EmpName, DeptId) and DEPT(DeptName, DeptId); DeptId may be NULL in EMP. Which of these tuple relational calculus queries are safe?\n(I) $\\{t \\mid \\exists u \\in EMP(t[EmpName] = u[EmpName] \\wedge \\forall v \\in DEPT(t[DeptId] \\ne v[DeptId]))\\}$\n(II) $\\{t \\mid \\exists u \\in EMP(t[EmpName] = u[EmpName] \\wedge \\exists v \\in DEPT(t[DeptId] \\ne v[DeptId]))\\}$\n(III) $\\{t \\mid \\exists u \\in EMP(t[EmpName] = u[EmpName] \\wedge \\exists v \\in DEPT(t[DeptId] = v[DeptId]))\\}$",
  "exp": "In all three, t's attributes are tied to tuples that exist in EMP (and DEPT), and each quantifier ranges over a finite relation. So every query returns a finite answer: all are safe.",
  "options": [
   "(I) and (II) only",
   "(I) and (III) only",
   "(II) and (III) only",
   "(I), (II) and (III)"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-q42",
  "year": "2017 Set 1",
  "qno": 42,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "A database assigns unique timestamps to transactions using Lamport's logical clock. T1 holds a lock on resource R, and T2 requests a conflicting lock on R. To prevent deadlocks:\nif $TS(T_2) < TS(T_1)$ then $T_1$ is killed, else $T_2$ waits.\nA killed transaction is restarted with the same timestamp, and any transaction that isn't killed terminates eventually. Which one is TRUE?",
  "exp": "This is wound-wait: only younger transactions ever wait for older ones, so no wait cycle can form. A killed transaction keeps its old timestamp, so it eventually becomes the oldest and can't be killed again. No starvation.",
  "options": [
   "The database system is both deadlock-free and starvation-free.",
   "The database system is deadlock-free, but not starvation-free.",
   "The database system is starvation-free, but not deadlock-free.",
   "The database system is neither deadlock-free nor starvation-free."
  ],
  "answer": 0
 },
 {
  "id": "2017set1-q43",
  "year": "2017 Set 1",
  "qno": 43,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the grammar:\n```\nstmt   -> if expr then expr else expr; stmt | ε\nexpr   -> term relop term | term\nterm   -> id | number\nid     -> a | b | c\nnumber -> [0-9]\n```\nwhere relop is a relational operator and ε is the empty statement. A program P following this grammar contains ten `if` terminals. The number of control flow paths in P is ______. (For example, `if e1 then e2 else e3` has 2 paths: e1 → e2 and e1 → e3.)",
  "exp": "The if statements come one after another, and each one independently takes one of 2 branches: $2^{10} = 1024$ paths.",
  "answer": [
   1024,
   1024
  ]
 },
 {
  "id": "2017set1-q44",
  "year": "2017 Set 1",
  "qno": 44,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "In an RSA cryptosystem, A uses primes p = 13 and q = 17 to generate her keys. If the public key of A is 35, then the private key of A is ______.",
  "exp": "$\\varphi = 12 \\times 16 = 192$. We need $35d \\equiv 1 \\pmod{192}$: $35 \\times 11 = 385 = 2 \\times 192 + 1$, so $d = 11$.",
  "answer": [
   11,
   11
  ]
 },
 {
  "id": "2017set1-q45",
  "year": "2017 Set 1",
  "qno": 45,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "Stop-and-Wait ARQ parameters: channel bit rate 1 Mbps; propagation delay 0.75 ms; time to process a frame 0.25 ms; information frame 1980 bytes; acknowledgement frame 20 bytes; overhead bytes in the information frame 20. Assuming no transmission errors, the transmission efficiency (in percent, to two decimal places) is ______.",
  "exp": "Each frame is 2000 bytes, of which 1980 are useful data.\n- Frame transmission: 16 ms, of which useful data accounts for 15.84 ms.\n- ACK: 0.16 ms. Propagation both ways: 1.5 ms. Processing: about 0.25–0.5 ms.\n\nEfficiency $\\approx \\frac{15.84}{18.16} \\approx 87.2\\%$. The official key accepts 86.5–89.5, which covers the different ways of counting processing time.",
  "answer": [
   86.5,
   89.5
  ]
 },
 {
  "id": "2017set1-q46",
  "year": "2017 Set 1",
  "qno": 46,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "The relation CR(StudentName, CourseName) contains:\nSA: CA, CB, CC\nSB: CB, CC\nSC: CA, CB, CC\nSD: CA, CB, CC, CD\nSE: CD, CA, CB\nSF: CA, CB, CC\n\nThe query is $T1 \\leftarrow \\pi_{CourseName}(\\sigma_{StudentName = 'SA'}(CR))$, then $T2 \\leftarrow CR \\div T1$. The number of rows in T2 is ______.",
  "exp": "T1 = {CA, CB, CC}. Division keeps students who take all three: SA, SC, SD and SF, so **4**.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2017set1-q47",
  "year": "2017 Set 1",
  "qno": 47,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The number of integers between 1 and 500 (both inclusive) that are divisible by 3 or 5 or 7 is ______.",
  "exp": "By inclusion–exclusion: 166 + 100 + 71 − 33 − 23 − 14 + 4 = **271**.",
  "answer": [
   271,
   271
  ]
 },
 {
  "id": "2017set1-q48",
  "year": "2017 Set 1",
  "qno": 48,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Let A be an array of 31 numbers consisting of a sequence of 0's followed by a sequence of 1's. The problem is to find the smallest index i such that A[i] is 1, by probing the minimum number of locations in A. The worst case number of probes performed by an optimal algorithm is ______.",
  "exp": "Binary search over the 32 possible boundary positions (0–31 zeros) needs $\\log_2 32 = 5$ probes.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2017set1-q49",
  "year": "2017 Set 1",
  "qno": 49,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A RISC machine has 4-byte instructions. Branches use PC-relative addressing, with the offset in bytes measured from the address of the next instruction. Consider:\n```\ni   : add R2, R3, R4\ni+1 : sub R5, R6, R7\ni+2 : cmp R1, R9, R10\ni+3 : beq R1, Offset\n```\nIf the target of the branch instruction is i, then the decimal value of the Offset is ______.",
  "exp": "The instruction after beq is at i + 4 (in instruction units). Jumping back to i is −4 instructions × 4 bytes = **−16**.",
  "answer": [
   -16,
   -16
  ]
 },
 {
  "id": "2017set1-q50",
  "year": "2017 Set 1",
  "qno": 50,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "Instruction execution has 5 stages: IF, ID, OF, EX and WB, taking 5, 4, 20, 10 and 3 ns. A pipelined implementation needs buffering between stages with a 2 ns delay. Two pipelines are considered: (i) a naive pipeline (NP) with 5 stages, and (ii) an efficient pipeline (EP) where OF is split into OF1 and OF2 taking 12 ns and 8 ns. The speedup (to two decimal places) of EP over NP for 20 independent instructions with no hazards is ______.",
  "exp": "- NP: cycle = 20 + 2 = 22 ns, time = (5 + 19) × 22 = 528 ns.\n- EP: cycle = 12 + 2 = 14 ns, time = (6 + 19) × 14 = 350 ns.\n\nSpeedup ≈ 528 / 350 ≈ **1.51**.",
  "answer": [
   1.49,
   1.52
  ]
 },
 {
  "id": "2017set1-q51",
  "year": "2017 Set 1",
  "qno": 51,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A 2-way set associative cache has 256 blocks and uses LRU replacement, starting empty. Conflict misses are misses caused by several blocks competing for the same set; compulsory misses are first-time accesses. The sequence of memory block accesses (0, 128, 256, 128, 0, 128, 256, 128, 1, 129, 257, 129, 1, 129, 257, 129) is repeated 10 times. The number of conflict misses is ______.",
  "exp": "There are 128 sets, so blocks 0/128/256 share set 0 and 1/129/257 share set 1. Simulating LRU:\n- In each set, the pattern X, 128-type, Y, 128-type keeps evicting the block needed next. That gives 4 conflict misses per set in the first round, and 4 per set in every later round.\n- Total 6 compulsory misses, and 8 × 10 − 4 = **76** conflict misses.",
  "answer": [
   76,
   76
  ]
 },
 {
  "id": "2017set1-q52",
  "year": "2017 Set 1",
  "qno": 52,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the expression $(a - 1) * (((b + c)/3) + d)$. Let X be the minimum number of registers required by an optimal code generation algorithm (without register spill) for a load/store architecture, where only load and store instructions can have memory operands and arithmetic instructions can have only register or immediate operands. The value of X is ______.",
  "exp": "Evaluate the larger subtree first: load b, load c, add, divide by 3 (immediate), load d, add, which needs 2 registers. Keep that result, load a into the other register, subtract 1, multiply. **2** registers.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2017set1-q53",
  "year": "2017 Set 1",
  "qno": 53,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C program. Recall that strlen returns size_t, an unsigned int.\n```c\n#include <stdio.h>\n#include <string.h>\nvoid printlength(char *s, char *t) {\n    unsigned int c = 0;\n    int len = ((strlen(s) - strlen(t)) > c) ? strlen(s) : strlen(t);\n    printf(\"%d\\n\", len);\n}\nvoid main() {\n    char *x = \"abc\";\n    char *y = \"defgh\";\n    printlength(x, y);\n}\n```\nThe output of the program is ______.",
  "exp": "3 − 5 in unsigned arithmetic wraps to a huge positive number, which is > 0. So len = strlen(s) = **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2017set1-q54",
  "year": "2017 Set 1",
  "qno": 54,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A cache with capacity N words and block size B words is to be designed. As a direct mapped cache, its TAG field is 10 bits. If it is instead designed as a 16-way set-associative cache, the length of the TAG field is ______ bits.",
  "exp": "Going from direct-mapped to 16-way divides the number of sets by 16, so the index loses $\\log_2 16 = 4$ bits and the tag gains them: 10 + 4 = **14**.",
  "answer": [
   14,
   14
  ]
 },
 {
  "id": "2017set1-q55",
  "year": "2017 Set 1",
  "qno": 55,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "The output of executing the following C program is ______.\n```c\n#include <stdio.h>\nint total(int v) {\n    static int count = 0;\n    while(v) {\n        count += v&1;\n        v >>= 1;\n    }\n    return count;\n}\nvoid main() {\n    static int x = 0;\n    int i = 5;\n    for(; i > 0; i--) {\n        x = x + total(i);\n    }\n    printf(\"%d\\n\", x);\n}\n```",
  "exp": "`total` adds the number of 1-bits in v to a running static count.\n- i = 5 (101): count 2, x = 2\n- i = 4: count 3, x = 5\n- i = 3: count 5, x = 10\n- i = 2: count 6, x = 16\n- i = 1: count 7, x = **23**",
  "answer": [
   23,
   23
  ]
 },
 {
  "id": "2017set1-qGA1",
  "year": "2017 Set 1",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "After Rajendra Chola returned from his voyage to Indonesia, he ______ to visit the temple in Thanjavur.",
  "exp": "The returning came first and the wishing after it, so the simple past *wished* fits.",
  "options": [
   "was wishing",
   "is wishing",
   "wished",
   "had wished"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-qGA2",
  "year": "2017 Set 1",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Research in the workplace reveals that people work for many reasons _____________.",
  "exp": "*Besides* means *in addition to*, and it comes before its object: *besides money*.",
  "options": [
   "money beside",
   "beside money",
   "money besides",
   "besides money"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-qGA3",
  "year": "2017 Set 1",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Rahul, Murali, Srinivas and Arul are seated around a square table. Rahul is sitting to the left of Murali. Srinivas is sitting to the right of Arul. Which of the following pairs are seated opposite each other?",
  "exp": "Rahul and Murali are neighbours, and so are Srinivas and Arul. Working out the left/right positions around the square puts Srinivas opposite Murali.",
  "options": [
   "Rahul and Murali",
   "Srinivas and Arul",
   "Srinivas and Murali",
   "Srinivas and Rahul"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-qGA4",
  "year": "2017 Set 1",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Find the smallest number y such that y × 162 is a perfect cube.",
  "exp": "$162 = 2 \\times 3^4$. Each exponent must become a multiple of 3, so multiply by $2^2 \\times 3^2 = 36$.",
  "options": [
   "24",
   "27",
   "32",
   "36"
  ],
  "answer": 3
 },
 {
  "id": "2017set1-qGA5",
  "year": "2017 Set 1",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The probability that a k-digit number does NOT contain the digits 0, 5, or 9 is",
  "exp": "Each digit has 7 of 10 allowed values, so $0.7^k$.",
  "options": [
   "$0.3^k$",
   "$0.6^k$",
   "$0.7^k$",
   "$0.9^k$"
  ],
  "answer": 2
 },
 {
  "id": "2017set1-qGA6",
  "year": "2017 Set 1",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "\"The hold of the nationalist imagination on our colonial past is such that anything inadequately or improperly nationalist is just not history.\" Which statement best reflects the author's opinion?",
  "exp": "Only history that fits the nationalist view is accepted, so history is seen through a nationalist filter.",
  "options": [
   "Nationalists are highly imaginative.",
   "History is viewed through the filter of nationalism.",
   "Our colonial past never happened.",
   "Nationalism has to be both adequately and properly imagined."
  ],
  "answer": 1
 },
 {
  "id": "2017set1-qGA7",
  "year": "2017 Set 1",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Six people are seated around a circular table. There are at least two men and two women. There are at least three right-handed persons. Every woman has a left-handed person to her immediate right. None of the women are right-handed. The number of women at the table is",
  "exp": "Women are left-handed and each needs a left-handed person to her right, so left-handers come in runs that include women. With at least 3 right-handers (all men) among 6 people, the arrangement only works with exactly **2** women.",
  "options": [
   "2",
   "3",
   "4",
   "Cannot be determined"
  ],
  "answer": 0
 },
 {
  "id": "2017set1-qGA8",
  "year": "2017 Set 1",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "The expression $\\frac{(x + y) - |x - y|}{2}$ is equal to",
  "exp": "If $x \\ge y$: $\\frac{x + y - x + y}{2} = y$. If $x < y$ it gives x. So it is the minimum.",
  "options": [
   "the maximum of x and y",
   "the minimum of x and y",
   "1",
   "none of the above"
  ],
  "answer": 1
 },
 {
  "id": "2017set1-qGA9",
  "year": "2017 Set 1",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Arun, Gulab, Neel and Shweta must each choose one shirt from four shirts coloured red, pink, blue and white. Arun dislikes red and Shweta dislikes white; Gulab and Neel like all colours. In how many different ways can they choose so that no one has a colour he or she dislikes?",
  "exp": "Total 4! = 24. Arun gets red in 6 ways, Shweta gets white in 6 ways, both happen in 2 ways. 24 − 6 − 6 + 2 = **14**.",
  "options": [
   "21",
   "18",
   "16",
   "14"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q1",
  "year": "2017 Set 2",
  "qno": 1,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "The representation of a 16-bit unsigned integer X in hexadecimal is BCA9. The representation of X in octal is",
  "exp": "BCA9 = 1011 1100 1010 1001. Regroup in 3s from the right: 1 011 110 010 101 001, which is **136251**.",
  "options": [
   "571244",
   "736251",
   "571247",
   "136251"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q2",
  "year": "2017 Set 2",
  "qno": 2,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the following:\n(P) `static char var;`  (Q) `m = malloc(10); m = NULL;`  (R) `char *ptr[10];`  (S) `register int var1;`\n(i) Sequence of memory locations to store addresses  (ii) A variable located in data section of memory  (iii) Request to allocate a CPU register to store data  (iv) A lost memory which cannot be freed",
  "exp": "Static variables live in the data section. Overwriting the malloc pointer leaks the block. An array of pointers stores addresses. `register` asks for a CPU register.",
  "options": [
   "P→ii, Q→iv, R→i, S→iii",
   "P→ii, Q→i, R→iv, S→iii",
   "P→ii, Q→iv, R→iii, S→i",
   "P→iii, Q→iv, R→i, S→ii"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q3",
  "year": "2017 Set 2",
  "qno": 3,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the algorithms with their time complexities: (P) Towers of Hanoi with n disks, (Q) Binary search on n sorted numbers, (R) Heap sort on n numbers in the worst case, (S) Addition of two n × n matrices; (i) Θ(n²) (ii) Θ(n log n) (iii) Θ(2ⁿ) (iv) Θ(log n).",
  "exp": "Hanoi takes 2ⁿ − 1 moves, binary search log n, heap sort n log n, and adding matrices touches n² entries.",
  "options": [
   "P→iii, Q→iv, R→i, S→ii",
   "P→iv, Q→iii, R→i, S→ii",
   "P→iii, Q→iv, R→ii, S→i",
   "P→iv, Q→iii, R→ii, S→i"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q4",
  "year": "2017 Set 2",
  "qno": 4,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $L_1, L_2$ be any two context-free languages and R any regular language. Which are CORRECT? I. $L_1 \\cup L_2$ is CF. II. $\\overline{L_1}$ is CF. III. $L_1 - R$ is CF. IV. $L_1 \\cap L_2$ is CF.",
  "exp": "CFLs are closed under union, and $L_1 - R = L_1 \\cap \\overline{R}$ is CFL ∩ regular, which is CF. They are not closed under complement or intersection.",
  "options": [
   "I, II and IV only",
   "I and III only",
   "II and IV only",
   "I only"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q5",
  "year": "2017 Set 2",
  "qno": 5,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the input (left) to the compiler phase that processes it (right): (P) Syntax tree, (Q) Character stream, (R) Intermediate representation, (S) Token stream; (i) Code generator, (ii) Syntax analyzer, (iii) Semantic analyzer, (iv) Lexical analyzer.",
  "exp": "The lexer reads characters, the parser reads tokens, the semantic analyser works on the syntax tree, and the code generator works on the IR.",
  "options": [
   "P→ii, Q→iii, R→iv, S→i",
   "P→ii, Q→i, R→iii, S→iv",
   "P→iii, Q→iv, R→i, S→ii",
   "P→i, Q→iv, R→ii, S→iii"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q6",
  "year": "2017 Set 2",
  "qno": 6,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which statements about parsers are CORRECT? I. Canonical LR is more powerful than SLR. II. SLR is more powerful than LALR. III. SLR is more powerful than Canonical LR.",
  "exp": "The order of power is CLR(1) ⊃ LALR(1) ⊃ SLR(1).",
  "options": [
   "I only",
   "II only",
   "III only",
   "II and III only"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q7",
  "year": "2017 Set 2",
  "qno": 7,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following is/are shared by all the threads in a process? I. Program counter II. Stack III. Address space IV. Registers",
  "exp": "Each thread has its own PC, stack and registers. They share the address space.",
  "options": [
   "I and II only",
   "III only",
   "IV only",
   "III and IV only"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q8",
  "year": "2017 Set 2",
  "qno": 8,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "In a file allocation system, which allocation scheme(s) can be used if no external fragmentation is allowed? I. Contiguous II. Linked III. Indexed",
  "exp": "Linked and indexed allocation can use any free block, so there is no external fragmentation. Contiguous allocation needs runs of adjacent blocks.",
  "options": [
   "I and III only",
   "II only",
   "III only",
   "II and III only"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q9",
  "year": "2017 Set 2",
  "qno": 9,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Statements about RIP and OSPF in an IPv4 network: I: RIP uses distance vector routing. II: RIP packets are sent using UDP. III: OSPF packets are sent using TCP. IV: OSPF operation is based on link-state routing. Which are CORRECT?",
  "exp": "RIP is distance-vector over UDP port 520. OSPF is link-state and runs directly over IP (protocol 89), not TCP.",
  "options": [
   "I and IV only",
   "I, II and III only",
   "I, II and IV only",
   "II, III and IV only"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q10",
  "year": "2017 Set 2",
  "qno": 10,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "If $f(x) = R\\sin\\left(\\frac{\\pi x}{2}\\right) + S$, $f'\\left(\\frac12\\right) = \\sqrt2$ and $\\int_0^1 f(x)\\,dx = \\frac{2R}{\\pi}$, then the constants R and S are, respectively,",
  "exp": "$f'(x) = \\frac{R\\pi}{2}\\cos\\frac{\\pi x}{2}$, so $f'(\\tfrac12) = \\frac{R\\pi}{2\\sqrt2} = \\sqrt2$, giving $R = \\frac4\\pi$. Also $\\int_0^1 f = \\frac{2R}{\\pi} + S$, which must equal $\\frac{2R}{\\pi}$, so $S = 0$.",
  "options": [
   "$\\frac2\\pi$ and $\\frac{16}{\\pi}$",
   "$\\frac2\\pi$ and 0",
   "$\\frac4\\pi$ and 0",
   "$\\frac4\\pi$ and $\\frac{16}{\\pi}$"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q11",
  "year": "2017 Set 2",
  "qno": 11,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let p, q and r be \"It is raining\", \"It is cold\" and \"It is pleasant\". The statement \"It is not raining and it is pleasant, and it is not pleasant only if it is raining and it is cold\" is represented by",
  "exp": "\\\"A only if B\\\" means A → B. Here A = not pleasant ($\\lnot r$) and B = raining and cold ($p \\wedge q$). Joined by *and* with $\\lnot p \\wedge r$.",
  "options": [
   "$(\\lnot p \\wedge r) \\wedge (\\lnot r \\to (p \\wedge q))$",
   "$(\\lnot p \\wedge r) \\wedge ((p \\wedge q) \\to \\lnot r)$",
   "$(\\lnot p \\wedge r) \\vee ((p \\wedge q) \\to \\lnot r)$",
   "$(\\lnot p \\wedge r) \\vee (r \\to (p \\wedge q))$"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q12",
  "year": "2017 Set 2",
  "qno": 12,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 1,
  "q": "Given the IEEE-754 single precision number 0 01111100 11011010000000000000000, the decimal value closest to it is",
  "exp": "Exponent $124 - 127 = -3$, mantissa $1.1101101_2 \\approx 1.852$. Value $\\approx 1.852 / 8 \\approx 0.231$, closest to $2.27 \\times 10^{-1}$.",
  "options": [
   "$1.45 \\times 10^1$",
   "$1.45 \\times 10^{-1}$",
   "$2.27 \\times 10^{-1}$",
   "$2.27 \\times 10^1$"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q13",
  "year": "2017 Set 2",
  "qno": 13,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "A circular queue is implemented with a singly linked list (each node has a value and a next pointer). Two external pointers FRONT and REAR point to the front and rear nodes. For insertion and deletion in O(1): I. The next pointer of the front node points to the rear node. II. The next pointer of the rear node points to the front node. Which is/are CORRECT?",
  "exp": "In a circular list the last node links back to the first. Insert after REAR and delete at FRONT, fixing rear→next, both in O(1).",
  "options": [
   "I only",
   "II only",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q14",
  "year": "2017 Set 2",
  "qno": 14,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C function:\n```c\nvoid printxy(int x, int y) {\n    int *ptr;\n    x = 0;\n    ptr = &x;\n    y = *ptr;\n    *ptr = 1;\n    printf(\"%d,%d\", x, y);\n}\n```\nThe output of invoking printxy(1, 1) is",
  "exp": "y copies the 0 that x held at that moment. Then x is set to 1 through ptr. Output: 1,0.",
  "options": [
   "0,0",
   "0,1",
   "1,0",
   "1,1"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q15",
  "year": "2017 Set 2",
  "qno": 15,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "BFS is implemented using a queue on an undirected graph with edges M–N, N–O, M–R, M–Q, N–Q, O–Q, O–P and Q–P. Which one of the following is a possible order of visiting the nodes?",
  "exp": "From P: neighbours Q and O. From O: N. From Q: M. Then R from M. That gives POQNMR. The others visit a vertex before one of its BFS predecessors is processed (e.g. MNOPQR reaches P from O before Q and R).",
  "options": [
   "MNOPQR",
   "NQMPOR",
   "QMNROP",
   "POQNMR"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q16",
  "year": "2017 Set 2",
  "qno": 16,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Identify the language generated by the grammar with start symbol S:\n$S \\to XY$\n$X \\to aX \\mid a$\n$Y \\to aYb \\mid \\epsilon$",
  "exp": "X gives $a^k$ with $k \\ge 1$, and Y gives $a^jb^j$ with $j \\ge 0$. So the string has $k + j$ a's and $j$ b's: $m > n \\ge 0$.",
  "options": [
   "$\\{a^mb^n \\mid m \\ge n, n > 0\\}$",
   "$\\{a^mb^n \\mid m \\ge n, n \\ge 0\\}$",
   "$\\{a^mb^n \\mid m > n, n \\ge 0\\}$",
   "$\\{a^mb^n \\mid m > n, n > 0\\}$"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q17",
  "year": "2017 Set 2",
  "qno": 17,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "An ER model has entity types A and B connected by a relationship R which has no attributes of its own. Under which condition can the relational table for R be merged with that of A?",
  "exp": "If each A relates to at most one B (many-to-one), B's key can be stored as a column of A. Total participation means that column is never null.",
  "options": [
   "R is one-to-many and the participation of A in R is total.",
   "R is one-to-many and the participation of A in R is partial.",
   "R is many-to-one and the participation of A in R is total.",
   "R is many-to-one and the participation of A in R is partial."
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q18",
  "year": "2017 Set 2",
  "qno": 18,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "A Linux machine supports connected UDP sockets (UDP sockets on which connect has been called). I. A connected UDP socket can be used to communicate with multiple peers simultaneously. II. A process can successfully call connect again on an already connected UDP socket. Which is/are CORRECT?",
  "exp": "Connecting a UDP socket fixes a single peer. Calling connect again is allowed and simply changes (or dissolves) that association.",
  "options": [
   "I only",
   "II only",
   "Both I and II",
   "Neither I nor II"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q19",
  "year": "2017 Set 2",
  "qno": 19,
  "subject": "Databases",
  "type": "NAT",
  "marks": 1,
  "q": "Consider tables T1(P, Q) and T2(R, S):\n\nT1: (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8)\nT2: (2,2), (8,3), (3,2), (9,7), (5,7), (7,2)\n\nIn T1, P is the primary key and Q is a foreign key referencing R in T2, with on-delete cascade and on-update cascade. In T2, R is the primary key and S is a foreign key referencing P in T1, with on-delete set NULL and on-update cascade. To delete the record (3, 8) from T1, the number of additional records that need to be deleted from T1 is ______.",
  "exp": "Deleting P = 3 affects T2 row (8, 3), whose S references 3. That FK is on-delete set NULL, so S becomes NULL and the row stays. Nothing cascades back into T1: **0**.",
  "answer": [
   0,
   0
  ]
 },
 {
  "id": "2017set2-q20",
  "year": "2017 Set 2",
  "qno": 20,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 1,
  "q": "The maximum number of IPv4 router addresses that can be listed in the record route (RR) option field of an IPv4 header is ______.",
  "exp": "The options field is at most 40 bytes. RR uses 3 bytes (type, length, pointer), leaving 37 bytes, which fit ⌊37/4⌋ = **9** addresses.",
  "answer": [
   9,
   9
  ]
 },
 {
  "id": "2017set2-q21",
  "year": "2017 Set 2",
  "qno": 21,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the set X = {a, b, c, d, e} under the partial ordering R = {(a,a), (a,b), (a,c), (a,d), (a,e), (b,b), (b,c), (b,e), (c,c), (c,e), (d,d), (d,e), (e,e)}. (Its Hasse diagram: a → b → c → e and a → d → e.) The minimum number of ordered pairs that need to be added to R to make (X, R) a lattice is ______.",
  "exp": "Every pair already has a least upper bound and a greatest lower bound. a is the bottom and e is the top, so for example b and d meet at a and join at e. It is already a lattice: **0**.",
  "answer": [
   0,
   0
  ]
 },
 {
  "id": "2017set2-q22",
  "year": "2017 Set 2",
  "qno": 22,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let $P = \\begin{pmatrix}1&1&-1\\\\2&-3&4\\\\3&-2&3\\end{pmatrix}$ and $Q = \\begin{pmatrix}-1&-2&-1\\\\6&12&6\\\\5&10&5\\end{pmatrix}$. Then the rank of P + Q is ______.",
  "exp": "$P + Q = \\begin{pmatrix}0&-1&-2\\\\8&9&10\\\\8&8&8\\end{pmatrix}$. Row 2 − row 3 = (0, 1, 2), which is −row 1. Rows 2 and 3 are independent, so the rank is **2**.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2017set2-q23",
  "year": "2017 Set 2",
  "qno": 23,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "G is an undirected graph with n vertices and 25 edges such that each vertex of G has degree at least 3. Then the maximum possible value of n is ______.",
  "exp": "The degree sum is 2 × 25 = 50 and must be ≥ 3n, so n ≤ 16.",
  "answer": [
   16,
   16
  ]
 },
 {
  "id": "2017set2-q24",
  "year": "2017 Set 2",
  "qno": 24,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the quadratic equation $x^2 - 13x + 36 = 0$ with coefficients in a base b. The solutions of this equation in the same base b are x = 5 and x = 6. Then b = ______.",
  "exp": "The sum of the roots is $(13)_b = b + 3 = 11$, so $b = 8$. Check the product: $(36)_8 = 30 = 5 \\times 6$ ✓.",
  "answer": [
   8,
   8
  ]
 },
 {
  "id": "2017set2-q25",
  "year": "2017 Set 2",
  "qno": 25,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 1,
  "q": "The minimum possible number of states of a DFA that accepts $L = \\{w_1aw_2 \\mid w_1, w_2 \\in \\{a, b\\}^*, |w_1| = 2, |w_2| \\ge 3\\}$ is ______.",
  "exp": "Count the first 2 symbols (3 states: 0, 1, 2 read). The third symbol must be a, otherwise go to a dead state. Then count 0, 1, 2, ≥3 more symbols (4 states). 3 + 1 + 4 = **8**.",
  "answer": [
   8,
   8
  ]
 },
 {
  "id": "2017set2-q26",
  "year": "2017 Set 2",
  "qno": 26,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "P and Q are considering applying for a job. The probability that P applies is $\\frac14$, the probability that P applies given that Q applies is $\\frac12$, and the probability that Q applies given that P applies is $\\frac13$. Then the probability that P does not apply given that Q does not apply is",
  "exp": "$P(P \\cap Q) = \\frac14 \\cdot \\frac13 = \\frac1{12}$, so $P(Q) = \\frac{1/12}{1/2} = \\frac16$.\n$P(P \\cup Q) = \\frac14 + \\frac16 - \\frac1{12} = \\frac13$.\n$P(\\bar P \\mid \\bar Q) = \\frac{1 - 1/3}{1 - 1/6} = \\frac{2/3}{5/6} = \\frac45$.",
  "options": [
   "$\\frac45$",
   "$\\frac56$",
   "$\\frac78$",
   "$\\frac{11}{12}$"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q27",
  "year": "2017 Set 2",
  "qno": 27,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "If w, x, y, z are Boolean variables, which one of the following is INCORRECT?",
  "exp": "In (C) the left side is multiplied by y, so it is 0 whenever $y = 0$. But $x\\bar y$ is 1 when $x = 1, y = 0$. They can't be equal.",
  "options": [
   "$wx + w(x + y) + x(x + y) = x + wy$",
   "$\\overline{w\\bar x(y + \\bar z) + \\bar w x} = \\bar w + x + \\bar y z$",
   "$(w\\bar x(y + x\\bar z) + \\bar w\\bar x)y = x\\bar y$",
   "$(w + y)(wxy + wyz) = wxy + wyz$"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q28",
  "year": "2017 Set 2",
  "qno": 28,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "Given $f(w, x, y, z) = \\sum_m(0, 1, 2, 3, 7, 8, 10) + \\sum_d(5, 6, 11, 15)$, where d denotes don't-care terms, which is a minimum product-of-sums form of f?",
  "exp": "The zeros are 4, 9, 12, 13 and 14 (plus don't cares). Cover them with two big groups: $w = 1, z = 1$ gives the clause $(\\bar w + \\bar z)$, and $x = 1, z = 0$ gives $(\\bar x + z)$. Each listed 1 satisfies both clauses.",
  "options": [
   "$(\\bar w + \\bar z)(\\bar x + z)$",
   "$(\\bar w + z)(x + z)$",
   "$(w + z)(\\bar x + z)$",
   "$(w + \\bar z)(\\bar x + z)$"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q29",
  "year": "2017 Set 2",
  "qno": 29,
  "subject": "Computer Organization",
  "type": "MCQ",
  "marks": 2,
  "q": "In a two-level cache system, the access times of L1 and L2 are 1 and 8 clock cycles. The miss penalty from L2 to main memory is 18 clock cycles. The miss rate of L1 is twice that of L2. The average memory access time is 2 cycles. The miss rates of L1 and L2 respectively are:",
  "exp": "$1 + m_1(8 + 18m_2) = 2$ with $m_1 = 2m_2$ gives $36m_2^2 + 16m_2 - 1 = 0$, so $m_2 = \\frac{4}{72} \\approx 0.056$ and $m_1 \\approx 0.111$.",
  "options": [
   "0.111 and 0.056",
   "0.056 and 0.111",
   "0.0892 and 0.1784",
   "0.1784 and 0.0892"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q30",
  "year": "2017 Set 2",
  "qno": 30,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the recurrence $T(n) = 2T(\\sqrt n) + 1$ for $n > 2$, and $T(n) = 2$ for $0 < n \\le 2$. Then T(n) in Θ notation is",
  "exp": "Let $n = 2^m$ and $S(m) = T(2^m)$. Then $S(m) = 2S(m/2) + 1 = \\Theta(m) = \\Theta(\\log n)$.",
  "options": [
   "$\\Theta(\\log\\log n)$",
   "$\\Theta(\\log n)$",
   "$\\Theta(\\sqrt n)$",
   "$\\Theta(n)$"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q31",
  "year": "2017 Set 2",
  "qno": 31,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "For a discrete random variable X with $P(X = j) = p_j$, $j \\in \\{0, \\dots, N\\}$, define $g_X(z) = \\sum_{j=0}^N p_jz^j$. For a certain random variable Y there is $\\beta \\in [0, 1]$ such that $g_Y(z) = (1 - \\beta + \\beta z)^N$. The expectation of Y is",
  "exp": "$E[Y] = g_Y'(1) = N\\beta(1 - \\beta + \\beta)^{N-1} = N\\beta$. (Y is Binomial(N, β).)",
  "options": [
   "$N\\beta(1 - \\beta)$",
   "$N\\beta$",
   "$N(1 - \\beta)$",
   "Not expressible in terms of N and β alone"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q32",
  "year": "2017 Set 2",
  "qno": 32,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the expression grammar G:\n```\nE -> E - T | T\nT -> T + F | F\nF -> (E) | id\n```\nWhich of the following grammars is not left recursive, but is equivalent to G?",
  "exp": "Remove both left recursions with the standard rewrite A → βA′, A′ → αA′ | ε. Only C does it for both E and T while keeping the same language. B still has T → T + F, and D changes the language.",
  "options": [
   "E → E − T | T; T → T + F | F; F → (E) | id",
   "E → TE′; E′ → −TE′ | ε; T → T + F | F; F → (E) | id",
   "E → TX; X → −TX | ε; T → FY; Y → +FY | ε; F → (E) | id",
   "E → TX | (TX); X → −TX | +TX | ε; T → id"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q33",
  "year": "2017 Set 2",
  "qno": 33,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "A system shares 9 tape drives. Current allocation and maximum requirement:\n\n| Process | Current Allocation | Maximum Requirement |\n|---|---|---|\n| P1 | 3 | 7 |\n| P2 | 1 | 6 |\n| P3 | 3 | 5 |\n\nWhich best describes the current state of the system?",
  "exp": "2 drives are free. The remaining needs are P1 4, P2 5 and P3 2. P3 can finish (free becomes 5), then P1 (8), then P2. A safe sequence exists, so the system is not deadlocked.",
  "options": [
   "Safe, Deadlocked",
   "Safe, Not Deadlocked",
   "Not Safe, Deadlocked",
   "Not Safe, Not Deadlocked"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q34",
  "year": "2017 Set 2",
  "qno": 34,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "A binary code has only four valid codewords: 00000, 01011, 10101, 11110. Let p be the minimum Hamming distance of the code and q the maximum number of erroneous bits that can be corrected. Then p and q are",
  "exp": "The pairwise distances are 3, 3, 4, 4, 3, 3, so p = 3. It can correct ⌊(3 − 1)/2⌋ = 1 error.",
  "options": [
   "p=3 and q=1",
   "p=3 and q=2",
   "p=4 and q=1",
   "p=4 and q=2"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-q35",
  "year": "2017 Set 2",
  "qno": 35,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "Hosts X and Y are connected by a direct link of $10^6$ bits/s. They are 10,000 km apart and the propagation speed is $2 \\times 10^8$ m/s. X sends a 50,000-byte file to Y as one large message. Let the transmission and propagation delays be p ms and q ms. Then",
  "exp": "$p = \\frac{400{,}000 \\text{ bits}}{10^6} = 400$ ms and $q = \\frac{10^7 \\text{ m}}{2 \\times 10^8} = 50$ ms.",
  "options": [
   "p=50 and q=100",
   "p=50 and q=400",
   "p=100 and q=50",
   "p=400 and q=50"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q36",
  "year": "2017 Set 2",
  "qno": 36,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "The pre-order traversal of a binary search tree is 12, 8, 6, 2, 7, 9, 10, 16, 15, 19, 17, 20. Then the post-order traversal is:",
  "exp": "The root is 12. Left subtree: 8 with children 6 (2, 7) and 9 (right child 10), giving postorder 2 7 6 10 9 8. Right subtree: 16 with children 15 and 19 (17, 20), giving 15 17 20 19 16. Then 12.",
  "options": [
   "2, 6, 7, 8, 9, 10, 12, 15, 16, 17, 19, 20",
   "2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12",
   "7, 2, 6, 8, 9, 10, 20, 17, 19, 15, 16, 12",
   "7, 6, 2, 10, 9, 8, 15, 16, 17, 20, 19, 12"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q37",
  "year": "2017 Set 2",
  "qno": 37,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "This C fragment is meant to divide x by y using repeated subtraction; x, y, q and r are all unsigned int.\n```c\nwhile (r >= y) {\n    r = r - y;\n    q = q + 1;\n}\n```\nWhich condition on the variables before the fragment ensures the loop terminates in a state satisfying x == (y*q + r)?",
  "exp": "The invariant x = y·q + r must hold at the start: with q = 0 that needs r = x. y > 0 guarantees r keeps shrinking, so the loop ends.",
  "options": [
   "(q == r) && (r == 0)",
   "(x > 0) && (r == x) && (y > 0)",
   "(q == 0) && (r == x) && (y > 0)",
   "(q == 0) && (y > 0)"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q38",
  "year": "2017 Set 2",
  "qno": 38,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the following C function.\n```c\nint fun(int n) {\n    int i, j;\n    for(i = 1; i <= n; i++) {\n        for (j = 1; j < n; j += i) {\n            printf(\" %d %d\", i, j);\n        }\n    }\n}\n```\nTime complexity of fun in Θ notation is",
  "exp": "For each i the inner loop runs about $n/i$ times. $\\sum_i n/i = n \\cdot H_n = \\Theta(n\\log n)$.",
  "options": [
   "$\\Theta(n\\sqrt n)$",
   "$\\Theta(n^2)$",
   "$\\Theta(n\\log n)$",
   "$\\Theta(n^2\\log n)$"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q39",
  "year": "2017 Set 2",
  "qno": 39,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Let δ be the transition function and $\\hat\\delta$ the extended transition function of the ε-NFA below (q0 is the start state):\n\n| δ | ε | a | b |\n|---|---|---|---|\n| q0 | {q2} | {q1} | {q0} |\n| q1 | {q2} | {q2} | {q3} |\n| q2 | {q0} | ∅ | ∅ |\n| q3 | ∅ | ∅ | {q2} |\n\nThen $\\hat\\delta(q_2, aba)$ is",
  "exp": "- Start: ε-closure(q2) = {q2, q0}.\n- On a: {q1}, whose closure is {q1, q2, q0}.\n- On b: {q0, q3}, whose closure is {q0, q2, q3}.\n- On a: {q1}, whose closure is $\\{q_0, q_1, q_2\\}$.",
  "options": [
   "$\\emptyset$",
   "$\\{q_0, q_1, q_3\\}$",
   "$\\{q_0, q_1, q_2\\}$",
   "$\\{q_0, q_2, q_3\\}$"
  ],
  "answer": 2
 },
 {
  "id": "2017set2-q40",
  "year": "2017 Set 2",
  "qno": 40,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the languages:\n$L_1 = \\{a^p \\mid p$ is a prime number$\\}$, $L_2 = \\{a^nb^mc^{2m} \\mid n, m \\ge 0\\}$, $L_3 = \\{a^nb^nc^{2n} \\mid n \\ge 0\\}$, $L_4 = \\{a^nb^n \\mid n \\ge 1\\}$.\nWhich are CORRECT? I. $L_1$ is context-free but not regular. II. $L_2$ is not context-free. III. $L_3$ is not context-free but recursive. IV. $L_4$ is deterministic context-free.",
  "exp": "$L_1$ is not even CF. $L_2$ is CF (one push/pop matching between b and c). $L_3$ needs two matchings, so it is not CF but is decidable. $L_4$ is a DCFL.",
  "options": [
   "I, II and IV only",
   "II and III only",
   "I and IV only",
   "III and IV only"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q41",
  "year": "2017 Set 2",
  "qno": 41,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Which of the following decision problems are undecidable?\nI. Given a regular expression R and a string w, is w ∈ L(R)?\nII. Given a context-free grammar G, is L(G) = ∅?\nIII. Given a context-free grammar G, is L(G) = Σ* for some alphabet Σ?\nIV. Given a Turing machine M and a string w, is w ∈ L(M)?",
  "exp": "Regex membership and CFG emptiness are decidable. CFG universality and TM membership are undecidable.",
  "options": [
   "I and IV only",
   "II and III only",
   "II, III and IV only",
   "III and IV only"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-q42",
  "year": "2017 Set 2",
  "qno": 42,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "The next state table of a 2-bit saturating up-counter is:\n\n| Q1 Q0 | Q1⁺ Q0⁺ |\n|---|---|\n| 00 | 01 |\n| 01 | 10 |\n| 10 | 11 |\n| 11 | 11 |\n\nThe counter uses T flip-flops. The expressions for T1 and T0 are",
  "exp": "T = Q ⊕ Q⁺. T1 is 1 only for state 01, giving $\\bar Q_1Q_0$. T0 is 1 for 00, 01 and 10 (every state except 11), giving $\\bar Q_1 + \\bar Q_0$.",
  "options": [
   "$T_1 = Q_1Q_0$, $T_0 = \\bar Q_1\\bar Q_0$",
   "$T_1 = \\bar Q_1Q_0$, $T_0 = \\bar Q_1 + \\bar Q_0$",
   "$T_1 = Q_1 + Q_0$, $T_0 = \\bar Q_1 + \\bar Q_0$",
   "$T_1 = \\bar Q_1Q_0$, $T_0 = Q_1 + Q_0$"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-q43",
  "year": "2017 Set 2",
  "qno": 43,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C program, where swap(&x, &y) exchanges x and y.\n```c\nint main() {\n    int array[] = {3, 5, 1, 4, 6, 2};\n    int done = 0;\n    int i;\n    while (done == 0) {\n        done = 1;\n        for (i=0; i<=4; i++) {\n            if (array[i] < array[i+1]) {\n                swap(&array[i], &array[i+1]);\n                done = 0;\n            }\n        }\n        for (i=5; i>=1; i--) {\n            if (array[i] > array[i-1]) {\n                swap(&array[i], &array[i-1]);\n                done = 0;\n            }\n        }\n    }\n    printf(\"%d\", array[3]);\n}\n```\nThe output of the program is ______.",
  "exp": "This is a two-way bubble sort into descending order, ending with 6 5 4 3 2 1. array[3] = **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2017set2-q44",
  "year": "2017 Set 2",
  "qno": 44,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "Two transactions are\n$T_1: r_1(X)\\,w_1(X)\\,r_1(Y)\\,w_1(Y)$\n$T_2: r_2(Y)\\,w_2(Y)\\,r_2(Z)\\,w_2(Z)$\nThe total number of conflict serializable schedules that can be formed by $T_1$ and $T_2$ is ______.",
  "exp": "They conflict only on Y, and there are 70 interleavings in all.\n- **Equivalent to T2 → T1:** T2's r2(Y) w2(Y) must both come before T1's r1(Y). Counting interleavings with w2(Y) before r1(Y) gives 53.\n- **Equivalent to T1 → T2:** T1's w1(Y) is its last operation, so all of T1 must come first. That is just the 1 serial schedule.\n\nTotal **54**.",
  "answer": [
   54,
   54
  ]
 },
 {
  "id": "2017set2-q45",
  "year": "2017 Set 2",
  "qno": 45,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "Read access times and hit ratios:\n\n| Cache | Read access time (ns) | Hit ratio |\n|---|---|---|\n| I-cache | 2 | 0.8 |\n| D-cache | 2 | 0.9 |\n| L2-cache | 8 | 0.9 |\n\nMain memory read access time is 90 ns. Caches use referred-word-first read policy and write back; all are direct mapped, and dirty bits are always 0. In a program, 60% of memory reads are instruction fetches and 40% are operand fetches. The average read access time in ns (up to 2 decimal places) is ______.",
  "exp": "L2 path: $8 + 0.1 \\times 90 = 17$ ns.\n- Instruction reads: $2 + 0.2 \\times 17 = 5.4$\n- Data reads: $2 + 0.1 \\times 17 = 3.7$\n\nAverage $= 0.6(5.4) + 0.4(3.7) = 4.72$ ns.",
  "answer": [
   4.72,
   4.72
  ]
 },
 {
  "id": "2017set2-q46",
  "year": "2017 Set 2",
  "qno": 46,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "The table top_scorer(player, country, goals) contains:\nKlose, Germany, 16; Ronaldo, Brazil, 15; G Müller, Germany, 14; Fontaine, France, 13; Pelé, Brazil, 12; Klinsmann, Germany, 11; Kocsis, Hungary, 11; Batistuta, Argentina, 10; Cubillas, Peru, 10; Lato, Poland, 10; Lineker, England, 10; T Müller, Germany, 10; Rahn, Germany, 10.\n```sql\nSELECT ta.player FROM top_scorer AS ta\nWHERE ta.goals > ALL (SELECT tb.goals\n                      FROM top_scorer AS tb\n                      WHERE tb.country = 'Spain')\nAND   ta.goals > ANY (SELECT tc.goals\n                      FROM top_scorer AS tc\n                      WHERE tc.country = 'Germany')\n```\nThe number of tuples returned is ______.",
  "exp": "There are no Spain rows, so `> ALL` of an empty set is true for everyone. `> ANY` of the Germany goals (minimum 10) means goals > 10. Klose, Ronaldo, G Müller, Fontaine, Pelé, Klinsmann and Kocsis qualify: **7**.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2017set2-q47",
  "year": "2017 Set 2",
  "qno": 47,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "If the ordinary generating function of a sequence $\\{a_n\\}_{n=0}^\\infty$ is $\\frac{1+z}{(1-z)^3}$, then $a_3 - a_0$ is equal to ______.",
  "exp": "$\\frac{1}{(1-z)^3}$ has coefficients $\\binom{n+2}{2}$: 1, 3, 6, 10. So $a_n = \\binom{n+2}{2} + \\binom{n+1}{2}$, giving $a_0 = 1$ and $a_3 = 10 + 6 = 16$. Difference **15**.",
  "answer": [
   15,
   15
  ]
 },
 {
  "id": "2017set2-q48",
  "year": "2017 Set 2",
  "qno": 48,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "If a random variable X has a Poisson distribution with mean 5, then the expectation $E[(X + 2)^2]$ equals ______.",
  "exp": "$E[X^2] = \\text{Var} + \\text{mean}^2 = 5 + 25 = 30$. $E[(X+2)^2] = 30 + 4 \\times 5 + 4 = 54$.",
  "answer": [
   54,
   54
  ]
 },
 {
  "id": "2017set2-q49",
  "year": "2017 Set 2",
  "qno": 49,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "In a B+ tree, the search-key value is 8 bytes long, the block size is 512 bytes and the block pointer size is 2 bytes. The maximum order of the B+ tree is ______.",
  "exp": "An internal node with $p$ pointers has $p - 1$ keys: $2p + 8(p - 1) \\le 512$, so $10p \\le 520$ and $p = 52$.",
  "answer": [
   52,
   52
  ]
 },
 {
  "id": "2017set2-q50",
  "year": "2017 Set 2",
  "qno": 50,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "A message uses characters from {P, Q, R, S, T} with probabilities P 0.22, Q 0.34, R 0.17, S 0.19, T 0.08. If a 100-character message is encoded using Huffman coding, the expected length of the encoded message in bits is ______.",
  "exp": "Merge the smallest each time: T + R = 0.25, then S + P = 0.41, then 0.25 + Q = 0.59, then the root.\nCode lengths are T 3, R 3, Q 2, S 2, P 2. Average = 3(0.25) + 2(0.75) = 2.25 bits, so 100 characters take **225** bits.",
  "answer": [
   225,
   225
  ]
 },
 {
  "id": "2017set2-q51",
  "year": "2017 Set 2",
  "qno": 51,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Processes (priority 0 is highest; no I/O bursts):\n\n| Process | Arrival (ms) | Burst (ms) | Priority |\n|---|---|---|---|\n| P1 | 0 | 11 | 2 |\n| P2 | 5 | 28 | 0 |\n| P3 | 12 | 2 | 3 |\n| P4 | 2 | 10 | 1 |\n| P5 | 9 | 16 | 4 |\n\nThe average waiting time (ms) of all the processes using preemptive priority scheduling is ______.",
  "exp": "Timeline: P1 0–2, P4 2–5, P2 5–33, P4 33–40, P1 40–49, P3 49–51, P5 51–67.\nWaiting time = completion − arrival − burst: P1 38, P2 0, P3 37, P4 28, P5 42. Total 145, average **29**.",
  "answer": [
   29,
   29
  ]
 },
 {
  "id": "2017set2-q52",
  "year": "2017 Set 2",
  "qno": 52,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "If the characteristic polynomial of a 3 × 3 real matrix M is $\\lambda^3 - 4\\lambda^2 + a\\lambda + 30$ ($a \\in \\mathbb{R}$), and one eigenvalue of M is 2, then the largest among the absolute values of the eigenvalues of M is ______.",
  "exp": "Put λ = 2: $8 - 16 + 2a + 30 = 0$, so $a = -11$. Then $\\lambda^3 - 4\\lambda^2 - 11\\lambda + 30 = (\\lambda - 2)(\\lambda - 5)(\\lambda + 3)$. The largest absolute value is **5**.",
  "answer": [
   5,
   5
  ]
 },
 {
  "id": "2017set2-q53",
  "year": "2017 Set 2",
  "qno": 53,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A machine has a byte addressable main memory of $2^{32}$ bytes divided into blocks of 32 bytes. A direct mapped cache with 512 cache lines is used. The size of the tag field in bits is ______.",
  "exp": "Offset 5 bits, index 9 bits: tag = 32 − 9 − 5 = **18**.",
  "answer": [
   18,
   18
  ]
 },
 {
  "id": "2017set2-q54",
  "year": "2017 Set 2",
  "qno": 54,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C program.\n```c\n#include<stdio.h>\nint main() {\n    int m = 10;\n    int n, n1;\n    n = ++m;\n    n1 = m++;\n    n--;\n    --n1;\n    n -= n1;\n    printf(\"%d\", n);\n    return 0;\n}\n```\nThe output of the program is ______.",
  "exp": "n = 11 (m becomes 11). n1 = 11 (m becomes 12). Then n = 10 and n1 = 10, so n − n1 = **0**.",
  "answer": [
   0,
   0
  ]
 },
 {
  "id": "2017set2-q55",
  "year": "2017 Set 2",
  "qno": 55,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following C program.\n```c\n#include<stdio.h>\n#include<string.h>\nint main() {\n    char* c = \"GATECSIT2017\";\n    char* p = c;\n    printf(\"%d\", (int)strlen(c+2[p]-6[p]-1));\n    return 0;\n}\n```\nThe output of the program is ______.",
  "exp": "`2[p]` is `p[2]` = 'T' (84) and `6[p]` is `p[6]` = 'I' (73). So c + 84 − 73 − 1 = c + 10, which points to \"17\". strlen gives **2**.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2017set2-qGA1",
  "year": "2017 Set 2",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Choose the option with words that are not synonyms.",
  "exp": "*Yielding* and *resistant* are opposites. The other pairs mean the same thing.",
  "options": [
   "aversion, dislike",
   "luminous, radiant",
   "plunder, loot",
   "yielding, resistant"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-qGA2",
  "year": "2017 Set 2",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Saturn is __________ to be seen on a clear night with the naked eye.",
  "exp": "*Enough* goes after an adjective: *bright enough to be seen*.",
  "options": [
   "enough bright",
   "bright enough",
   "as enough bright",
   "bright as enough"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-qGA3",
  "year": "2017 Set 2",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Five buildings V, W, X, Y and Z are in a row (not necessarily in that order). V is to the West of W. Z is to the East of X and the West of V. W is to the West of Y. Which is the building in the middle?",
  "exp": "From west to east: X, Z, V, W, Y. The middle one is **V**.",
  "options": [
   "V",
   "W",
   "X",
   "Y"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-qGA4",
  "year": "2017 Set 2",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A test has twenty questions worth 100 marks in total. Multiple choice questions are worth 3 marks each and essay questions 11 marks each. How many multiple choice questions does the exam have?",
  "exp": "m + e = 20 and 3m + 11e = 100. Substituting e = 20 − m: 220 − 8m = 100, so m = **15**.",
  "options": [
   "12",
   "15",
   "18",
   "19"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-qGA5",
  "year": "2017 Set 2",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "There are 3 red socks, 4 green socks and 3 blue socks. You choose 2 socks. The probability that they are of the same colour is",
  "exp": "$\\frac{\\binom32 + \\binom42 + \\binom32}{\\binom{10}{2}} = \\frac{3 + 6 + 3}{45} = \\frac{4}{15}$.",
  "options": [
   "1/5",
   "7/30",
   "1/4",
   "4/15"
  ],
  "answer": 3
 },
 {
  "id": "2017set2-qGA6",
  "year": "2017 Set 2",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "\"We lived in a culture that denied any merit to literary works, considering them important only when they were handmaidens to something seemingly more urgent – namely ideology. This was a country where all gestures, even the most private, were interpreted in political terms.\" The author's belief that ideology is not as important as literature is revealed by the word:",
  "exp": "*Seemingly* more urgent shows the author doubts that ideology really matters more.",
  "options": [
   "'culture'",
   "'seemingly'",
   "'urgent'",
   "'political'"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-qGA7",
  "year": "2017 Set 2",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "There are three boxes: one contains apples, another oranges, and the last both apples and oranges. All three are known to be incorrectly labelled. If you may open just one box and inspect only one fruit, which box would you open to determine the contents of all three boxes?",
  "exp": "The box labelled \"Apples and Oranges\" must hold only one kind. One fruit from it tells you which kind, and the wrong labels then force the other two boxes.",
  "options": [
   "The box labelled 'Apples'",
   "The box labelled 'Apples and Oranges'",
   "The box labelled 'Oranges'",
   "Cannot be determined"
  ],
  "answer": 1
 },
 {
  "id": "2017set2-qGA8",
  "year": "2017 Set 2",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "X is a 30 digit number starting with the digit 4 followed by the digit 7. Then the number $X^3$ will have",
  "exp": "$X \\approx 4.7 \\times 10^{29}$, and $4.7^3 \\approx 103.8$, so $X^3 \\approx 1.04 \\times 10^{89}$, which has **90** digits.",
  "options": [
   "90 digits",
   "91 digits",
   "92 digits",
   "93 digits"
  ],
  "answer": 0
 },
 {
  "id": "2017set2-qGA9",
  "year": "2017 Set 2",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "The number of roots of $e^x + 0.5x^2 - 2 = 0$ in the range [−5, 5] is",
  "exp": "Let $f(x) = e^x + 0.5x^2 - 2$. $f(-5) \\approx 10.5 > 0$, $f(0) = -1 < 0$ and $f(5) > 0$. f is convex ($f'' > 0$), so it crosses zero exactly **2** times.",
  "options": [
   "0",
   "1",
   "2",
   "3"
  ],
  "answer": 2
 },
 {
  "id": "2016set1-qGA1",
  "year": "2016 Set 1",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Out of the following four sentences, select the most suitable sentence with respect to grammar and usage.",
  "exp": "*Until* already carries the negative sense, so no extra *not*. The singular subject *minister* takes *meets*.",
  "options": [
   "I will not leave the place until the minister does not meet me.",
   "I will not leave the place until the minister doesn't meet me.",
   "I will not leave the place until the minister meet me.",
   "I will not leave the place until the minister meets me."
  ],
  "answer": 3
 },
 {
  "id": "2016set1-qGA2",
  "year": "2016 Set 1",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A rewording of something written or spoken is a ______________.",
  "exp": "A paraphrase restates something in other words.",
  "options": [
   "paraphrase",
   "paradox",
   "paradigm",
   "paraffin"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-qGA3",
  "year": "2016 Set 1",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Archimedes said, \"Give me a lever long enough and a fulcrum on which to place it, and I will move the world.\" The sentence above is an example of a ___________ statement.",
  "exp": "He isn't literally offering to move the earth; it is a way of describing the power of a lever. That makes it figurative.",
  "options": [
   "figurative",
   "collateral",
   "literal",
   "figurine"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-qGA4",
  "year": "2016 Set 1",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "If 'relftaga' means carefree, 'otaga' means careful and 'fertaga' means careless, which of the following could mean 'aftercare'?",
  "exp": "'taga' means *care*, and the code puts the suffix's word first (relf = free, o = ful, fer = less). In *aftercare*, care comes second, so the code is taga followed by a new word for *after*: **tagazen**.",
  "options": [
   "zentaga",
   "tagafer",
   "tagazen",
   "relffer"
  ],
  "answer": 2
 },
 {
  "id": "2016set1-qGA5",
  "year": "2016 Set 1",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "A cube is built using 64 cubic blocks of side one unit. After it is built, one cubic block is removed from every corner of the cube. The resulting surface area of the body (in square units) after the removal is __________.",
  "exp": "The original cube has surface area 6 × 16 = 96. Removing a corner block takes away 3 unit faces but exposes 3 new ones, so the area stays **96**.",
  "options": [
   "56",
   "64",
   "72",
   "96"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-qGA6",
  "year": "2016 Set 1",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "A shaving set company sells 4 types of razors: Elegance at Rs. 48, Smooth at Rs. 63, Soft at Rs. 78 and Executive at Rs. 173 per piece. Units sold per quarter:\n\n| Quarter | Elegance | Smooth | Soft | Executive |\n|---|---|---|---|---|\n| Q1 | 27300 | 20009 | 17602 | 9999 |\n| Q2 | 25222 | 19392 | 18445 | 8942 |\n| Q3 | 28976 | 22429 | 19544 | 10234 |\n| Q4 | 21012 | 18229 | 16595 | 10109 |\n\nWhich product contributes the greatest fraction to the revenue of the company in that year?",
  "exp": "Yearly revenue (approx.): Elegance 48 × 102510 ≈ 49.2 lakh, Smooth 63 × 80059 ≈ 50.4 lakh, Soft 78 × 72186 ≈ 56.3 lakh, Executive 173 × 39284 ≈ **68.0 lakh**.",
  "options": [
   "Elegance",
   "Executive",
   "Smooth",
   "Soft"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-qGA7",
  "year": "2016 Set 1",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Indian currency notes show the denomination indicated in at least seventeen languages. If this is not an indication of the nation's diversity, nothing else is. Which of the following can be logically inferred from the above sentences?",
  "exp": "The passage treats the many languages on the notes as very strong evidence of diversity. It says nothing about *exactly* 17 languages or *only* indicators.",
  "options": [
   "India is a country of exactly seventeen languages.",
   "Linguistic pluralism is the only indicator of a nation's diversity.",
   "Indian currency notes have sufficient space for all the Indian languages.",
   "Linguistic pluralism is strong evidence of India's diversity."
  ],
  "answer": 3
 },
 {
  "id": "2016set1-qGA8",
  "year": "2016 Set 1",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider these statements about four poker players P, Q, R and S.\nI. P always beats Q\nII. R always beats S\nIII. S loses to P only sometimes\nIV. R always loses to Q\nWhich can be logically inferred?\n(i) P is likely to beat all the three other players\n(ii) S is the absolute worst player in the set",
  "exp": "S sometimes beats P (who beats everyone else), so S isn't clearly the worst, and P isn't clearly likely to beat S. Neither inference follows.",
  "options": [
   "(i) only",
   "(ii) only",
   "(i) and (ii)",
   "neither (i) nor (ii)"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-qGA9",
  "year": "2016 Set 1",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "If $f(x) = 2x^7 + 3x - 5$, which of the following is a factor of f(x)?",
  "exp": "$f(1) = 2 + 3 - 5 = 0$, so $(x - 1)$ is a factor.",
  "options": [
   "$(x^3 + 8)$",
   "$(x - 1)$",
   "$(2x - 5)$",
   "$(x + 1)$"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-qGA10",
  "year": "2016 Set 1",
  "qno": "GA10",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "In a process, the number of cycles to failure decreases exponentially with an increase in load. At a load of 80 units, it takes 100 cycles for failure. When the load is halved, it takes 10000 cycles for failure. The load for which the failure will happen in 5000 cycles is ________.",
  "exp": "Cycles $= C e^{-kL}$. From $L = 40 \\to 80$ the cycles drop by 100×, so $e^{40k} = 100$.\nFor 5000 cycles (half of 10000), $e^{k(L - 40)} = 2$, so $L = 40 + 40\\cdot\\frac{\\ln 2}{\\ln 100} \\approx 46.02$.",
  "options": [
   "40.00",
   "46.02",
   "60.01",
   "92.02"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q1",
  "year": "2016 Set 1",
  "qno": 1,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let p, q, r, s be the propositions:\np: $x \\in \\{8, 9, 10, 11, 12\\}$; q: x is a composite number; r: x is a perfect square; s: x is a prime number.\nThe integer $x \\ge 2$ which satisfies $\\lnot((p \\Rightarrow q) \\wedge (\\lnot r \\vee \\lnot s))$ is ______.",
  "exp": "The formula equals $(p \\wedge \\lnot q) \\vee (r \\wedge s)$. No number is both a perfect square and prime, so we need $x \\in \\{8..12\\}$ that is not composite: **11**.",
  "answer": [
   11,
   11
  ]
 },
 {
  "id": "2016set1-q2",
  "year": "2016 Set 1",
  "qno": 2,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $a_n$ be the number of n-bit strings that do NOT contain two consecutive 1s. Which one of the following is the recurrence relation for $a_n$?",
  "exp": "A valid string ends in 0 (any valid string of length $n-1$, then 0) or in 01 (any valid string of length $n-2$, then 01).",
  "options": [
   "$a_n = a_{n-1} + 2a_{n-2}$",
   "$a_n = a_{n-1} + a_{n-2}$",
   "$a_n = 2a_{n-1} + a_{n-2}$",
   "$a_n = 2a_{n-1} + 2a_{n-2}$"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q3",
  "year": "2016 Set 1",
  "qno": 3,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "$\\displaystyle\\lim_{x \\to 4} \\frac{\\sin(x - 4)}{x - 4} = $ ______.",
  "exp": "Let $t = x - 4 \\to 0$. Then $\\frac{\\sin t}{t} \\to 1$.",
  "answer": [
   1,
   1
  ]
 },
 {
  "id": "2016set1-q4",
  "year": "2016 Set 1",
  "qno": 4,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "A probability density function on the interval $[a, 1]$ is given by $1/x^2$, and outside this interval the function is zero. The value of a is ______.",
  "exp": "$\\int_a^1 x^{-2}\\,dx = \\frac1a - 1$ must equal 1, so $a = 0.5$.",
  "answer": [
   0.5,
   0.5
  ]
 },
 {
  "id": "2016set1-q5",
  "year": "2016 Set 1",
  "qno": 5,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Two eigenvalues of a 3 × 3 real matrix P are $(2 + \\sqrt{-1})$ and 3. The determinant of P is ______.",
  "exp": "For a real matrix, complex eigenvalues come in conjugate pairs, so $2 - i$ is the third. $\\det = (2+i)(2-i)(3) = 5 \\times 3 = 15$.",
  "answer": [
   15,
   15
  ]
 },
 {
  "id": "2016set1-q6",
  "year": "2016 Set 1",
  "qno": 6,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the Boolean operator # with the properties $x \\# 0 = x$, $x \\# 1 = \\bar x$, $x \\# x = 0$ and $x \\# \\bar x = 1$. Then $x \\# y$ is equivalent to",
  "exp": "Those four properties are exactly the XOR truth table, which is $x\\bar y + \\bar x y$.",
  "options": [
   "$x\\bar y + \\bar x y$",
   "$x\\bar y + \\bar x\\bar y$",
   "$\\bar x y + xy$",
   "$xy + \\bar x\\bar y$"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q7",
  "year": "2016 Set 1",
  "qno": 7,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "The 16-bit 2's complement representation of an integer is 1111 1111 1111 0101; its decimal representation is ______.",
  "exp": "It is negative. Inverting gives 0000 0000 0000 1010, and adding 1 gives 1011 = 11. So the value is **−11**.",
  "answer": [
   -11,
   -11
  ]
 },
 {
  "id": "2016set1-q8",
  "year": "2016 Set 1",
  "qno": 8,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "We want to design a synchronous counter that counts the sequence 0-1-0-2-0-3 and then repeats. The minimum number of J-K flip-flops required is ______.",
  "exp": "The three 0's lead to different next values, so they must be different states. That makes 6 states in total, which need $\\lceil \\log_2 6 \\rceil = 3$ flip-flops.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2016set1-q9",
  "year": "2016 Set 1",
  "qno": 9,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A processor can support a maximum memory of 4 GB, where the memory is word-addressable (a word is two bytes). The size of the address bus of the processor is at least ______ bits.",
  "exp": "$4\\text{ GB} / 2\\text{ B} = 2^{31}$ words, so 31 address bits.",
  "answer": [
   31,
   31
  ]
 },
 {
  "id": "2016set1-q10",
  "year": "2016 Set 1",
  "qno": 10,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "A queue is implemented using an array such that ENQUEUE and DEQUEUE operations are performed efficiently. Which one of the following statements is CORRECT (n is the number of items in the queue)?",
  "exp": "With a circular array and front/rear indices, both operations just move an index: O(1).",
  "options": [
   "Both operations can be performed in O(1) time",
   "At most one operation can be performed in O(1) time but the worst case time for the other operation will be Ω(n)",
   "The worst case time complexity for both operations will be Ω(n)",
   "Worst case time complexity for both operations will be Ω(log n)"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q12",
  "year": "2016 Set 1",
  "qno": 12,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the following C program.\n```c\nvoid f(int, short);\nvoid main()\n{\n    int i = 100;\n    short s = 12;\n    short *p = &s;\n    __________ ; // call to f()\n}\n```\nWhich expression, placed in the blank, will NOT result in a type checking error?",
  "exp": "`*s` dereferences a non-pointer, which is an error. `f` returns void, so it can't be assigned. `f(i, *p)` passes an int and a short, as declared.",
  "options": [
   "f(s,*s)",
   "i = f(i,s)",
   "f(i,*s)",
   "f(i,*p)"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q13",
  "year": "2016 Set 1",
  "qno": 13,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "The worst case running times of Insertion sort, Merge sort and Quick sort, respectively, are:",
  "exp": "Insertion sort is quadratic on reversed input, merge sort is always n log n, and quicksort is quadratic with bad pivots.",
  "options": [
   "$\\Theta(n\\log n), \\Theta(n\\log n), \\Theta(n^2)$",
   "$\\Theta(n^2), \\Theta(n^2), \\Theta(n\\log n)$",
   "$\\Theta(n^2), \\Theta(n\\log n), \\Theta(n\\log n)$",
   "$\\Theta(n^2), \\Theta(n\\log n), \\Theta(n^2)$"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q14",
  "year": "2016 Set 1",
  "qno": 14,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "Let G be a weighted connected undirected graph with distinct positive edge weights. If every edge weight is increased by the same value, which statements are TRUE?\nP: Minimum spanning tree of G does not change\nQ: Shortest path between any pair of vertices does not change",
  "exp": "Every spanning tree has n − 1 edges, so all trees grow by the same amount and the MST stays the same. Paths with more edges grow more, so shortest paths can change.",
  "options": [
   "P only",
   "Q only",
   "Neither P nor Q",
   "Both P and Q"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q15",
  "year": "2016 Set 1",
  "qno": 15,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following C program.\n```c\n#include<stdio.h>\nvoid mystery(int *ptra, int *ptrb) {\n    int *temp;\n    temp = ptrb;\n    ptrb = ptra;\n    ptra = temp;\n}\nint main() {\n    int a=2016, b=0, c=4, d=42;\n    mystery(&a, &b);\n    if (a < c)\n        mystery(&c, &a);\n    mystery(&a, &d);\n    printf(\"%d\\n\", a);\n}\n```\nThe output of the program is ______.",
  "exp": "`mystery` only swaps its local pointer copies and never changes the integers they point to. So a stays **2016**.",
  "answer": [
   2016,
   2016
  ]
 },
 {
  "id": "2016set1-q16",
  "year": "2016 Set 1",
  "qno": 16,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Which language is generated by the grammar $S \\to aS \\mid bS \\mid \\varepsilon$?",
  "exp": "Each step appends a or b in any order until stopping, so it generates every string over {a, b}.",
  "options": [
   "$\\{a^nb^m \\mid n, m \\ge 0\\}$",
   "$\\{w \\in \\{a,b\\}^* \\mid w$ has equal number of a's and b's$\\}$",
   "$\\{a^n\\} \\cup \\{b^n\\} \\cup \\{a^nb^n\\}$",
   "$\\{a, b\\}^*$"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q17",
  "year": "2016 Set 1",
  "qno": 17,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following decision problems are undecidable?\nI. Given NFAs N1 and N2, is L(N1) ∩ L(N2) = Φ?\nII. Given a CFG G and a string x, does x ∈ L(G)?\nIII. Given CFGs G1 and G2, is L(G1) = L(G2)?\nIV. Given a TM M, is L(M) = Φ?",
  "exp": "Regular intersection emptiness (I) and CFG membership via CYK (II) are decidable. CFG equivalence (III) and TM emptiness (IV) are undecidable.",
  "options": [
   "I and IV only",
   "II and III only",
   "III and IV only",
   "II and IV only"
  ],
  "answer": 2
 },
 {
  "id": "2016set1-q18",
  "year": "2016 Set 1",
  "qno": 18,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Which regular expression represents the set of all binary strings having two consecutive 0s and two consecutive 1s?",
  "exp": "We need an 00 and an 11 anywhere, in either order, with anything in between and around them. (A) forces them to be adjacent, (C) needs only one of them, and (D) forces them to the ends.",
  "options": [
   "$(0+1)^*0011(0+1)^* + (0+1)^*1100(0+1)^*$",
   "$(0+1)^*(00(0+1)^*11 + 11(0+1)^*00)(0+1)^*$",
   "$(0+1)^*00(0+1)^* + (0+1)^*11(0+1)^*$",
   "$00(0+1)^*11 + 11(0+1)^*00$"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q19",
  "year": "2016 Set 1",
  "qno": 19,
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the following code segment.\n```\nx = u - t;\ny = x * v;\nx = y + w;\ny = t - z;\ny = x * y;\n```\nThe minimum number of total variables required to convert this code segment to static single assignment form is ______.",
  "exp": "In SSA every assignment gets a fresh name: x1, y1, x2, y2, y3. Together with the 5 inputs (u, t, v, w, z), that is **10**.",
  "answer": [
   10,
   10
  ]
 },
 {
  "id": "2016set1-q20",
  "year": "2016 Set 1",
  "qno": 20,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider CPU-bound processes with unequal CPU burst lengths submitted at the same time. Which scheduling algorithm minimizes the average waiting time in the ready queue?",
  "exp": "Running the shortest jobs first is provably optimal for average waiting time. With equal arrival times, SRTF behaves exactly like SJF.",
  "options": [
   "Shortest remaining time first",
   "Round-robin with time quantum less than the shortest CPU burst",
   "Uniform random",
   "Highest priority first with priority proportional to CPU burst length"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q21",
  "year": "2016 Set 1",
  "qno": 21,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following is NOT a superkey in a relational schema with attributes V, W, X, Y, Z and primary key VY?",
  "exp": "A superkey must contain the key VY. VWXZ is missing Y.",
  "options": [
   "VXYZ",
   "VWXZ",
   "VWXY",
   "VWXYZ"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q22",
  "year": "2016 Set 1",
  "qno": 22,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following is NOT a part of the ACID properties of database transactions?",
  "exp": "ACID stands for Atomicity, Consistency, Isolation and Durability.",
  "options": [
   "Atomicity",
   "Consistency",
   "Isolation",
   "Deadlock-freedom"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q23",
  "year": "2016 Set 1",
  "qno": 23,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "A journal database uses the schema (VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, YEAR, PRICE), with primary key (VOLUME, NUMBER, STARTPAGE, ENDPAGE) and FDs:\n(VOLUME, NUMBER, STARTPAGE, ENDPAGE) → TITLE\n(VOLUME, NUMBER) → YEAR\n(VOLUME, NUMBER, STARTPAGE, ENDPAGE) → PRICE\nIt is redesigned as (VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, PRICE) and (VOLUME, NUMBER, YEAR).\nWhich is the weakest normal form that the new database satisfies, but the old one does not?",
  "exp": "The old schema has a partial dependency (part of the key → YEAR), so it is not in 2NF. The redesign removes it, so 2NF is the weakest form gained.",
  "options": [
   "1NF",
   "2NF",
   "3NF",
   "BCNF"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q24",
  "year": "2016 Set 1",
  "qno": 24,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Which one of the following protocols is NOT used to resolve one form of address to another one?",
  "exp": "DNS maps names to IPs, ARP maps IP to MAC, and RARP maps MAC to IP. DHCP assigns addresses and configuration rather than translating one to another.",
  "options": [
   "DNS",
   "ARP",
   "DHCP",
   "RARP"
  ],
  "answer": 2
 },
 {
  "id": "2016set1-q25",
  "year": "2016 Set 1",
  "qno": 25,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following is/are example(s) of stateful application layer protocols? (i) HTTP (ii) FTP (iii) TCP (iv) POP3",
  "exp": "FTP keeps session state (current directory, login) and POP3 keeps a session (authorisation and mailbox state). HTTP is stateless, and TCP is not an application protocol.",
  "options": [
   "(i) and (ii) only",
   "(ii) and (iii) only",
   "(ii) and (iv) only",
   "(iv) only"
  ],
  "answer": 2
 },
 {
  "id": "2016set1-q26",
  "year": "2016 Set 1",
  "qno": 26,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The coefficient of $x^{12}$ in $(x^3 + x^4 + x^5 + x^6 + \\cdots)^3$ is ______.",
  "exp": "The expression is $x^9(1-x)^{-3}$, so we need the coefficient of $x^3$ in $(1-x)^{-3}$: $\\binom{3+2}{2} = 10$.",
  "answer": [
   10,
   10
  ]
 },
 {
  "id": "2016set1-q27",
  "year": "2016 Set 1",
  "qno": 27,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the recurrence $a_1 = 8$, $a_n = 6n^2 + 2n + a_{n-1}$. Let $a_{99} = K \\times 10^4$. The value of K is ______.",
  "exp": "$a_1 = 8 = 6 + 2$ fits the same pattern, so $a_n = \\sum_{k=1}^{n}(6k^2 + 2k) = n(n+1)(2n+1) + n(n+1) = 2n(n+1)^2$.\n$a_{99} = 2 \\cdot 99 \\cdot 100^2 = 198 \\times 10^4$, so $K = 198$.",
  "answer": [
   197.9,
   198.1
  ]
 },
 {
  "id": "2016set1-q28",
  "year": "2016 Set 1",
  "qno": 28,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "A function $f: \\mathbb{N}^+ \\to \\mathbb{N}^+$ satisfies $f(n) = f(n/2)$ if n is even and $f(n) = f(n + 5)$ if n is odd. Let $R = \\{i \\mid \\exists j: f(j) = i\\}$. The maximum possible size of R is ______.",
  "exp": "Neither halving an even number nor adding 5 to an odd number changes whether 5 divides it, and every number is linked to all others in its group. So f can take at most 2 values: one for multiples of 5 and one for the rest.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2016set1-q29",
  "year": "2016 Set 1",
  "qno": 29,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the experiment:\nStep 1. Flip a fair coin twice.\nStep 2. If the outcomes are (TAILS, HEADS), output Y and stop.\nStep 3. If the outcomes are (HEADS, HEADS) or (HEADS, TAILS), output N and stop.\nStep 4. If the outcomes are (TAILS, TAILS), go to Step 1.\nThe probability that the output is Y (to two decimal places) is ______.",
  "exp": "Only stopping outcomes matter: TH (Y) out of {TH, HH, HT}, all equally likely. $P(Y) = \\frac{1/4}{3/4} = \\frac13$.",
  "answer": [
   0.33,
   0.34
  ]
 },
 {
  "id": "2016set1-q31",
  "year": "2016 Set 1",
  "qno": 31,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "The data count register of a DMA controller is 16 bits. The processor needs to transfer a file of 29,154 kilobytes from disk to main memory, and memory is byte addressable. The minimum number of times the DMA controller needs to get control of the system bus is ______.",
  "exp": "One DMA grant moves at most $2^{16}$ bytes = 64 KB. $29154 / 64 = 455.5$, rounded up to **456**.",
  "answer": [
   456,
   456
  ]
 },
 {
  "id": "2016set1-q32",
  "year": "2016 Set 1",
  "qno": 32,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "The stage delays in a 4-stage pipeline are 800, 500, 400 and 300 picoseconds. The first stage is replaced by two stages with delays 600 and 350 picoseconds. The throughput increase of the pipeline is ______ percent.",
  "exp": "The clock goes from 800 ps (slowest stage) to 600 ps. Throughput rises by $\\frac{800}{600} - 1 \\approx 33.3\\%$.",
  "answer": [
   33,
   34
  ]
 },
 {
  "id": "2016set1-q33",
  "year": "2016 Set 1",
  "qno": 33,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider a carry lookahead adder for adding two n-bit integers, built using gates of fan-in at most two. The time to perform addition using this adder is",
  "exp": "With fan-in 2, the carry-lookahead terms form a tree of depth Θ(log n).",
  "options": [
   "$\\Theta(1)$",
   "$\\Theta(\\log n)$",
   "$\\Theta(\\sqrt n)$",
   "$\\Theta(n)$"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q34",
  "year": "2016 Set 1",
  "qno": 34,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "The following function computes the maximum value in an integer array p[] of size n (n >= 1).\n```c\nint max(int *p, int n) {\n    int a=0, b=n-1;\n    while (__________) {\n        if (p[a] <= p[b]) { a = a+1; }\n        else { b = b-1; }\n    }\n    return p[a];\n}\n```\nThe missing loop condition is",
  "exp": "Each step discards the smaller of p[a] and p[b], which can't be the maximum. When a and b meet, p[a] is the maximum. `b > a+1` would stop one step too early.",
  "options": [
   "a != n",
   "b != 0",
   "b > (a + 1)",
   "b != a"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q35",
  "year": "2016 Set 1",
  "qno": 35,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "What will be the output of the following C program?\n```c\nvoid count(int n){\n    static int d=1;\n    printf(\"%d \", n);\n    printf(\"%d \", d);\n    d++;\n    if(n>1) count(n-1);\n    printf(\"%d \", d);\n}\nvoid main(){\n    count(3);\n}\n```",
  "exp": "Going down, the calls print (3, 1), (2, 2), (1, 3), and d ends at 4. Each of the three calls then prints d on the way back: 4 4 4.",
  "options": [
   "3 1 2 2 1 3 4 4 4",
   "3 1 2 1 1 1 2 2 2",
   "3 1 2 2 1 3 4",
   "3 1 2 1 1 1 2"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q36",
  "year": "2016 Set 1",
  "qno": 36,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "What will be the output of the following pseudo-code when parameters are passed by reference and dynamic scoping is assumed?\n```\na=3;\nvoid n(x) {x = x * a; print(x);}\nvoid m(y) {a = 1; a = y - a; n(a); print(a);}\nvoid main() {m(a);}\n```",
  "exp": "In the intended reading, m has its own `a`, and y refers to the global a (3).\n- In m: a = 1, then a = 3 − 1 = 2.\n- n receives m's a by reference, and under dynamic scoping `a` inside n is also m's a. So x = 2 × 2 = 4, and it prints 4.\n- Back in m, a is now 4, so it prints 4.",
  "options": [
   "6, 2",
   "6, 6",
   "4, 2",
   "4, 4"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q37",
  "year": "2016 Set 1",
  "qno": 37,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "An operator delete(i) for a binary heap deletes the item at the i-th node (array index i). If the heap has depth d, what is the time complexity to re-fix the heap efficiently after the removal?",
  "exp": "Move the last element into position i, then sift it up or down. Either way it travels at most one root-to-leaf path: O(d).",
  "options": [
   "O(1)",
   "O(d) but not O(1)",
   "$O(2^d)$ but not O(d)",
   "$O(d\\,2^d)$ but not $O(2^d)$"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q38",
  "year": "2016 Set 1",
  "qno": 38,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the weighted undirected graph with 4 vertices, where the weight of edge {i, j} is the entry $W_{ij}$:\n$W = \\begin{pmatrix}0&2&8&5\\\\2&0&5&8\\\\8&5&0&x\\\\5&8&x&0\\end{pmatrix}$\nThe largest possible integer value of x for which at least one shortest path between some pair of vertices contains the edge with weight x is ______.",
  "exp": "Without the x edge, the shortest path from 3 to 4 is 3–2–1–4 = 5 + 2 + 5 = 12. The edge is on some shortest path only if x ≤ 12.",
  "answer": [
   12,
   12
  ]
 },
 {
  "id": "2016set1-q39",
  "year": "2016 Set 1",
  "qno": 39,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Let G be a complete undirected graph on 4 vertices, with 6 edges of weights 1, 2, 3, 4, 5 and 6. The maximum possible weight that a minimum weight spanning tree of G can have is ______.",
  "exp": "The MST always takes edges 1 and 2. To make it heavy, place 1, 2 and 3 in a triangle, so 3 is rejected and the third edge is 4: 1 + 2 + 4 = **7**.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2016set1-q40",
  "year": "2016 Set 1",
  "qno": 40,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "G = (V, E) is an undirected simple graph with distinct edge weights, and e is a particular edge. Which statements about the MSTs of G are TRUE?\nI. If e is the lightest edge of some cycle in G, then every MST of G includes e\nII. If e is the heaviest edge of some cycle in G, then every MST of G excludes e",
  "exp": "II is the cycle property. I is false: being the lightest on one cycle doesn't make e the lightest across some cut, e.g. if it is the heaviest edge of another cycle.",
  "options": [
   "I only",
   "II only",
   "both I and II",
   "neither I nor II"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q41",
  "year": "2016 Set 1",
  "qno": 41,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Q is a queue containing sixteen numbers and S is an empty stack. Head(Q) returns the head of Q without removing it, and Top(S) returns the top of S without removing it. Consider:\n```\nwhile Q is not Empty do\n    if S is Empty OR Top(S) ≤ Head(Q) then\n        x := Dequeue(Q);\n        Push(S, x);\n    else\n        x := Pop(S);\n        Enqueue(Q, x);\n    end\nend\n```\nThe maximum possible number of iterations of the while loop is ______.",
  "exp": "The loop sorts the numbers into the stack. In the worst case (e.g. increasing order in the queue) elements cycle back and forth, and the iteration count reaches $n^2 = 16^2 = 256$.",
  "answer": [
   256,
   256
  ]
 },
 {
  "id": "2016set1-q42",
  "year": "2016 Set 1",
  "qno": 42,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the grammars:\n$G_1$: $S \\to aS \\mid B$, $B \\to b \\mid bB$\n$G_2$: $S \\to aA \\mid bB$, $A \\to aA \\mid B \\mid \\varepsilon$, $B \\to bB \\mid \\varepsilon$\nWhich pair of languages is generated by $G_1$ and $G_2$, respectively?",
  "exp": "$G_1$ gives any number of a's followed by at least one b. $G_2$ must start with a or b, then give $a^*b^*$, so it produces any $a^mb^n$ except the empty string.",
  "options": [
   "$\\{a^mb^n \\mid m > 0 \\text{ or } n > 0\\}$ and $\\{a^mb^n \\mid m > 0 \\text{ and } n > 0\\}$",
   "$\\{a^mb^n \\mid m > 0 \\text{ and } n > 0\\}$ and $\\{a^mb^n \\mid m > 0 \\text{ or } n \\ge 0\\}$",
   "$\\{a^mb^n \\mid m \\ge 0 \\text{ or } n > 0\\}$ and $\\{a^mb^n \\mid m > 0 \\text{ and } n > 0\\}$",
   "$\\{a^mb^n \\mid m \\ge 0 \\text{ and } n > 0\\}$ and $\\{a^mb^n \\mid m > 0 \\text{ or } n > 0\\}$"
  ],
  "answer": 3
 },
 {
  "id": "2016set1-q44",
  "year": "2016 Set 1",
  "qno": 44,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Let X be a recursive language and Y be recursively enumerable but not recursive. W and Z are languages such that Y reduces to W, and Z reduces to X (many-one reductions). Which one of the following statements is TRUE?",
  "exp": "Z reduces to a recursive language, so Z is recursive. The official key says (C), that W is not RE. Strictly, Y ≤ W only proves W is not recursive, and W could still be RE (e.g. W = Y), which makes (A) defensible. This question is widely disputed, so both are accepted here.",
  "options": [
   "W can be recursively enumerable and Z is recursive.",
   "W can be recursive and Z is recursively enumerable.",
   "W is not recursively enumerable and Z is recursive.",
   "W is not recursively enumerable and Z is not recursive."
  ],
  "answer": 2,
  "alt": [
   [
    0
   ]
  ]
 },
 {
  "id": "2016set1-q45",
  "year": "2016 Set 1",
  "qno": 45,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Three operators in some language have these attributes:\n\n| Operator | Precedence | Associativity | Arity |\n|---|---|---|---|\n| + | High | Left | Binary |\n| − | Medium | Right | Binary |\n| ∗ | Low | Left | Binary |\n\nThe value of the expression 2 − 5 + 1 − 7 ∗ 3 in this language is ______.",
  "exp": "Group + first: 2 − (5 + 1) − 7 ∗ 3. − is right-associative: 2 − (6 − 7) = 3. Then ∗ last: 3 ∗ 3 = **9**.",
  "answer": [
   9,
   9
  ]
 },
 {
  "id": "2016set1-q46",
  "year": "2016 Set 1",
  "qno": 46,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the SDTS with non-terminals {S, A} and terminals {a, b}:\n$S \\to aA$ { print 1 }\n$S \\to a$ { print 2 }\n$A \\to Sb$ { print 3 }\nUsing this SDTS, the output printed by a bottom-up parser for the input `aab` is:",
  "exp": "The reductions happen in this order: $S \\to a$ (2), then $A \\to Sb$ (3), then $S \\to aA$ (1). Output: 2 3 1.",
  "options": [
   "1 3 2",
   "2 2 3",
   "2 3 1",
   "syntax error"
  ],
  "answer": 2
 },
 {
  "id": "2016set1-q47",
  "year": "2016 Set 1",
  "qno": 47,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A computer has 40-bit virtual addressing and a page size of sixteen kilobytes. With a one-level page table per process and 48 bits per page table entry, the size of the per-process page table is ______ megabytes.",
  "exp": "Pages $= 2^{40}/2^{14} = 2^{26}$, and each entry is 6 bytes. $2^{26} \\times 6 = 384$ MB.",
  "answer": [
   384,
   384
  ]
 },
 {
  "id": "2016set1-q48",
  "year": "2016 Set 1",
  "qno": 48,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A disk queue has requests for cylinders 47, 38, 121, 191, 87, 11, 92, 10. C-LOOK scheduling is used, and the head is at cylinder 63, moving towards larger cylinder numbers. Cylinders are numbered 0–199. The total head movement (in cylinders) is ______.",
  "exp": "Moving up: 63 → 87 → 92 → 121 → 191 (128). Jump back to the lowest request, 10 (181). Then 10 → 11 → 38 → 47 (37). Total **346**.",
  "answer": [
   346,
   346
  ]
 },
 {
  "id": "2016set1-q49",
  "year": "2016 Set 1",
  "qno": 49,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A system has ten physical page frames and the access sequence $a_1, a_2, \\dots, a_{20}, a_1, a_2, \\dots, a_{20}$, where each $a_i$ is a distinct page. The difference in the number of page faults between last-in-first-out replacement and optimal replacement is ______.",
  "exp": "- **LIFO:** a1–a9 stay put, and the last frame keeps being replaced. First pass: 20 faults. Second pass: a1–a9 hit, then a10–a20 fault (11). Total 31.\n- **Optimal:** 20 faults in the first pass, and 10 in the second (it can keep 10 useful pages). Total 30.\n\nDifference **1**.",
  "answer": [
   1,
   1
  ]
 },
 {
  "id": "2016set1-q50",
  "year": "2016 Set 1",
  "qno": 50,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider this solution for the critical section problem with n processes P0 … Pn−1. pmax returns an integer not smaller than any of its arguments, and every t[i] starts at 0.\n```\ndo {\n  c[i]=1; t[i] = pmax(t[0],...,t[n-1])+1; c[i]=0;\n  for every j != i in {0,...,n-1} {\n     while (c[j]);\n     while (t[j] != 0 && t[j] <= t[i]);\n  }\n  Critical Section;\n  t[i]=0;\n  Remainder Section;\n} while (true);\n```\nWhich one of the following is TRUE?",
  "exp": "This is like the bakery algorithm, but ties aren't broken by process id: with `<=`, two processes holding equal tickets wait for each other forever. Mutual exclusion still holds, but deadlock is possible, so progress and bounded waiting fail.",
  "options": [
   "At most one process can be in the critical section at any time",
   "The bounded wait condition is satisfied",
   "The progress condition is satisfied",
   "It cannot cause a deadlock"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q51",
  "year": "2016 Set 1",
  "qno": 51,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider this two phase locking protocol. A transaction T accesses objects {O1, …, Ok} as follows:\nStep 1. T acquires exclusive locks on O1, …, Ok in increasing order of their addresses.\nStep 2. The required operations are performed.\nStep 3. All locks are released.\nThis protocol will",
  "exp": "All locks are taken before any are released (2PL), which gives serializability. Taking locks in a fixed global order prevents circular wait, so there is no deadlock.",
  "options": [
   "guarantee serializability and deadlock-freedom",
   "guarantee neither serializability nor deadlock-freedom",
   "guarantee serializability but not deadlock-freedom",
   "guarantee deadlock-freedom but not serializability"
  ],
  "answer": 0
 },
 {
  "id": "2016set1-q52",
  "year": "2016 Set 1",
  "qno": 52,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "B wants to send a digitally signed message m to A. Let $K_x^-$ and $K_x^+$ be the private and public keys of x (x = A, B), $K_x(m)$ the encryption of m with key $K_x$, and $H(m)$ the message digest. Which is the CORRECT way of sending m with the digital signature to A?",
  "exp": "The signer encrypts the digest with their own private key. A then verifies it with B's public key.",
  "options": [
   "$\\{m, K_B^+(H(m))\\}$",
   "$\\{m, K_B^-(H(m))\\}$",
   "$\\{m, K_A^-(H(m))\\}$",
   "$\\{m, K_A^+(m)\\}$"
  ],
  "answer": 1
 },
 {
  "id": "2016set1-q53",
  "year": "2016 Set 1",
  "qno": 53,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "An IP datagram of size 1000 bytes arrives at a router, which must forward it on a link with MTU 100 bytes. The IP header is 20 bytes. The number of fragments the datagram will be divided into is ______.",
  "exp": "The data is 980 bytes. Each fragment carries at most 80 bytes (≤ 100 − 20 and a multiple of 8). 980 / 80 = 12.25, so **13** fragments.",
  "answer": [
   13,
   13
  ]
 },
 {
  "id": "2016set1-q54",
  "year": "2016 Set 1",
  "qno": 54,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A host uses the token bucket algorithm. The bucket has a capacity of 1 megabyte and the maximum output rate is 20 MB/s. Tokens arrive at a rate that sustains 10 MB/s. The bucket is currently full and the machine needs to send 12 MB. The minimum time required to transmit the data is ______ seconds.",
  "exp": "A burst at 20 MB/s lasts until the bucket empties: 1 + 10t = 20t gives t = 0.1 s, sending 2 MB. The other 10 MB go at 10 MB/s, taking 1 s. Total **1.1 s**.",
  "answer": [
   1.1,
   1.1
  ]
 },
 {
  "id": "2016set1-q55",
  "year": "2016 Set 1",
  "qno": 55,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A sender uses Stop-and-Wait ARQ. Frames are 1000 bytes and the sender's transmission rate is 80 Kbps. ACKs are 100 bytes and the receiver's transmission rate is 8 Kbps. The one-way propagation delay is 100 ms. Assuming no frame is lost, the sender throughput is ______ bytes/second.",
  "exp": "Frame: 8000 / 80000 = 0.1 s. ACK: 800 / 8000 = 0.1 s. Propagation both ways: 0.2 s. The cycle is 0.4 s per 1000 bytes, which is **2500 B/s**.",
  "answer": [
   2500,
   2500
  ]
 },
 {
  "id": "2016set2-qGA1",
  "year": "2016 Set 2",
  "qno": "GA1",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "The man who is now Municipal Commissioner worked as ____________________.",
  "exp": "He was one of several guards (*a* security guard) at a particular university (*the* university).",
  "options": [
   "the security guard at a university",
   "a security guard at the university",
   "a security guard at university",
   "the security guard at the university"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-qGA2",
  "year": "2016 Set 2",
  "qno": "GA2",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Nobody knows how the Indian cricket team is going to *cope with* the difficult and seamer-friendly wickets in Australia. Choose the option closest in meaning to *cope with*.",
  "exp": "*Cope with* means to manage or tolerate something difficult, which is *put up with*.",
  "options": [
   "put up with",
   "put in with",
   "put down to",
   "put up against"
  ],
  "answer": 0
 },
 {
  "id": "2016set2-qGA3",
  "year": "2016 Set 2",
  "qno": "GA3",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Find the odd one in the following group of words: mock, deride, praise, jeer",
  "exp": "All the others mean to ridicule. *Praise* is the opposite.",
  "options": [
   "mock",
   "deride",
   "praise",
   "jeer"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-qGA4",
  "year": "2016 Set 2",
  "qno": "GA4",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Pick the odd one from the following options.",
  "exp": "In A, B and C the letter positions follow −2, +3, −2, +3 (e.g. C, A, D, B, E). ONPMQ goes −1, +2, −3, +4.",
  "options": [
   "CADBE",
   "JHKIL",
   "XVYWZ",
   "ONPMQ"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-qGA5",
  "year": "2016 Set 2",
  "qno": "GA5",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "In a quadratic function, the product of the roots (α, β) is 4. Find the value of $\\dfrac{\\alpha^n + \\beta^n}{\\alpha^{-n} + \\beta^{-n}}$.",
  "exp": "$\\alpha^{-n} + \\beta^{-n} = \\frac{\\alpha^n + \\beta^n}{(\\alpha\\beta)^n}$, so the ratio is $(\\alpha\\beta)^n = 4^n$.",
  "options": [
   "$n^4$",
   "$4^n$",
   "$2^{2n-1}$",
   "$4^{n-1}$"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-qGA6",
  "year": "2016 Set 2",
  "qno": "GA6",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Among 150 faculty members in an institute, 55 are connected with each other through Facebook and 85 through WhatsApp. 30 faculty members have neither account. The number of faculty members connected only through Facebook is ______________.",
  "exp": "120 people have at least one account, so both = 55 + 85 − 120 = 20. Facebook only = 55 − 20 = **35**.",
  "options": [
   "35",
   "45",
   "65",
   "90"
  ],
  "answer": 0
 },
 {
  "id": "2016set2-qGA7",
  "year": "2016 Set 2",
  "qno": "GA7",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "Computers were invented for performing only high-end useful computations. However, it is no understatement that they have taken over our world today. The internet, for example, is ubiquitous. Many believe that the internet itself is an unintended consequence of the original invention. With the advent of mobile computing on our phones, a whole new dimension is now enabled. One is left wondering if all these developments are good or, more importantly, required.\n\nWhich statement(s) can be logically inferred?\n(i) The author believes that computers are not good for us.\n(ii) Mobile computers and the internet are both intended inventions",
  "exp": "The author only wonders whether these developments are good; no verdict is given. And the passage calls the internet *unintended*, which contradicts (ii).",
  "options": [
   "(i) only",
   "(ii) only",
   "both (i) and (ii)",
   "neither (i) nor (ii)"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-qGA8",
  "year": "2016 Set 2",
  "qno": "GA8",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "All hill-stations have a lake. Ooty has two lakes. Which statement(s) can be logically inferred?\n(i) Ooty is not a hill-station.\n(ii) No hill-station can have more than one lake.",
  "exp": "*Have a lake* means at least one, so two lakes is consistent with being a hill-station. Neither inference follows.",
  "options": [
   "(i) only",
   "(ii) only",
   "both (i) and (ii)",
   "neither (i) nor (ii)"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-qGA9",
  "year": "2016 Set 2",
  "qno": "GA9",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 2,
  "q": "In a 2 × 4 rectangular grid (2 rows, 4 columns of rectangular cells), how many rectangles can be observed?",
  "exp": "A rectangle is fixed by choosing 2 of the 3 horizontal lines and 2 of the 5 vertical lines: $\\binom32\\binom52 = 3 \\times 10 = 30$.",
  "options": [
   "21",
   "27",
   "30",
   "36"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q1",
  "year": "2016 Set 2",
  "qno": 1,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Consider the expressions: (i) false (ii) Q (iii) true (iv) $P \\vee Q$ (v) $\\lnot Q \\vee P$.\nThe number of these expressions that are logically implied by $P \\wedge (P \\Rightarrow Q)$ is ______.",
  "exp": "$P \\wedge (P \\Rightarrow Q)$ means both P and Q are true. Then Q, true, $P \\vee Q$ and $\\lnot Q \\vee P$ all hold. Only *false* doesn't: **4**.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2016set2-q2",
  "year": "2016 Set 2",
  "qno": 2,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let f(x) be a polynomial and g(x) = f′(x) its derivative. If the degree of $f(x) + f(-x)$ is 10, then the degree of $g(x) - g(-x)$ is ______.",
  "exp": "Differentiate: $\\frac{d}{dx}[f(x) + f(-x)] = g(x) - g(-x)$. Differentiating a degree-10 polynomial gives degree **9**.",
  "answer": [
   9,
   9
  ]
 },
 {
  "id": "2016set2-q3",
  "year": "2016 Set 2",
  "qno": 3,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "The minimum number of colours that is sufficient to vertex-colour any planar graph is ______.",
  "exp": "By the Four Colour Theorem, 4 colours always suffice, and $K_4$ (which is planar) needs all 4.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2016set2-q4",
  "year": "2016 Set 2",
  "qno": 4,
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider systems of m linear equations in n variables.\nI. If m < n, then all such systems have a solution\nII. If m > n, then none of these systems has a solution\nIII. If m = n, then there exists a system which has a solution\nWhich one is CORRECT?",
  "exp": "Fewer equations can still be inconsistent (x + y = 1, x + y = 2), so I is false. Extra equations can be consistent, so II is false. III is true: the all-zero system always has a solution.",
  "options": [
   "I, II and III are true",
   "Only II and III are true",
   "Only III is true",
   "None of them is true"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q5",
  "year": "2016 Set 2",
  "qno": 5,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "A shop has an equal number of LED bulbs of two types. The probability of a bulb lasting more than 100 hours is 0.7 if it is Type 1 and 0.4 if it is Type 2. The probability that a bulb chosen uniformly at random lasts more than 100 hours is ______.",
  "exp": "0.5 × 0.7 + 0.5 × 0.4 = **0.55**.",
  "answer": [
   0.55,
   0.55
  ]
 },
 {
  "id": "2016set2-q6",
  "year": "2016 Set 2",
  "qno": 6,
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Suppose the eigenvalues of matrix A are 1, 2, 4. The determinant of $(A^{-1})^T$ is ______.",
  "exp": "$\\det A = 8$, so $\\det((A^{-1})^T) = \\det(A^{-1}) = \\frac18 = 0.125$.",
  "answer": [
   0.124,
   0.126
  ]
 },
 {
  "id": "2016set2-q7",
  "year": "2016 Set 2",
  "qno": 7,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "Consider an eight-bit ripple-carry adder computing A + B, where A and B are in 2's complement form. If A is one, the decimal value of B that leads to the longest latency for the sum to stabilize is ______.",
  "exp": "The carry must ripple through all 8 bits. 1 + 11111111 generates a carry at bit 0 that propagates all the way, so B = **−1**.",
  "answer": [
   -1,
   -1
  ]
 },
 {
  "id": "2016set2-q8",
  "year": "2016 Set 2",
  "qno": 8,
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "Let $x_1 \\oplus x_2 \\oplus x_3 \\oplus x_4 = 0$, where the $x_i$ are Boolean and $\\oplus$ is XOR. Which one must always be TRUE?",
  "exp": "From the condition, $x_1 \\oplus x_3 = x_2 \\oplus x_4$. Complementing both inputs of an XOR doesn't change it, so C follows. All-ones satisfies the condition, which breaks A, B and D.",
  "options": [
   "$x_1x_2x_3x_4 = 0$",
   "$x_1x_3 + x_2 = 0$",
   "$\\bar x_1 \\oplus \\bar x_3 = \\bar x_2 \\oplus \\bar x_4$",
   "$x_1 + x_2 + x_3 + x_4 = 0$"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q9",
  "year": "2016 Set 2",
  "qno": 9,
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "Let X be the number of distinct 16-bit integers in 2's complement representation, and Y the number in sign magnitude representation. Then X − Y is ______.",
  "exp": "2's complement has $2^{16}$ distinct values. Sign-magnitude has two encodings of zero, so it has $2^{16} - 1$. Difference **1**.",
  "answer": [
   1,
   1
  ]
 },
 {
  "id": "2016set2-q10",
  "year": "2016 Set 2",
  "qno": 10,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A processor has 40 distinct instructions and 24 general purpose registers. A 32-bit instruction word has an opcode, two register operands and an immediate operand. The number of bits available for the immediate operand field is ______.",
  "exp": "Opcode: ⌈log₂40⌉ = 6 bits. Each register: ⌈log₂24⌉ = 5 bits. 32 − 6 − 10 = **16**.",
  "answer": [
   16,
   16
  ]
 },
 {
  "id": "2016set2-q11",
  "year": "2016 Set 2",
  "qno": 11,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 1,
  "q": "BFS is started on a binary tree from the root vertex. A vertex t is at distance four from the root. If t is the n-th vertex in this BFS traversal, the maximum possible value of n is ______.",
  "exp": "At most 1 + 2 + 4 + 8 = 15 vertices come before level 4, and level 4 can hold 16. If t is the last of those, n = 15 + 16 = **31**.",
  "answer": [
   31,
   31
  ]
 },
 {
  "id": "2016set2-q12",
  "year": "2016 Set 2",
  "qno": 12,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "The value printed by the following program is ______.\n```c\nvoid f(int* p, int m){\n    m = m + 5;\n    *p = *p + m;\n    return;\n}\nvoid main(){\n    int i=5, j=10;\n    f(&i, j);\n    printf(\"%d\", i+j);\n}\n```",
  "exp": "m is a copy: 10 + 5 = 15. Then i becomes 5 + 15 = 20, and j is still 10. 20 + 10 = **30**.",
  "answer": [
   30,
   30
  ]
 },
 {
  "id": "2016set2-q13",
  "year": "2016 Set 2",
  "qno": 13,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "The algorithms sort in ascending order. If the input is already in ascending order, which are TRUE?\nI. Quicksort runs in Θ(n²) time\nII. Bubblesort runs in Θ(n²) time\nIII. Mergesort runs in Θ(n) time\nIV. Insertion sort runs in Θ(n) time",
  "exp": "Quicksort with an end pivot hits its worst case on sorted input. Insertion sort makes one comparison per element. Bubble sort with an early-exit check is Θ(n), and merge sort is always Θ(n log n).",
  "options": [
   "I and II only",
   "I and III only",
   "II and IV only",
   "I and IV only"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-q14",
  "year": "2016 Set 2",
  "qno": 14,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "The Floyd-Warshall algorithm for all-pair shortest paths computation is based on",
  "exp": "It fills a table $d_k[i][j]$ using shortest paths through vertices $1..k$, reusing $d_{k-1}$. That is dynamic programming.",
  "options": [
   "Greedy paradigm.",
   "Divide-and-Conquer paradigm.",
   "Dynamic Programming paradigm.",
   "neither Greedy nor Divide-and-Conquer nor Dynamic Programming paradigm."
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q15",
  "year": "2016 Set 2",
  "qno": 15,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 1,
  "q": "N items are stored in a sorted doubly linked list. For delete and decrease-key, a pointer to the record is provided. An algorithm performs Θ(N) delete, O(log N) insert, O(log N) find and Θ(N) decrease-key operations. What is the time complexity of all these operations put together?",
  "exp": "Delete with a pointer is O(1), so N deletes cost O(N). Decrease-key must move the node to keep the list sorted, up to O(N) each, giving O(N²). Insert and find each cost O(N) per operation, done O(log N) times. Total O(N²).",
  "options": [
   "$O(\\log^2 N)$",
   "$O(N)$",
   "$O(N^2)$",
   "$\\Theta(N^2\\log N)$"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q16",
  "year": "2016 Set 2",
  "qno": 16,
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 1,
  "q": "The number of states in the minimum sized DFA that accepts the language of $(0 + 1)^*(0 + 1)(0 + 1)^*$ is ______.",
  "exp": "The expression means non-empty strings. One start (reject) state and one accept state that loops on everything: **2**.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2016set2-q17",
  "year": "2016 Set 2",
  "qno": 17,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "$L_1$ is defined by $S_1 \\to aS_1b \\mid \\varepsilon$ and $L_2$ by $S_2 \\to abS_2 \\mid \\varepsilon$.\nP: $L_1$ is regular. Q: $L_2$ is regular.\nWhich one is TRUE?",
  "exp": "$L_1 = \\{a^nb^n\\}$ is not regular. $L_2 = (ab)^*$ is regular.",
  "options": [
   "Both P and Q are true",
   "P is true and Q is false",
   "P is false and Q is true",
   "Both P and Q are false"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q18",
  "year": "2016 Set 2",
  "qno": 18,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "L1: Regular, L2: Context-free, L3: Recursive, L4: Recursively enumerable. Which are TRUE?\nI. L3 ∪ L4 is recursively enumerable\nII. L2 ∪ L3 is recursive\nIII. L1* ∩ L2 is context-free\nIV. L1 ∪ L2 is context-free",
  "exp": "I: recursive ⊆ RE, and RE is closed under union. II: CFL ⊆ recursive, and recursive is closed under union. III: regular ∩ CFL is CF. (IV is also true, since a union of CFLs is CF, but no option lists all four, so the official key gives D.)",
  "options": [
   "I only",
   "I and III only",
   "I and IV only",
   "I, II and III only"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-q19",
  "year": "2016 Set 2",
  "qno": 19,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Match the following:\n(P) Lexical analysis (Q) Top down parsing (R) Semantic analysis (S) Runtime environments\n(i) Leftmost derivation (ii) Type checking (iii) Regular expressions (iv) Activation records",
  "exp": "Lexing uses regular expressions, top-down parsing builds leftmost derivations, semantic analysis does type checking, and runtime environments use activation records.",
  "options": [
   "P↔i, Q↔ii, R↔iv, S↔iii",
   "P↔iii, Q↔i, R↔ii, S↔iv",
   "P↔ii, Q↔iii, R↔i, S↔iv",
   "P↔iv, Q↔i, R↔ii, S↔iii"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q20",
  "year": "2016 Set 2",
  "qno": 20,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 1,
  "q": "In which page replacement algorithm is it possible for the page fault rate to increase even when the number of allocated frames increases?",
  "exp": "This is Belady's anomaly, which FIFO can show. LRU and OPT are stack algorithms, so they can't.",
  "options": [
   "LRU (Least Recently Used)",
   "OPT (Optimal Page Replacement)",
   "MRU (Most Recently Used)",
   "FIFO (First In First Out)"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-q21",
  "year": "2016 Set 2",
  "qno": 21,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "B+ Trees are considered BALANCED because",
  "exp": "In a B+ tree every leaf is at the same depth.",
  "options": [
   "the lengths of the paths from the root to all leaf nodes are all equal.",
   "the lengths of the paths from the root to all leaf nodes differ from each other by at most 1.",
   "the number of children of any two non-leaf sibling nodes differ by at most 1.",
   "the number of records in any two leaf nodes differ by at most 1."
  ],
  "answer": 0
 },
 {
  "id": "2016set2-q22",
  "year": "2016 Set 2",
  "qno": 22,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "A schedule S involves transactions T1, …, Tn. Its precedence graph has transactions as vertices and conflicts as edges. If S is serializable, which ordering of the vertices is guaranteed to yield an equivalent serial schedule?",
  "exp": "The graph is acyclic, and a topological order respects every conflict edge.",
  "options": [
   "Topological order",
   "Depth-first order",
   "Breadth-first order",
   "Ascending order of transaction indices"
  ],
  "answer": 0
 },
 {
  "id": "2016set2-q23",
  "year": "2016 Set 2",
  "qno": 23,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Anarkali digitally signs a message and sends it to Salim. Verification of the signature by Salim requires",
  "exp": "She signs with her private key, so anyone, including Salim, checks it with her public key.",
  "options": [
   "Anarkali's public key.",
   "Salim's public key.",
   "Salim's private key.",
   "Anarkali's private key."
  ],
  "answer": 0
 },
 {
  "id": "2016set2-q24",
  "year": "2016 Set 2",
  "qno": 24,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "In an Ethernet local area network, which one of the following statements is TRUE?",
  "exp": "Random backoff from a growing range spreads retransmissions out. Stations keep sensing while sending, stop on collision, and send a jam signal to announce the collision (not for padding).",
  "options": [
   "A station stops to sense the channel once it starts transmitting a frame.",
   "The purpose of the jamming signal is to pad the frames that are smaller than the minimum frame size.",
   "A station continues to transmit the packet even after the collision is detected.",
   "The exponential backoff mechanism reduces the probability of collision on retransmissions."
  ],
  "answer": 3
 },
 {
  "id": "2016set2-q25",
  "year": "2016 Set 2",
  "qno": 25,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "Identify the correct sequence in which these packets are sent by a host when a browser requests a webpage from a remote server, assuming the host has just been restarted.",
  "exp": "First resolve the name (DNS), then open a TCP connection (SYN), then send the HTTP request.",
  "options": [
   "HTTP GET request, DNS query, TCP SYN",
   "DNS query, HTTP GET request, TCP SYN",
   "DNS query, TCP SYN, HTTP GET request",
   "TCP SYN, DNS query, HTTP GET request"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q26",
  "year": "2016 Set 2",
  "qno": 26,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "A binary relation R on N × N is defined by (a, b) R (c, d) if a ≤ c or b ≤ d. P: R is reflexive. Q: R is transitive. Which statement is TRUE?",
  "exp": "Reflexive: a ≤ a. Not transitive: (5,5) R (1,6) since 5 ≤ 6, and (1,6) R (2,1) since 1 ≤ 2, but (5,5) is not related to (2,1).",
  "options": [
   "Both P and Q are true.",
   "P is true and Q is false.",
   "P is false and Q is true.",
   "Both P and Q are false."
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q27",
  "year": "2016 Set 2",
  "qno": 27,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following well-formed formulae in predicate calculus is NOT valid?",
  "exp": "Let p = even and q = odd over the integers. Every number is even or odd, but neither \"all even\" nor \"all odd\" holds.",
  "options": [
   "$(\\forall x\\,p(x) \\Rightarrow \\forall x\\,q(x)) \\Rightarrow (\\exists x\\,\\lnot p(x) \\vee \\forall x\\,q(x))$",
   "$(\\exists x\\,p(x) \\vee \\exists x\\,q(x)) \\Rightarrow \\exists x\\,(p(x) \\vee q(x))$",
   "$\\exists x\\,(p(x) \\wedge q(x)) \\Rightarrow (\\exists x\\,p(x) \\wedge \\exists x\\,q(x))$",
   "$\\forall x\\,(p(x) \\vee q(x)) \\Rightarrow (\\forall x\\,p(x) \\vee \\forall x\\,q(x))$"
  ],
  "answer": 3
 },
 {
  "id": "2016set2-q28",
  "year": "2016 Set 2",
  "qno": 28,
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 2,
  "q": "U is a set of 23 compounds. A subset S of 9 compounds each react with exactly 3 compounds of U. Which statement is ALWAYS TRUE?\nI. Each compound in U \\ S reacts with an odd number of compounds.\nII. At least one compound in U \\ S reacts with an odd number of compounds.\nIII. Each compound in U \\ S reacts with an even number of compounds.",
  "exp": "Treat reactions as edges. The degrees must sum to an even number. S contributes 9 × 3 = 27, which is odd, so the rest must also sum to an odd number. That forces at least one odd degree in U \\ S.",
  "options": [
   "Only I",
   "Only II",
   "Only III",
   "None"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q29",
  "year": "2016 Set 2",
  "qno": 29,
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "The value of $13^{99} \\bmod 17$, in the range 0 to 16, is ______.",
  "exp": "$13 \\equiv -4$ and $(-4)^2 = 16 \\equiv -1$, so $(-4)^4 \\equiv 1$. $99 = 4 \\cdot 24 + 3$, so the result is $(-4)^3 = -64 \\equiv 4$.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2016set2-q30",
  "year": "2016 Set 2",
  "qno": 30,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "Functions F and G take 5 ns and 3 ns on units $U_F$ and $U_G$. There are two instances of each unit. Computing $F(G(X_i))$ for $1 \\le i \\le 10$, ignoring all other delays, takes a minimum of ______ nanoseconds.",
  "exp": "F is the bottleneck: 10 items on 2 F-units take 5 rounds × 5 ns = 25 ns. F can't start until the first G finishes at 3 ns, and G (3 ns per pair) always stays ahead. Total 3 + 25 = **28** ns.",
  "answer": [
   28,
   28
  ]
 },
 {
  "id": "2016set2-q31",
  "year": "2016 Set 2",
  "qno": 31,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A processor has 64 registers and 12 instructions. Each instruction has an opcode, two source register fields, one destination register field and a twelve-bit immediate value, and must be stored byte-aligned. A program of 100 instructions consumes ______ bytes of memory for its text.",
  "exp": "4 (opcode) + 3 × 6 (registers) + 12 (immediate) = 34 bits, rounded up to 5 bytes. 100 × 5 = **500**.",
  "answer": [
   500,
   500
  ]
 },
 {
  "id": "2016set2-q32",
  "year": "2016 Set 2",
  "qno": 32,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "The physical address on a machine is 40 bits wide. The width of the tag field in a 512 KB 8-way set associative cache is ______ bits.",
  "exp": "Index + offset address one way: $512\\text{ KB}/8 = 64\\text{ KB} = 2^{16}$. Tag $= 40 - 16 = 24$.",
  "answer": [
   24,
   24
  ]
 },
 {
  "id": "2016set2-q33",
  "year": "2016 Set 2",
  "qno": 33,
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A 3 GHz processor has a three-stage pipeline with stage latencies $\\tau_1 = \\frac{3\\tau_2}{4} = 2\\tau_3$. If the longest stage is split into two stages of equal latency, the new frequency is ______ GHz (ignoring pipeline register delays).",
  "exp": "Let $\\tau_1 = 6$. Then $\\tau_2 = 8$ (the longest, which sets 3 GHz) and $\\tau_3 = 3$. Splitting $\\tau_2$ into 4 + 4 makes $\\tau_1 = 6$ the longest. Frequency $= 3 \\times \\frac86 = 4$ GHz.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "2016set2-q34",
  "year": "2016 Set 2",
  "qno": 34,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "A complete binary min-heap contains each integer in [1, 1023] exactly once. The root is at depth 0. The maximum depth at which integer 9 can appear is ______.",
  "exp": "Every ancestor of 9 must be smaller than 9, and only 1–8 are. A chain 1 → 2 → … → 8 → 9 puts 9 at depth **8**.",
  "answer": [
   8,
   8
  ]
 },
 {
  "id": "2016set2-q35",
  "year": "2016 Set 2",
  "qno": 35,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "The following function computes $X^Y$ for positive integers X and Y.\n```c\nint exp(int X, int Y) {\n    int res = 1, a = X, b = Y;\n    while ( b != 0 ){\n        if ( b%2 == 0) { a = a*a; b = b/2; }\n        else { res = res*a; b = b-1; }\n    }\n    return res;\n}\n```\nWhich condition is TRUE before every iteration of the loop?",
  "exp": "At the start, $res = 1$ and $a^b = X^Y$. Squaring a while halving b keeps $a^b$ the same, and moving one factor of a into res keeps $res \\cdot a^b$ the same. When b = 0, res holds $X^Y$.",
  "options": [
   "$X^Y = a^b$",
   "$(res \\cdot a)^Y = (res \\cdot X)^b$",
   "$X^Y = res \\cdot a^b$",
   "$X^Y = (res \\cdot a)^b$"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q36",
  "year": "2016 Set 2",
  "qno": 36,
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "New-order traversal: visit the root, then the right subtree in New-order, then the left subtree in New-order. The New-order traversal of the expression tree for the reverse polish expression `3 4 * 5 - 2 ^ 6 7 * 1 + -` is:",
  "exp": "The tree is (((3*4) − 5) ^ 2) − ((6*7) + 1). Root, then right, then left gives: −, then + 1 * 7 6, then ^ 2 − 5 * 4 3.",
  "options": [
   "+ - 1 6 7 * 2 ^ 5 - 3 4 *",
   "- + 1 * 6 7 ^ 2 - 5 * 3 4",
   "- + 1 * 7 6 ^ 2 - 5 * 4 3",
   "1 7 6 * + 2 5 4 3 * - ^ -"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q37",
  "year": "2016 Set 2",
  "qno": 37,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the following program (max(x, y) returns the larger value):\n```c\nint f(int *p, int n)\n{\n    if (n <= 1) return 0;\n    else return max(f(p+1,n-1), p[0]-p[1]);\n}\nint main()\n{\n    int a[] = {3,5,2,6,4};\n    printf(\"%d\", f(a,5));\n}\n```\nThe value printed is ______.",
  "exp": "f is the largest drop between neighbours (and at least 0): 3−5 = −2, 5−2 = 3, 2−6 = −4, 6−4 = 2. The maximum is **3**.",
  "answer": [
   3,
   3
  ]
 },
 {
  "id": "2016set2-q38",
  "year": "2016 Set 2",
  "qno": 38,
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "Matrices A1, A2, A3 and A4 have dimensions 10 × 5, 5 × 20, 20 × 10 and 10 × 5. The minimum number of scalar multiplications to compute A1A2A3A4 is ______.",
  "exp": "Best order A1((A2A3)A4): A2A3 costs 5·20·10 = 1000, then ×A4 costs 5·10·5 = 250, then A1× costs 10·5·5 = 250. Total **1500**.",
  "answer": [
   1500,
   1500
  ]
 },
 {
  "id": "2016set2-q40",
  "year": "2016 Set 2",
  "qno": 40,
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 2,
  "q": "The number of ways in which 1, 2, 3, 4, 5, 6, 7 can be inserted into an empty binary search tree so that the resulting tree has height 6 (a single node has height 0) is ______.",
  "exp": "Height 6 with 7 nodes means a chain. Each insertion must take the current minimum or maximum of the remaining values (2 choices), except the last: $2^6 = 64$.",
  "answer": [
   64,
   64
  ]
 },
 {
  "id": "2016set2-q41",
  "year": "2016 Set 2",
  "qno": 41,
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 2,
  "q": "In an adjacency list representation of an undirected simple graph G = (V, E), each edge (u, v) has two entries: [v] in u's list and [u] in v's list, called twins. A twin pointer points from an entry to its twin. If |E| = m and |V| = n, and memory is not a constraint, what is the time complexity of the most efficient algorithm to set every twin pointer?",
  "exp": "Use an n × n table (memory is free) or a hash map: walk all entries once to record where each (u, v) entry is, then walk again to link twins. That is linear in the size of the lists.",
  "options": [
   "$\\Theta(n^2)$",
   "$\\Theta(n + m)$",
   "$\\Theta(m^2)$",
   "$\\Theta(n^4)$"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q42",
  "year": "2016 Set 2",
  "qno": 42,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the statements:\nI. If all states of an NFA are accepting states then the language accepted by the NFA is Σ*.\nII. There exists a regular language A such that for all languages B, A ∩ B is regular.\nWhich one is CORRECT?",
  "exp": "II is true: take A = ∅, since ∅ ∩ B = ∅ is regular. I is false: an NFA can get stuck when a state has no transition on a symbol, so some strings are rejected even if every state is accepting.",
  "options": [
   "Only I is true",
   "Only II is true",
   "Both I and II are true",
   "Both I and II are false"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q43",
  "year": "2016 Set 2",
  "qno": 43,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider $L_1 = \\{a^nb^mc^{n+m} : m, n \\ge 1\\}$ and $L_2 = \\{a^nb^nc^{2n} : n \\ge 1\\}$. Which one is TRUE?",
  "exp": "$L_1$: push for each a and b, pop for each c. $L_2$ needs a = b and c = 2a at the same time, which is like $a^nb^nc^n$, so it is not CF.",
  "options": [
   "Both $L_1$ and $L_2$ are context-free.",
   "$L_1$ is context-free while $L_2$ is not context-free.",
   "$L_2$ is context-free while $L_1$ is not context-free.",
   "Neither $L_1$ nor $L_2$ is context-free."
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q44",
  "year": "2016 Set 2",
  "qno": 44,
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider $L_1$ = {⟨M⟩ | M takes at least 2016 steps on some input}, $L_2$ = {⟨M⟩ | M takes at least 2016 steps on all inputs}, and $L_3$ = {⟨M⟩ | M accepts ε}. Which one is TRUE?",
  "exp": "For $L_1$ and $L_2$, only inputs up to length 2016 matter (2016 steps can't read further), so simulate 2016 steps on each of those finitely many inputs. That makes both recursive. \\\"M accepts ε\\\" is undecidable by Rice's theorem.",
  "options": [
   "$L_1$ is recursive and $L_2, L_3$ are not recursive",
   "$L_2$ is recursive and $L_1, L_3$ are not recursive",
   "$L_1, L_2$ are recursive and $L_3$ is not recursive",
   "$L_1, L_2, L_3$ are recursive"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q45",
  "year": "2016 Set 2",
  "qno": 45,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Which one of the following grammars is free from left recursion?",
  "exp": "A has immediate left recursion ($A \\to Aa$). C has $S \\Rightarrow Aa \\Rightarrow Sca$. D has $A \\Rightarrow Bd \\Rightarrow Aed$. B has no such cycle.",
  "options": [
   "$S \\to AB$; $A \\to Aa \\mid b$; $B \\to c$",
   "$S \\to Ab \\mid Bb \\mid c$; $A \\to Bd \\mid \\varepsilon$; $B \\to e$",
   "$S \\to Aa \\mid B$; $A \\to Bb \\mid Sc \\mid \\varepsilon$; $B \\to d$",
   "$S \\to Aa \\mid Bb \\mid c$; $A \\to Bd \\mid \\varepsilon$; $B \\to Ae \\mid \\varepsilon$"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q46",
  "year": "2016 Set 2",
  "qno": 46,
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 2,
  "q": "Two grammars try to generate a single C-like array declaration with at least one dimension, e.g. `int a[10][3];`. Start symbol D; terminals int ; id [ ] num.\nG1: D → int L; L → id [E; E → num]; E → num] [E\nG2: D → int L; L → id E; E → E[num]; E → [num]\nWhich grammars generate the declarations correctly?",
  "exp": "G1 builds `[num]` blocks left to right: id [ num ] [ num ] … . G2 builds them by left recursion: E → E[num]. Both give id followed by one or more [num].",
  "options": [
   "Both G1 and G2",
   "Only G1",
   "Only G2",
   "Neither G1 nor G2"
  ],
  "answer": 0
 },
 {
  "id": "2016set2-q47",
  "year": "2016 Set 2",
  "qno": 47,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Processes are scheduled with preemptive shortest remaining-time first:\n\n| Process | Arrival | Burst |\n|---|---|---|\n| P1 | 0 | 10 |\n| P2 | 3 | 6 |\n| P3 | 7 | 1 |\n| P4 | 8 | 3 |\n\nThe average turnaround time is ______ ms.",
  "exp": "Timeline: P1 0–3, P2 3–7, P3 7–8, P2 8–10, P4 10–13, P1 13–20. Turnarounds: P1 20, P2 7, P3 1, P4 5. Average 33 / 4 = **8.25**.",
  "answer": [
   8.2,
   8.3
  ]
 },
 {
  "id": "2016set2-q48",
  "year": "2016 Set 2",
  "qno": 48,
  "subject": "Operating Systems",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the two-process synchronization solution (turn initialized to 0):\n```\nProcess 0                     Process 1\nEntry: loop while (turn == 1);   Entry: loop while (turn == 0);\n(critical section)            (critical section)\nExit: turn = 1;               Exit: turn = 0;\n```\nWhich one is TRUE?",
  "exp": "The processes must strictly alternate. If P0 wants to enter twice while P1 doesn't want to enter at all, P0 is blocked anyway, which violates progress.",
  "options": [
   "This is a correct two-process synchronization solution.",
   "This solution violates mutual exclusion requirement.",
   "This solution violates progress requirement.",
   "This solution violates bounded wait requirement."
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q49",
  "year": "2016 Set 2",
  "qno": 49,
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "A non-negative counting semaphore S has P(S) decrementing and V(S) incrementing it. During an execution, 20 P(S) and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is ______.",
  "exp": "If S₀ + 12 ≥ 20, every P can eventually succeed. So some P stays blocked when S₀ + 12 < 20, i.e. S₀ ≤ **7**.",
  "answer": [
   7,
   7
  ]
 },
 {
  "id": "2016set2-q51",
  "year": "2016 Set 2",
  "qno": 51,
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "Consider the schedule S = r2(X); r1(X); r2(Y); w1(X); r1(Y); w2(X); a1; a2, where ri/wi are reads/writes by Ti and ai is an abort by Ti. Which statement is TRUE?",
  "exp": "No transaction reads a value written by another (both read X before any write, and Y is never written). So there is no cascading abort. It isn't strict, because T2 overwrites X while T1, which wrote it, is still uncommitted.",
  "options": [
   "S is non-recoverable",
   "S is recoverable, but has a cascading abort",
   "S does not have a cascading abort",
   "S is strict"
  ],
  "answer": 2
 },
 {
  "id": "2016set2-q52",
  "year": "2016 Set 2",
  "qno": 52,
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "Consider the table water_schemes(scheme_no, district_name, capacity) with rows:\n(1, Ajmer, 20), (1, Bikaner, 10), (2, Bikaner, 10), (3, Bikaner, 20), (1, Churu, 10), (2, Churu, 20), (1, Dungargarh, 10)\n\n```sql\nwith total(name, capacity) as\n  select district_name, sum(capacity)\n  from water_schemes\n  group by district_name\nwith total_avg(capacity) as\n  select avg(capacity)\n  from total\nselect name\nfrom total, total_avg\nwhere total.capacity >= total_avg.capacity\n```\nThe number of tuples returned is ______.",
  "exp": "District totals: Ajmer 20, Bikaner 40, Churu 30, Dungargarh 10. Their average is 25. Bikaner and Churu are ≥ 25, so **2**.",
  "answer": [
   2,
   2
  ]
 },
 {
  "id": "2016set2-q53",
  "year": "2016 Set 2",
  "qno": 53,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A network has bandwidth $20 \\times 10^6$ bits/s and uses CSMA/CD. The maximum signal propagation time between two nodes is 40 microseconds. The minimum frame size is ______ bytes.",
  "exp": "The frame must last at least the round trip: $2 \\times 40\\,\\mu s \\times 20 \\times 10^6 = 1600$ bits $= 200$ bytes.",
  "answer": [
   200,
   200
  ]
 },
 {
  "id": "2016set2-q54",
  "year": "2016 Set 2",
  "qno": 54,
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 2,
  "q": "For the IEEE 802.11 MAC protocol, which statements are TRUE?\nI. At least three non-overlapping channels are available for transmissions.\nII. The RTS-CTS mechanism is used for collision detection.\nIII. Unicast frames are ACKed.",
  "exp": "2.4 GHz has 3 non-overlapping channels (1, 6, 11), and unicast frames are acknowledged. RTS-CTS is for collision *avoidance*, not detection.",
  "options": [
   "All I, II, and III",
   "I and III only",
   "II and III only",
   "II only"
  ],
  "answer": 1
 },
 {
  "id": "2016set2-q55",
  "year": "2016 Set 2",
  "qno": 55,
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A $128 \\times 10^3$ bits/s satellite link has a one-way propagation delay of 150 ms. Selective repeat is used with 1 KB frames, and ACK transmission time is negligible. The minimum number of bits required for the sequence number field to achieve 100% utilization is ______.",
  "exp": "Frame time $= 8192/128000 = 64$ ms, and one cycle $= 64 + 300 = 364$ ms. The window must be $\\ge 364/64 \\approx 5.7$, i.e. 6 frames.\nSelective repeat needs window $\\le 2^{k-1}$, so $2^{k-1} \\ge 6$ and $k = 4$.",
  "answer": [
   4,
   4
  ]
 },
 {
  "id": "p1",
  "year": "Practice",
  "subject": "Programming & DS",
  "type": "MCQ",
  "marks": 2,
  "q": "The function below checks whether `b` is an anagram of `a` (both of length `n`). `A` and `B` are statements inside the while loop. Which pair correctly implements the logic?\n```c\nbool isAnagram(char a[], char b[], int n) {\n    int count[256] = {0};\n    int j = 0;\n    while (j < n) {\n        A;\n        B;\n        j++;\n    }\n    for (int i = 0; i < 256; i++)\n        if (count[i] != 0) return false;\n    return true;\n}\n```",
  "options": [
   "A: `count[a[j]]++` and B: `count[b[j]]--`",
   "A: `count[a[j]]++` and B: `count[b[j]]++`",
   "A: `count[a[j++]]++` and B: `count[b[j]]--`",
   "A: `count[a[j]]++` and B: `count[b[j++]]--`"
  ],
  "answer": 0,
  "exp": "Each character of `a` must add 1 and each character of `b` must subtract 1. If every count returns to 0, both strings have the same character frequencies, so they are anagrams.\n\n- Incrementing for both strings never cancels, so the final check fails even for real anagrams.\n- The other two options increment `j` inside the statement as well as at `j++`, so characters are skipped and the index can run past `n`."
 },
 {
  "id": "p2",
  "year": "Practice",
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "What value does the following program print?\n```c\nint f(int n) {\n    if (n <= 1) return 1;\n    return f(n - 1) + f(n - 2) + 1;\n}\nint main() { printf(\"%d\", f(5)); }\n```",
  "answer": [
   15,
   15
  ],
  "exp": "Build the values bottom-up:\n$f(0)=1,\\ f(1)=1$\n$f(2)=1+1+1=3$\n$f(3)=3+1+1=5$\n$f(4)=5+3+1=9$\n$f(5)=9+5+1=15$"
 },
 {
  "id": "p3",
  "year": "Practice",
  "subject": "Programming & DS",
  "type": "MSQ",
  "marks": 2,
  "q": "A max-heap with $n \\ge 3$ distinct keys is stored in an array `H[1..n]` (1-indexed). Which of the following are **always** true?",
  "options": [
   "The minimum key is at a leaf",
   "The leaves are exactly at indices $\\lfloor n/2 \\rfloor + 1$ to $n$",
   "The second-largest key is at index 2 or 3",
   "An inorder traversal of the heap gives keys in sorted order"
  ],
  "answer": [
   0,
   1,
   2
  ],
  "exp": "- **Minimum at a leaf:** True. Any internal node is larger than its children, so the minimum cannot be an internal node.\n- **Leaf indices:** True. Node $i$ has a left child $2i$ only when $2i \\le n$, so nodes with $i > \\lfloor n/2 \\rfloor$ have no children.\n- **Second largest at index 2 or 3:** True. The second-largest key's parent must be larger, and only the root is larger, so it is a child of the root.\n- **Inorder is sorted:** False. That is a property of a BST, not a heap."
 },
 {
  "id": "p4",
  "year": "Practice",
  "subject": "Programming & DS",
  "type": "NAT",
  "marks": 1,
  "q": "Evaluate the postfix expression below, where `^` is exponentiation and `/` is integer division.\n\n`8 2 3 ^ / 2 3 * + 5 1 * -`",
  "answer": [
   2,
   2
  ],
  "exp": "Use a stack:\n- `2 3 ^` gives $8$, then `8 8 /` gives $1$\n- `2 3 *` gives $6$, then `1 6 +` gives $7$\n- `5 1 *` gives $5$, then `7 5 -` gives **2**"
 },
 {
  "id": "a1",
  "year": "Practice",
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the solution of the recurrence $T(n) = 2T(n/2) + n\\log n$?",
  "options": [
   "$\\Theta(n\\log n)$",
   "$\\Theta(n\\log^2 n)$",
   "$\\Theta(n^2)$",
   "$\\Theta(n\\log\\log n)$"
  ],
  "answer": 1,
  "exp": "Here $a=2,\\ b=2$, so $n^{\\log_b a} = n$. Then $f(n) = n\\log n = \\Theta(n^{\\log_b a}\\log^1 n)$.\n\nBy the extended case 2 of the Master theorem, $T(n) = \\Theta(n\\log^{2} n)$. Intuitively, each of the $\\log n$ levels costs about $n\\log n$."
 },
 {
  "id": "a2",
  "year": "Practice",
  "subject": "Algorithms",
  "type": "NAT",
  "marks": 2,
  "q": "An undirected weighted graph has vertices A, B, C, D and E, with these edges:\n\nA–B 4, A–C 1, B–C 2, B–D 5, C–D 8, C–E 10, D–E 2, B–E 6\n\nWhat is the weight of its minimum spanning tree?",
  "answer": [
   10,
   10
  ],
  "exp": "Kruskal's algorithm, taking edges in increasing order of weight:\n- A–C (1) ✓, B–C (2) ✓, D–E (2) ✓\n- A–B (4) ✗, since it would form a cycle with A–C and B–C\n- B–D (5) ✓, which joins {A,B,C} to {D,E}\n\nTotal weight $= 1 + 2 + 2 + 5 = 10$."
 },
 {
  "id": "a3",
  "year": "Practice",
  "subject": "Algorithms",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following sorting algorithms are **stable** in their standard implementations?",
  "options": [
   "Insertion sort",
   "Merge sort",
   "Quick sort",
   "Heap sort"
  ],
  "answer": [
   0,
   1
  ],
  "exp": "Insertion sort only shifts strictly greater elements, and merge sort takes from the left half on ties, so both keep equal keys in their original order.\n\nQuick sort's partitioning and heap sort's swaps with the root can reorder equal keys, so neither is stable."
 },
 {
  "id": "a4",
  "year": "Practice",
  "subject": "Algorithms",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the worst-case time to build a binary heap from an unsorted array of $n$ elements using bottom-up heapify?",
  "options": [
   "$O(\\log n)$",
   "$O(n)$",
   "$O(n\\log n)$",
   "$O(n^2)$"
  ],
  "answer": 1,
  "exp": "A node at height $h$ costs $O(h)$ to sift down, and there are at most $\\lceil n/2^{h+1}\\rceil$ such nodes.\n\nThe total is $\\sum_h \\frac{n}{2^{h+1}}O(h) = O\\!\\left(n\\sum_h \\frac{h}{2^h}\\right) = O(n)$."
 },
 {
  "id": "t1",
  "year": "Practice",
  "subject": "Theory of Computation",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following languages is **not** context-free?",
  "options": [
   "$\\{a^n b^n \\mid n \\ge 0\\}$",
   "$\\{ww^R \\mid w \\in \\{a,b\\}^*\\}$",
   "$\\{a^n b^m c^m \\mid n,m \\ge 0\\}$",
   "$\\{a^n b^n c^n \\mid n \\ge 0\\}$"
  ],
  "answer": 3,
  "exp": "$a^nb^nc^n$ needs two unbounded comparisons at once, which a single stack can't do. The pumping lemma for CFLs proves it is not context-free.\n\nThe other three each need only one matching, which a PDA can do."
 },
 {
  "id": "t2",
  "year": "Practice",
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 1,
  "q": "Binary strings are read as unsigned binary numbers, most significant bit first. How many states does the minimal DFA have that accepts exactly the strings whose value is divisible by 5?",
  "answer": [
   5,
   5
  ],
  "exp": "Track the remainder $r$ mod 5. On reading bit $b$: $r \\to (2r + b) \\bmod 5$.\n\nThe remainders 0 to 4 are all reachable and pairwise distinguishable, and no dead state is needed. So the minimal DFA has **5** states."
 },
 {
  "id": "t3",
  "year": "Practice",
  "subject": "Theory of Computation",
  "type": "MSQ",
  "marks": 2,
  "q": "Which of the following problems are **decidable**?",
  "options": [
   "Whether a given CFG generates the empty language",
   "Whether a given Turing machine halts on the empty input",
   "Whether two given DFAs accept the same language",
   "Whether a given CFG is ambiguous"
  ],
  "answer": [
   0,
   2
  ],
  "exp": "- **CFG emptiness:** Decidable. Mark the generating variables and check whether the start symbol is one of them.\n- **TM halting on empty input:** Undecidable, by reduction from the halting problem.\n- **DFA equivalence:** Decidable. Minimise both DFAs and compare them, or check whether their symmetric difference is empty.\n- **CFG ambiguity:** Undecidable, by reduction from the Post Correspondence Problem."
 },
 {
  "id": "t4",
  "year": "Practice",
  "subject": "Theory of Computation",
  "type": "NAT",
  "marks": 2,
  "q": "How many states does the minimal DFA have that accepts the strings over $\\{a,b\\}$ whose **3rd symbol from the right** is $a$?",
  "answer": [
   8,
   8
  ],
  "exp": "The DFA must remember the last 3 symbols, since any two different 3-symbol suffixes can be told apart by some continuation. That gives $2^3 = 8$ states.\n\nIn general, the $k$-th symbol from the end needs $2^k$ states."
 },
 {
  "id": "c1",
  "year": "Practice",
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Which of the following correctly orders the LR parsers by the class of grammars they can parse, from most to least powerful?",
  "options": [
   "CLR(1) ⊃ LALR(1) ⊃ SLR(1) ⊃ LR(0)",
   "LALR(1) ⊃ CLR(1) ⊃ SLR(1) ⊃ LR(0)",
   "SLR(1) ⊃ LALR(1) ⊃ CLR(1) ⊃ LR(0)",
   "CLR(1) ⊃ SLR(1) ⊃ LALR(1) ⊃ LR(0)"
  ],
  "answer": 0,
  "exp": "LALR(1) merges CLR(1) states that have the same core. This can create reduce-reduce conflicts, so LALR(1) is weaker than CLR(1).\n\nSLR(1) uses FOLLOW sets, which are coarser than LALR lookaheads, so it is weaker still. LR(0) uses no lookahead at all."
 },
 {
  "id": "c2",
  "year": "Practice",
  "subject": "Compiler Design",
  "type": "NAT",
  "marks": 1,
  "q": "How many tokens does a C lexical analyser produce for this code?\n```c\nint main() { int x = 10; printf(\"%d\", x+1); }\n```",
  "answer": [
   20,
   20
  ],
  "exp": "The tokens are: `int` `main` `(` `)` `{` `int` `x` `=` `10` `;` `printf` `(` `\"%d\"` `,` `x` `+` `1` `)` `;` `}`\n\nThat is **20** tokens. The string literal counts as one token."
 },
 {
  "id": "c3",
  "year": "Practice",
  "subject": "Compiler Design",
  "type": "MCQ",
  "marks": 1,
  "q": "Consider the grammar:\n$S \\to AB$\n$A \\to a \\mid \\varepsilon$\n$B \\to b \\mid \\varepsilon$\n\nWhat is FIRST($S$)?",
  "options": [
   "$\\{a\\}$",
   "$\\{a, b\\}$",
   "$\\{a, b, \\varepsilon\\}$",
   "$\\{a, \\varepsilon\\}$"
  ],
  "answer": 2,
  "exp": "FIRST($A$) $= \\{a, \\varepsilon\\}$. Because $A$ can vanish, FIRST($B$) $= \\{b, \\varepsilon\\}$ is added too.\n\nBoth $A$ and $B$ can derive $\\varepsilon$, so $S$ can as well. FIRST($S$) $= \\{a, b, \\varepsilon\\}$."
 },
 {
  "id": "o1",
  "year": "Practice",
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 2,
  "q": "Three processes are scheduled with Round Robin, time quantum 2:\n\n| Process | Arrival | Burst |\n|---|---|---|\n| P1 | 0 | 5 |\n| P2 | 1 | 3 |\n| P3 | 2 | 1 |\n\nA process that arrives at the same instant another is preempted joins the ready queue first. What is the average waiting time? Give your answer to 2 decimal places.",
  "answer": [
   3.32,
   3.34
  ],
  "exp": "Gantt chart: P1 0–2 | P2 2–4 | P3 4–5 | P1 5–7 | P2 7–8 | P1 8–9\n\nCompletion times are P1 = 9, P2 = 8 and P3 = 5.\n\nWaiting time is completion − arrival − burst:\n- P1: $9-0-5 = 4$\n- P2: $8-1-3 = 4$\n- P3: $5-2-1 = 2$\n\nAverage $= 10/3 \\approx 3.33$."
 },
 {
  "id": "o2",
  "year": "Practice",
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "With 3 page frames, initially empty, and **LRU** replacement, how many page faults does this reference string cause?\n\n`1 2 3 4 1 2 5 1 2 3 4 5`",
  "answer": [
   10,
   10
  ],
  "exp": "The only hits are 1 and 2 in the middle (positions 8 and 9). Every other reference is a fault.\n\nFaults: 1, 2, 3, 4, 1, 2, 5, 3, 4, 5, a total of **10**."
 },
 {
  "id": "o3",
  "year": "Practice",
  "subject": "Operating Systems",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following are among the four necessary conditions for deadlock (the Coffman conditions)?",
  "options": [
   "Mutual exclusion",
   "Hold and wait",
   "Starvation",
   "Circular wait"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "exp": "The four conditions are mutual exclusion, hold and wait, no preemption and circular wait. Starvation is a separate liveness problem, not a deadlock condition."
 },
 {
  "id": "o4",
  "year": "Practice",
  "subject": "Operating Systems",
  "type": "NAT",
  "marks": 1,
  "q": "A counting semaphore starts at 7. It then undergoes 20 P (wait) operations and 15 V (signal) operations. What is its final value?",
  "answer": [
   2,
   2
  ],
  "exp": "Each P subtracts 1 and each V adds 1: $7 - 20 + 15 = 2$."
 },
 {
  "id": "d1",
  "year": "Practice",
  "subject": "Databases",
  "type": "MCQ",
  "marks": 2,
  "q": "The relation $R(A, B, C, D)$ has functional dependencies $AB \\to C$ and $C \\to D$. What is the highest normal form $R$ is in?",
  "options": [
   "1NF but not 2NF",
   "2NF but not 3NF",
   "3NF but not BCNF",
   "BCNF"
  ],
  "answer": 1,
  "exp": "The only candidate key is $AB$. No non-prime attribute depends on just part of $AB$, so $R$ is in 2NF.\n\nBut $C \\to D$ is a transitive dependency: $C$ is not a superkey and $D$ is non-prime. So $R$ is not in 3NF."
 },
 {
  "id": "d2",
  "year": "Practice",
  "subject": "Databases",
  "type": "NAT",
  "marks": 2,
  "q": "The relation $R(A,B,C,D,E)$ has functional dependencies $A\\to B,\\ B \\to C,\\ C \\to A,\\ D \\to E$. How many candidate keys does $R$ have?",
  "answer": [
   3,
   3
  ],
  "exp": "$D$ never appears on a right-hand side, so it is in every key. $D^+ = \\{D, E\\}$, which is not enough on its own.\n\n$A$, $B$ and $C$ form a cycle, so any one of them determines the other two. The candidate keys are $AD$, $BD$ and $CD$, which makes **3**."
 },
 {
  "id": "d3",
  "year": "Practice",
  "subject": "Databases",
  "type": "MCQ",
  "marks": 1,
  "q": "Table `T(x)` has 5 rows with x values: `1, NULL, 3, NULL, 3`. What does this query return?\n```sql\nSELECT COUNT(*), COUNT(x), COUNT(DISTINCT x) FROM T;\n```",
  "options": [
   "5, 5, 3",
   "5, 3, 2",
   "3, 3, 2",
   "5, 3, 3"
  ],
  "answer": 1,
  "exp": "`COUNT(*)` counts every row, giving 5. `COUNT(x)` skips NULLs, giving 3. `COUNT(DISTINCT x)` counts the distinct non-NULL values {1, 3}, giving 2."
 },
 {
  "id": "d4",
  "year": "Practice",
  "subject": "Databases",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following statements are true?",
  "options": [
   "Every conflict-serializable schedule is view-serializable",
   "Every view-serializable schedule is conflict-serializable",
   "Strict two-phase locking guarantees conflict-serializable schedules",
   "Basic two-phase locking prevents deadlocks"
  ],
  "answer": [
   0,
   2
  ],
  "exp": "- **Conflict ⊂ view:** True. The reverse fails, because a view-serializable schedule with blind writes may not be conflict-serializable.\n- **Strict 2PL:** True. All forms of 2PL guarantee conflict serializability, and strict 2PL also avoids cascading aborts.\n- **Basic 2PL and deadlocks:** False. Basic 2PL can still deadlock, and only conservative 2PL avoids it."
 },
 {
  "id": "n1",
  "year": "Practice",
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 1,
  "q": "How many usable host addresses are there in a /26 IPv4 subnet?",
  "answer": [
   62,
   62
  ],
  "exp": "A /26 leaves $32 - 26 = 6$ host bits. That gives $2^6 - 2 = 62$ usable hosts, after excluding the network and broadcast addresses."
 },
 {
  "id": "n2",
  "year": "Practice",
  "subject": "Computer Networks",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the broadcast address of the subnet containing host 192.168.10.77/27?",
  "options": [
   "192.168.10.63",
   "192.168.10.95",
   "192.168.10.127",
   "192.168.10.255"
  ],
  "answer": 1,
  "exp": "A /27 has a block size of 32, so the subnets are .0, .32, .64, .96 and so on. Host .77 is in the .64 subnet (.64 to .95), so the broadcast address is **192.168.10.95**."
 },
 {
  "id": "n3",
  "year": "Practice",
  "subject": "Computer Networks",
  "type": "NAT",
  "marks": 2,
  "q": "A stop-and-wait link has a bandwidth of 1 Mbps, frames of 1000 bits and a one-way propagation delay of 4 ms. Ignore ACK transmission and processing times. What is the link utilisation as a percentage? Give your answer to 2 decimal places.",
  "answer": [
   11,
   11.2
  ],
  "exp": "$T_t = 1000 / 10^6 = 1$ ms and $T_p = 4$ ms.\n\n$\\eta = \\dfrac{T_t}{T_t + 2T_p} = \\dfrac{1}{1+8} = 0.1111$, which is **11.11%**."
 },
 {
  "id": "n4",
  "year": "Practice",
  "subject": "Computer Networks",
  "type": "MSQ",
  "marks": 1,
  "q": "Which of the following normally run over **UDP**?",
  "options": [
   "DNS queries",
   "DHCP",
   "SMTP",
   "RIP"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "exp": "DNS queries use UDP port 53, DHCP uses ports 67 and 68, and RIP uses port 520. SMTP needs reliable delivery and runs over TCP port 25."
 },
 {
  "id": "h1",
  "year": "Practice",
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A 32 KB direct-mapped cache has 64-byte blocks. Physical addresses are 32 bits. How many bits are in the tag?",
  "answer": [
   17,
   17
  ],
  "exp": "Offset $= \\log_2 64 = 6$ bits. Lines $= 32\\text{K}/64 = 512$, so the index is 9 bits.\n\nTag $= 32 - 9 - 6 = 17$ bits."
 },
 {
  "id": "h2",
  "year": "Practice",
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 2,
  "q": "A 5-stage pipeline has 1-cycle stages and no stalls. A non-pipelined processor takes 5 cycles per instruction. What is the speedup of the pipeline for 100 instructions? Give your answer to 2 decimal places.",
  "answer": [
   4.8,
   4.82
  ],
  "exp": "Non-pipelined: $100 \\times 5 = 500$ cycles.\nPipelined: $k + n - 1 = 5 + 99 = 104$ cycles.\n\nSpeedup $= 500/104 \\approx 4.81$."
 },
 {
  "id": "h3",
  "year": "Practice",
  "subject": "Computer Organization",
  "type": "NAT",
  "marks": 1,
  "q": "A cache has a hit time of 1 ns, a miss rate of 5% and a miss penalty of 100 ns. What is the average memory access time in ns?",
  "answer": [
   6,
   6
  ],
  "exp": "AMAT $=$ hit time $+$ miss rate $\\times$ miss penalty $= 1 + 0.05 \\times 100 = 6$ ns."
 },
 {
  "id": "g1",
  "year": "Practice",
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the minimal sum-of-products form of $F(A,B,C) = \\Sigma m(0,1,2,3,5,7)$?",
  "options": [
   "$A' + C$",
   "$A' + B$",
   "$A'C + AC$",
   "$A + C'$"
  ],
  "answer": 0,
  "exp": "Minterms 0 to 3 are exactly the cases where $A=0$, giving $A'$. Minterms 1, 3, 5 and 7 are exactly the cases where $C=1$, giving $C$.\n\nThese two groups cover every minterm, so $F = A' + C$."
 },
 {
  "id": "g2",
  "year": "Practice",
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "What decimal value does the 8-bit two's complement number `11110110` represent?",
  "answer": [
   -10,
   -10
  ],
  "exp": "The MSB is 1, so the number is negative. Invert to get `00001001`, then add 1 to get `00001010`, which is 10. The value is **−10**."
 },
 {
  "id": "g3",
  "year": "Practice",
  "subject": "Digital Logic",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the minimum number of 2-input NAND gates needed to build a 2-input XOR gate?",
  "options": [
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 1,
  "exp": "Let $n_1 = (AB)'$. Then $n_2 = (A n_1)'$ and $n_3 = (B n_1)'$, and $\\text{XOR} = (n_2 n_3)'$. That uses **4** NAND gates."
 },
 {
  "id": "g4",
  "year": "Practice",
  "subject": "Digital Logic",
  "type": "NAT",
  "marks": 1,
  "q": "What is the minimum number of flip-flops needed to build a mod-50 counter?",
  "answer": [
   6,
   6
  ],
  "exp": "We need $2^k \\ge 50$. Since $2^5 = 32 < 50 \\le 64 = 2^6$, the answer is $k = 6$."
 },
 {
  "id": "m1",
  "year": "Practice",
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "How many distinct labelled spanning trees does the complete graph $K_5$ have?",
  "answer": [
   125,
   125
  ],
  "exp": "By Cayley's formula, $K_n$ has $n^{n-2}$ labelled spanning trees. For $n = 5$ that is $5^3 = 125$."
 },
 {
  "id": "m2",
  "year": "Practice",
  "subject": "Discrete Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "On the set $\\{1,2,3\\}$, the relation is $R = \\{(1,1),(2,2),(3,3),(1,2)\\}$. Which of the following describes $R$?",
  "options": [
   "An equivalence relation",
   "A partial order",
   "Neither reflexive nor transitive",
   "Symmetric but not antisymmetric"
  ],
  "answer": 1,
  "exp": "$R$ is reflexive, since all $(a,a)$ pairs are present. It is antisymmetric, since $(1,2)$ is present but $(2,1)$ is not. It is also transitive, because no chain creates a missing pair.\n\nSo $R$ is a partial order. It is not symmetric, so it is not an equivalence relation."
 },
 {
  "id": "m3",
  "year": "Practice",
  "subject": "Discrete Mathematics",
  "type": "MSQ",
  "marks": 2,
  "q": "Which of the following are **tautologies**?",
  "options": [
   "$p \\to (q \\to p)$",
   "$(p \\to q) \\to (q \\to p)$",
   "$(p \\land (p \\to q)) \\to q$",
   "$\\lnot(p \\land q) \\leftrightarrow (\\lnot p \\lor \\lnot q)$"
  ],
  "answer": [
   0,
   2,
   3
  ],
  "exp": "- $p \\to (q \\to p)$: True. If $p$ is true, $q \\to p$ is true.\n- $(p \\to q) \\to (q \\to p)$: False. It fails when $p = F$ and $q = T$.\n- $(p \\land (p \\to q)) \\to q$: True. This is modus ponens.\n- $\\lnot(p \\land q) \\leftrightarrow (\\lnot p \\lor \\lnot q)$: True. This is De Morgan's law."
 },
 {
  "id": "m4",
  "year": "Practice",
  "subject": "Discrete Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "In how many ways can 10 identical balls be placed into 4 distinct boxes so that no box is empty?",
  "answer": [
   84,
   84
  ],
  "exp": "By stars and bars with each box having at least 1 ball: $\\binom{10-1}{4-1} = \\binom{9}{3} = 84$."
 },
 {
  "id": "e1",
  "year": "Practice",
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "Let $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$. What is the sum of the eigenvalues of $A^2$?",
  "answer": [
   10,
   10
  ],
  "exp": "The eigenvalues of $A$ are $1$ and $3$, since the trace is 4 and the determinant is 3.\n\nThe eigenvalues of $A^2$ are their squares, $1$ and $9$. Their sum is **10**, which equals trace($A^2$)."
 },
 {
  "id": "e2",
  "year": "Practice",
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 2,
  "q": "Two fair dice are rolled. Given that at least one die shows 4, what is the probability that the sum is 7? Give your answer to 2 decimal places.",
  "answer": [
   0.18,
   0.19
  ],
  "exp": "There are 11 outcomes with at least one 4. Of these, only (3,4) and (4,3) sum to 7.\n\n$P = 2/11 \\approx 0.18$."
 },
 {
  "id": "e3",
  "year": "Practice",
  "subject": "Engineering Mathematics",
  "type": "MCQ",
  "marks": 1,
  "q": "What is $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x - x}{x^3}$?",
  "options": [
   "$0$",
   "$\\tfrac{1}{6}$",
   "$-\\tfrac{1}{6}$",
   "$-\\tfrac{1}{3}$"
  ],
  "answer": 2,
  "exp": "By the Taylor series, $\\sin x = x - \\frac{x^3}{6} + O(x^5)$. So $\\frac{\\sin x - x}{x^3} \\to -\\frac{1}{6}$."
 },
 {
  "id": "e4",
  "year": "Practice",
  "subject": "Engineering Mathematics",
  "type": "NAT",
  "marks": 1,
  "q": "What is the rank of $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 0 & 1 \\end{pmatrix}$?",
  "answer": [
   2,
   2
  ],
  "exp": "Row 2 is $2\\times$ row 1, so it adds nothing. Row 3 is not a multiple of row 1, so the rank is **2**."
 },
 {
  "id": "g_a1",
  "year": "Practice",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "What is the next number in the series 2, 6, 12, 20, 30, ?",
  "options": [
   "40",
   "42",
   "44",
   "48"
  ],
  "answer": 1,
  "exp": "The terms are $n(n+1)$: $1\\cdot2,\\ 2\\cdot3,\\ 3\\cdot4,\\ 4\\cdot5,\\ 5\\cdot6$. The next is $6 \\cdot 7 = 42$."
 },
 {
  "id": "g_a2",
  "year": "Practice",
  "subject": "General Aptitude",
  "type": "NAT",
  "marks": 2,
  "q": "A can finish a job in 12 days and B can finish it in 18 days. How many days will they take working together? Give your answer to 1 decimal place.",
  "answer": [
   7.2,
   7.2
  ],
  "exp": "Their combined rate is $\\frac{1}{12} + \\frac{1}{18} = \\frac{3 + 2}{36} = \\frac{5}{36}$ of the job per day.\n\nTime $= 36/5 = 7.2$ days."
 },
 {
  "id": "g_a3",
  "year": "Practice",
  "subject": "General Aptitude",
  "type": "MCQ",
  "marks": 1,
  "q": "Pick the word that best fits the blank: The committee's reasoning was ______; no one could find a single flaw in it.",
  "options": [
   "unimpeachable",
   "tenuous",
   "specious",
   "capricious"
  ],
  "answer": 0,
  "exp": "*Unimpeachable* means beyond doubt or criticism, which matches \"no flaw\". *Tenuous* (weak), *specious* (misleadingly plausible) and *capricious* (impulsive) all contradict the second clause."
 }
];