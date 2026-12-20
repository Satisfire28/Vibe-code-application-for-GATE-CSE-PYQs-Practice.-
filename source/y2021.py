from common import make
Q, _q = make(2021, "2021 Set 1")
# GA questions are numbered separately in this paper, so they get labels "GA Q1" etc.
# Skipped: GA Q2, GA Q4, CS Q17, Q28, Q38, Q47 (need figures)


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


def q(n, *a, **k):
    _q(n, *a, **k)


ga(1, "MCQ", 1, "The ratio of boys to girls in a class is 7 to 3. Among the options below, an acceptable value for the total number of students in the class is:",
   ["21", "37", "50", "73"], "C",
   "With a 7 : 3 ratio, the class has 7k boys and 3k girls, so 10k students in total. Only 50 is a multiple of 10.")

ga(3, "MCQ", 1, """Consider the following sentences:
(i) Everybody in the class is prepared for the exam.
(ii) Babu invited Danish to his home because he enjoys playing chess.

Which of the following is the CORRECT observation about the above two sentences?""",
   ["(i) is grammatically correct and (ii) is unambiguous", "(i) is grammatically incorrect and (ii) is unambiguous",
    "(i) is grammatically correct and (ii) is ambiguous", "(i) is grammatically incorrect and (ii) is ambiguous"], "C",
   "*Everybody* takes a singular verb, so (i) is correct. In (ii), *he* could mean Babu or Danish, so it is ambiguous.")

ga(5, "MCQ", 1, "_____ is to surgery as writer is to ________\n\nWhich one of the following options maintains a similar logical relation in the above sentence?",
   ["Plan, outline", "Hospital, library", "Doctor, book", "Medicine, grammar"], "C",
   "A doctor performs surgery, and a writer produces a book: person and the work they do.")

ga(6, "MCQ", 2, "We have 2 rectangular sheets of paper, M and N, of dimensions 6 cm × 1 cm each. Sheet M is rolled to form an open cylinder by bringing the short edges of the sheet together. Sheet N is cut into equal square patches and assembled to form the largest possible closed cube. Assuming the ends of the cylinder are closed, the ratio of the volume of the cylinder to that of the cube is __________",
   [r"$\frac{\pi}{2}$", r"$\frac{3}{\pi}$", r"$\frac{9}{\pi}$", r"$3\pi$"], "C",
   r"""- **Cylinder:** the 6 cm edge becomes the circumference, so $r = \frac{3}{\pi}$ and the height is 1. $V = \pi r^2 h = \frac{9}{\pi}$.
- **Cube:** 6 squares of 1 cm × 1 cm give a cube of side 1, so $V = 1$.

Ratio $= \frac{9}{\pi}$.""")

ga(7, "MCQ", 2, """| Item | Cost (₹) | Profit % | Marked Price (₹) |
|---|---|---|---|
| P | 5,400 | --- | 5,860 |
| Q | --- | 25 | 10,000 |

The ratio of cost of item P to cost of item Q is 3 : 4. Discount is the difference between the marked price and the selling price. Profit % = (Selling price − Cost) / Cost × 100.

The discount on item Q, as a percentage of its marked price, is ______""",
   ["25", "12.5", "10", "5"], "C",
   r"""- Cost of Q $= 5400 \times \frac43 = 7200$.
- 25% profit gives a selling price of $7200 \times 1.25 = 9000$.
- Discount $= 10000 - 9000 = 1000$, which is **10%** of the marked price.""")

ga(8, "MCQ", 2, "There are five bags each containing identical sets of ten distinct chocolates. One chocolate is picked from each bag. The probability that at least two chocolates are identical is ___________",
   ["0.3024", "0.4235", "0.6976", "0.8125"], "C",
   r"""$P(\text{all 5 different}) = \frac{10 \cdot 9 \cdot 8 \cdot 7 \cdot 6}{10^5} = 0.3024$.
$P(\text{at least two identical}) = 1 - 0.3024 = 0.6976$.""")

ga(9, "MCQ", 2, """Statement 1: All bacteria are microorganisms.
Statement 2: All pathogens are microorganisms.
Conclusion I: Some pathogens are bacteria.
Conclusion II: All pathogens are not bacteria.

Based on the above statements and conclusions, which one of the following options is logically CORRECT?""",
   ["Only conclusion I is correct", "Only conclusion II is correct", "Either conclusion I or II is correct.", "Neither conclusion I nor II is correct."], "C", alt=["D"],
   exp="Both groups sit inside \"microorganisms\", but nothing links bacteria and pathogens to each other, so neither conclusion follows for certain. Read as a pair, though, one of them must be true. The official key accepts both C and D.")

ga(10, "MCQ", 2, "Some people suggest anti-obesity measures (AOM) such as displaying calorie information in restaurant menus. Such measures sidestep addressing the core problems that cause obesity: poverty and income inequality.\n\nWhich one of the following statements summarizes the passage?",
   ["The proposed AOM addresses the core problems that cause obesity.", "If obesity reduces, poverty will naturally reduce, since obesity causes poverty.",
    "AOM are addressing the core problems and are likely to succeed.", "AOM are addressing the problem superficially."], "D",
   "*Sidestep the core problems* means the measures only treat the surface of the problem.")

q(1, "toc", "MCQ", 1, r"Suppose that $L_1$ is a regular language and $L_2$ is a context-free language. Which one of the following languages is NOT necessarily context-free?",
  [r"$L_1 \cap L_2$", r"$L_1 \cdot L_2$", r"$L_1 - L_2$", r"$L_1 \cup L_2$"], "C",
  r"$L_1 - L_2 = L_1 \cap \overline{L_2}$. CFLs are not closed under complement, so $\overline{L_2}$ may not be context-free. The other three are always CF (regular ∩ CFL, concatenation and union).")

q(2, "algo", "MCQ", 1, "Let P be an array containing n integers. Let t be the lowest upper bound on the number of comparisons of the array elements required to find the minimum and maximum values in an arbitrary array of n elements. Which one of the following choices is correct?",
  [r"$t > 2n - 2$", r"$t > 3\lceil \frac n2 \rceil$ and $t \le 2n - 2$", r"$t > n$ and $t \le 3\lceil \frac n2 \rceil$", r"$t > \lceil \log_2 n \rceil$ and $t \le n$"], "C",
  r"Compare elements in pairs: the smaller goes against the current min and the larger against the current max. That costs 3 comparisons per 2 elements, about $\lceil 3n/2 \rceil - 2$ in total, which is more than $n$ but at most $3\lceil n/2 \rceil$.")

q(3, "algo", "MCQ", 1, r"Consider the following three functions: $f_1 = 10^n$, $f_2 = n^{\log n}$, $f_3 = n^{\sqrt n}$. Which one of the following options arranges the functions in the increasing order of asymptotic growth rate?",
  [r"$f_3, f_2, f_1$", r"$f_2, f_1, f_3$", r"$f_1, f_2, f_3$", r"$f_2, f_3, f_1$"], "D",
  r"""Compare logarithms:
- $\log f_2 = \log^2 n$
- $\log f_3 = \sqrt n \log n$
- $\log f_1 = n \log 10$

Since $\log^2 n < \sqrt n \log n < n$, the order is $f_2, f_3, f_1$.""")

q(4, "cd", "MCQ", 1, """Consider the following statements.
S1: The sequence of procedure calls corresponds to a preorder traversal of the activation tree.
S2: The sequence of procedure returns corresponds to a postorder traversal of the activation tree.

Which one of the following options is correct?""",
  ["S1 is true and S2 is false", "S1 is false and S2 is true", "S1 is true and S2 is true", "S1 is false and S2 is false"], "C",
  "A procedure is called before its children (preorder) and returns only after all its children return (postorder). Both statements are true.")

q(5, "cd", "MCQ", 1, """Consider the following statements.
S1: Every SLR(1) grammar is unambiguous but there are certain unambiguous grammars that are not SLR(1).
S2: For any context-free grammar, there is a parser that takes at most $O(n^3)$ time to parse a string of length n.

Which one of the following options is correct?""",
  ["S1 is true and S2 is false", "S1 is false and S2 is true", "S1 is true and S2 is true", "S1 is false and S2 is false"], "C",
  r"Any grammar with a conflict-free SLR table is unambiguous, but some unambiguous grammars still have SLR conflicts, so S1 is true. CYK or Earley parse any CFG in $O(n^3)$, so S2 is true.")

q(6, "dl", "MCQ", 1, "Let the representation of a number in base 3 be 210. What is the hexadecimal representation of the number?",
  ["15", "21", "D2", "528"], "A",
  r"$(210)_3 = 2\cdot9 + 1\cdot3 + 0 = 21 = 16 + 5 = (15)_{16}$.")

q(7, "dm", "MCQ", 1, r"""Let p and q be two propositions. Consider the following two formulae:
$S_1: (\lnot p \wedge (p \vee q)) \to q$
$S_2: q \to (\lnot p \wedge (p \vee q))$
Which one of the following choices is correct?""",
  [r"Both $S_1$ and $S_2$ are tautologies.", r"$S_1$ is a tautology but $S_2$ is not a tautology.",
   r"$S_1$ is not a tautology but $S_2$ is a tautology.", r"Neither $S_1$ nor $S_2$ is a tautology."], "B",
  r"$S_1$ is disjunctive syllogism (if $p$ is false and $p \vee q$ holds, then $q$), so it is a tautology. $S_2$ fails when $p = q = T$: the right side becomes $F$.")

q(8, "cn", "MCQ", 1, """Consider the following two statements.
S1: Destination MAC address of an ARP reply is a broadcast address.
S2: Destination MAC address of an ARP request is a broadcast address.
Which one of the following choices is correct?""",
  ["Both S1 and S2 are true.", "S1 is true and S2 is false.", "S1 is false and S2 is true.", "Both S1 and S2 are false."], "C",
  "An ARP request goes to everyone (FF:FF:FF:FF:FF:FF) because the sender doesn't know the MAC yet. The reply is sent directly (unicast) to the requester.")

q(9, "algo", "MCQ", 1, "Consider the array: 23, 32, 45, 69, 72, 73, 89, 97. Which algorithm out of the following options uses the least number of comparisons (among the array elements) to sort the above array in ascending order?",
  ["Selection sort", "Mergesort", "Insertion sort", "Quicksort using the last element as pivot"], "C",
  "The array is already sorted. Insertion sort then makes only n − 1 = 7 comparisons. Selection sort always makes n(n−1)/2, mergesort makes about n log n, and quicksort with the last pivot hits its worst case on sorted input.")

q(10, "pds", "MCQ", 1, "A binary search tree T contains n distinct elements. What is the time complexity of picking an element in T that is smaller than the maximum element in T?",
  [r"$\Theta(n \log n)$", r"$\Theta(n)$", r"$\Theta(\log n)$", r"$\Theta(1)$"], "D",
  "Look at the root and one of its children. If the root has a left child, that child is smaller than the root. Otherwise the root is smaller than its right child. Either way you get a non-maximum element in constant time.")

q(11, "os", "MSQ", 1, "In the context of operating systems, which of the following statements is/are correct with respect to paging?",
  ["Paging helps solve the issue of external fragmentation.", "Page size has no impact on internal fragmentation.",
   "Paging incurs memory overheads.", "Multi-level paging is necessary to support pages of different sizes."], "A,C",
  "Any free frame can hold any page, so there is no external fragmentation. Page tables use memory, which is an overhead. Bigger pages waste more space in the last page, so page size does affect internal fragmentation. Multi-level paging is about table size, not mixed page sizes.")

q(12, "toc", "MSQ", 1, r"Let $\langle M \rangle$ denote an encoding of an automaton M, with $\Sigma = \{0, 1\}$. Which of the following languages is/are NOT recursive?",
  [r"$L = \{\langle M \rangle \mid M$ is a DFA such that $L(M) = \emptyset\}$", r"$L = \{\langle M \rangle \mid M$ is a DFA such that $L(M) = \Sigma^*\}$",
   r"$L = \{\langle M \rangle \mid M$ is a PDA such that $L(M) = \emptyset\}$", r"$L = \{\langle M \rangle \mid M$ is a PDA such that $L(M) = \Sigma^*\}$"], "D",
  "DFA emptiness and universality are decidable (check reachability of final or non-final states). PDA emptiness is decidable too. Whether a PDA accepts every string (CFG universality) is undecidable.")

q(13, "db", "MSQ", 1, "Suppose a database system crashes again while recovering from a previous crash. Assume checkpointing is not done by the database either during the transactions or during recovery. Which of the following statements is/are correct?",
  ["The same undo and redo list will be used while recovering again.", "The system cannot recover any further.",
   "All the transactions that are already undone and redone will not be recovered again.", "The database will become inconsistent."], "A",
  "With no checkpoint, recovery rebuilds the same undo and redo lists from the log every time. Undo and redo are idempotent, so repeating them is safe and the database stays consistent.")

q(14, "os", "MSQ", 1, "Which of the following standard C library functions will *always* invoke a system call when executed from a single-threaded process in a UNIX/Linux operating system?",
  ["`exit`", "`malloc`", "`sleep`", "`strlen`"], "A,C",
  "`exit` must ask the kernel to end the process, and `sleep` must ask it to block the process. `malloc` often reuses heap memory without a syscall, and `strlen` is pure user-space code.")

q(15, "os", "MSQ", 1, "Consider a linear list based directory implementation in a file system. Each directory is a list of nodes, where each node contains the file name along with the file metadata, such as the list of pointers to the data blocks. Consider a given directory `foo`. Which of the following operations will necessarily require a full scan of `foo` for successful completion?",
  ["Creation of a new file in `foo`", "Deletion of an existing file from `foo`", "Renaming of an existing file in `foo`", "Opening of an existing file in `foo`"], "A,C",
  "Creating or renaming must confirm that no other file already has the new name, so the whole list must be scanned. Deleting or opening can stop as soon as the file is found.")

q(16, "dm", "NAT", 1, "In an undirected connected planar graph G, there are eight vertices and five faces. The number of edges in G is ______.",
  ans=[11, 11], exp=r"Euler's formula: $V - E + F = 2$, so $8 - E + 5 = 2$ and $E = 11$.")

q(18, "em", "NAT", 1, "The lifetime of a component of a certain type is a random variable whose probability density function is exponentially distributed with parameter 2. For a randomly picked component of this type, the probability that its lifetime exceeds the expected lifetime (rounded to 2 decimal places) is ______.",
  ans=[0.35, 0.39], exp=r"For an exponential with rate $\lambda$, the mean is $1/\lambda$ and $P(X > 1/\lambda) = e^{-\lambda \cdot 1/\lambda} = e^{-1} \approx 0.37$, whatever $\lambda$ is.")

q(19, "dm", "NAT", 1, """There are 6 jobs with distinct difficulty levels, and 3 computers with distinct processing speeds. Each job is assigned to a computer such that:
- The fastest computer gets the toughest job and the slowest computer gets the easiest job.
- Every computer gets at least one job.

The number of ways in which this can be done is ______.""", ans=[65, 65],
  exp=r"Two jobs are fixed. The other 4 jobs can go to any of the 3 computers ($3^4 = 81$), but the middle computer must get at least one. Subtract the cases where it gets none ($2^4 = 16$): $81 - 16 = 65$.")

q(20, "em", "NAT", 1, r"The value of $\displaystyle\lim_{x \to -3} \frac{\sqrt{2x + 22} - 4}{x + 3}$ (rounded to 2 decimal places) is ______.",
  ans=[0.25, 0.25], exp=r"""At $x = -3$ it is $\frac00$. Multiply by the conjugate: $\frac{(2x+22) - 16}{(x+3)(\sqrt{2x+22} + 4)} = \frac{2}{\sqrt{2x+22} + 4} \to \frac{2}{8} = 0.25$.""")

q(21, "pds", "NAT", 1, """Consider the following sequence of operations on an empty stack:
`push(54); push(52); pop(); push(55); push(62); s = pop();`

Consider the following sequence of operations on an empty queue:
`enqueue(21); enqueue(24); dequeue(); enqueue(28); enqueue(32); q = dequeue();`

The value of s + q is ______.""", ans=[86, 86],
  exp="Stack: after the operations it holds 54, 55, 62, so `s = 62`. Queue: 21 is removed, leaving 24, 28, 32, so `q = 24`. Sum = **86**.")

q(22, "coa", "NAT", 1, r"A computer system has a byte-addressable primary memory of size $2^{32}$ bytes and a direct-mapped cache of size 32 KB ($1\text{ KB} = 2^{10}$ bytes), with each cache block of size 64 bytes. The size of the tag field is ______ bits.",
  ans=[17, 17], exp=r"Offset $= \log_2 64 = 6$ bits. Lines $= 2^{15}/2^6 = 2^9$, so the index is 9 bits. Tag $= 32 - 9 - 6 = 17$.")

q(23, "db", "NAT", 1, r"A relation $r(A, B)$ has 1200 tuples. Attribute A has integer values ranging from 6 to 20, and attribute B has integer values ranging from 1 to 20. Assume A and B are independently distributed. The estimated number of tuples in the output of $\sigma_{(A > 10) \vee (B = 18)}(r)$ is ______.",
  ans=[[819, 820], [205, 205]], exp=r"""A takes 15 values, of which 11–20 (10 values) satisfy $A > 10$: $P = \frac23$. $P(B = 18) = \frac1{20}$.
$P(A>10 \vee B=18) = \frac23 + \frac1{20} - \frac23 \cdot \frac1{20} = \frac{41}{60}$.
Estimate $= 1200 \times \frac{41}{60} = 820$. (The official key also accepts 205.)""")

q(24, "coa", "NAT", 1, "Consider the following representation of a number in IEEE 754 single-precision floating point format with a bias of 127:\n\nS: 1   E: 10000001   F: 11110000000000000000000\n\nThe decimal value corresponding to this representation (rounded to 2 decimal places) is ______.",
  ans=[-7.75, -7.75], exp=r"""- Exponent $= 129 - 127 = 2$.
- Mantissa $= 1.1111_2 = 1.9375$.
- With the sign bit, the value is $-1.9375 \times 2^2 = -7.75$.""")

q(25, "os", "NAT", 1, "Three processes arrive at time zero with CPU bursts of 16, 20 and 10 milliseconds. If the scheduler has prior knowledge about the length of the CPU bursts, the minimum achievable average waiting time for these three processes in a non-preemptive scheduler (rounded to nearest integer) is ______ milliseconds.",
  ans=[12, 12], exp=r"Shortest Job First minimises waiting: run 10, then 16, then 20. The waits are 0, 10 and 26, so the average is $36/3 = 12$ ms.")

q(26, "cd", "MCQ", 2, """Consider the following grammar (a series of declarations followed by expressions) and its syntax directed translation (SDT) actions:
```
P → D* E*
D → int ID   {record that ID.lexeme is of type int}
D → bool ID  {record that ID.lexeme is of type bool}
E → E1 + E2  {check that E1.type = E2.type = int; set E.type := int}
E → !E1      {check that E1.type = bool; set E.type := bool}
E → ID       {set E.type := int}
```
With respect to the above grammar, which one of the following choices is correct?""",
  ["The actions can be used to correctly type-check any syntactically correct program.",
   "The actions can be used to type-check syntactically correct integer variable declarations and integer expressions.",
   "The actions can be used to type-check syntactically correct boolean variable declarations and boolean expressions.",
   "The actions will lead to an infinite loop."], "B",
  "`E → ID` always sets the type to int and never looks up the declared type. So a bool variable used in `!x` fails the check, while integer programs are handled correctly.")

q(27, "db", "MCQ", 2, r"""The relation empAge(<u>empNo</u>, age) records the age of 500 employees of a company. Consider the relational algebra expression:
$\Pi_{empNo}\big(empAge \bowtie_{(age > age1)} \rho_{empNo1,\,age1}(empAge)\big)$
What does the above expression generate?""",
  ["Employee numbers of only those employees whose age is the maximum.", "Employee numbers of only those employees whose age is more than the age of exactly one other employee.",
   "Employee numbers of all employees whose age is not the minimum.", "Employee numbers of all employees whose age is the minimum."], "C",
  "The join keeps an employee if there is at least one other employee who is younger. That is everyone except those with the minimum age.")

q(29, "coa", "MCQ", 2, r"""A 12-bit Hamming codeword with 8 data bits and 4 check bits is $d_8d_7d_6d_5c_8d_4d_3d_2c_4d_1c_2c_1$ (even parity), where:

| $d_8$ | $d_7$ | $d_6$ | $d_5$ | $d_4$ | $d_3$ | $d_2$ | $d_1$ |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 0 | x | 0 | 1 | 0 | 1 |

| $c_8$ | $c_4$ | $c_2$ | $c_1$ |
|---|---|---|---|
| y | 0 | 1 | 0 |

Which one of the following choices gives the correct values of x and y?""",
  ["x is 0 and y is 0.", "x is 0 and y is 1.", "x is 1 and y is 0.", "x is 1 and y is 1."], "A",
  r"""Positions from the right: 1 = $c_1$, 2 = $c_2$, 3 = $d_1$, 4 = $c_4$, 5 = $d_2$, 6 = $d_3$, 7 = $d_4$, 8 = $c_8$, 9 = $d_5$, 10 = $d_6$, 11 = $d_7$, 12 = $d_8$.
- $c_1$ covers 1, 3, 5, 7, 9, 11: $0 + 1 + 0 + 0 + x + 1$ must be even, so $x = 0$.
- $c_8$ covers 8–12: $y + 0 + 0 + 1 + 1$ must be even, so $y = 0$.""")

q(30, "algo", "MCQ", 2, r"Consider the recurrence $T(n) = T(n/2) + T(2n/5) + 7n$ for $n > 0$, and $T(0) = 1$. Which one of the following options is correct?",
  [r"$T(n) = \Theta(n^{5/2})$", r"$T(n) = \Theta(n \log n)$", r"$T(n) = \Theta(n)$", r"$T(n) = \Theta((\log n)^{5/2})$"], "C",
  r"Each level of the recursion does at most $\frac12 + \frac25 = 0.9$ times the work of the level above. The costs form a decreasing geometric series dominated by the top level, so $T(n) = \Theta(n)$.")

q(31, "cd", "MCQ", 2, r"""Consider the following context-free grammar where the set of terminals is $\{a, b, c, d, f\}$:
$S \to d\,a\,T \mid R\,f$
$T \to a\,S \mid b\,a\,T \mid \epsilon$
$R \to c\,a\,T\,R \mid \epsilon$

The following is a partially-filled LL(1) parsing table:

| | a | b | c | d | f | ＄ (end) |
|---|---|---|---|---|---|---|
| S | | | ① | S → daT | ② | |
| T | T → aS | T → baT | ③ | | T → ε | ④ |
| R | | | R → caTR | | R → ε | |

Which one of the following choices represents the correct combination for the numbered cells ("blank" means empty)?""",
  ["① S → Rf  ② S → Rf  ③ T → ε  ④ T → ε", "① blank  ② S → Rf  ③ T → ε  ④ T → ε",
   "① S → Rf  ② blank  ③ blank  ④ T → ε", "① blank  ② S → Rf  ③ blank  ④ blank"], "A",
  r"""- FIRST($Rf$) $= \{c, f\}$, so $S \to Rf$ goes in both (S, c) and (S, f).
- $T \to \epsilon$ goes under FOLLOW(T). T ends S, and S ends T, so FOLLOW(T) includes FOLLOW(S) = {＄}. T also appears before R in $R \to caTR$, so it includes FIRST(R) $= \{c\}$ and FOLLOW(R) $= \{f\}$.
- So $T \to \epsilon$ goes in (T, c) and (T, ＄).""")

q(32, "db", "MCQ", 2, r"""Let $r_i(z)$ and $w_i(z)$ denote read and write operations on data item z by transaction $T_i$. Consider the two schedules:
$S_1: r_1(x)\,r_1(y)\,r_2(x)\,r_2(y)\,w_2(y)\,w_1(x)$
$S_2: r_1(x)\,r_2(x)\,r_2(y)\,w_2(y)\,r_1(y)\,w_1(x)$
Which one of the following options is correct?""",
  [r"$S_1$ is conflict serializable, and $S_2$ is not conflict serializable.", r"$S_1$ is not conflict serializable, and $S_2$ is conflict serializable.",
   r"Both $S_1$ and $S_2$ are conflict serializable.", r"Neither $S_1$ nor $S_2$ is conflict serializable."], "B",
  r"""- $S_1$: $r_1(y)$ before $w_2(y)$ gives $T_1 \to T_2$, and $r_2(x)$ before $w_1(x)$ gives $T_2 \to T_1$. That is a cycle, so it is not serializable.
- $S_2$: $r_2(x)$ before $w_1(x)$ and $w_2(y)$ before $r_1(y)$ both give $T_2 \to T_1$. There is no cycle, so it is serializable.""")

q(33, "db", "MCQ", 2, r"""Consider the relation $R(P, Q, S, T, X, Y, Z, W)$ with functional dependencies $PQ \to X$, $P \to YX$, $Q \to Y$, $Y \to ZW$. Consider two decompositions:
$D_1$: $R = [(P,Q,S,T);\ (P,T,X);\ (Q,Y);\ (Y,Z,W)]$
$D_2$: $R = [(P,Q,S);\ (T,X);\ (Q,Y);\ (Y,Z,W)]$
Which one of the following options is correct?""",
  [r"$D_1$ is a lossless decomposition, but $D_2$ is a lossy decomposition.", r"$D_1$ is a lossy decomposition, but $D_2$ is a lossless decomposition.",
   r"Both $D_1$ and $D_2$ are lossless decompositions.", r"Both $D_1$ and $D_2$ are lossy decompositions."], "A",
  r"""- $D_1$: Join (PQST) with (PTX) on PT. Since $P \to X$, PT is a key of PTX, so the join is lossless. Then join (QY) on Q ($Q \to Y$), then (YZW) on Y ($Y \to ZW$). Each step is lossless.
- $D_2$: (T, X) shares no attribute with the other parts, so joining it is a cross product. That is lossy.""")

q(34, "dm", "MCQ", 2, "Let G be a group of order 6, and H be a subgroup of G such that 1 < |H| < 6. Which one of the following options is correct?",
  ["Both G and H are always cyclic.", "G may not be cyclic, but H is always cyclic.", "G is always cyclic, but H may not be cyclic.", "Both G and H may not be cyclic."], "B",
  r"$S_3$ has order 6 and is not cyclic, so G may not be cyclic. By Lagrange, $|H|$ is 2 or 3, which are primes, and every group of prime order is cyclic.")

q(35, "em", "MCQ", 2, r"""Consider the two statements.
$S_1$: There exist random variables X and Y such that $\big(\mathbb{E}[(X - \mathbb{E}(X))(Y - \mathbb{E}(Y))]\big)^2 > \text{Var}[X]\,\text{Var}[Y]$
$S_2$: For all random variables X and Y, $\text{Cov}[X, Y] = \mathbb{E}\big[\,|X - \mathbb{E}[X]|\;|Y - \mathbb{E}[Y]|\,\big]$
Which one of the following choices is correct?""",
  [r"Both $S_1$ and $S_2$ are true.", r"$S_1$ is true, but $S_2$ is false.", r"$S_1$ is false, but $S_2$ is true.", r"Both $S_1$ and $S_2$ are false."], "D",
  r"$S_1$ says $\text{Cov}^2 > \text{Var}\cdot\text{Var}$, which the Cauchy–Schwarz inequality forbids. $S_2$ would make covariance always ≥ 0, but covariance can be negative (e.g. $Y = -X$). Both are false.")

q(36, "dm", "MCQ", 2, r"""Let $G = (V, E)$ be an undirected unweighted connected graph. Its diameter is $\text{diam}(G) = \max_{u,v} \{\text{length of the shortest path between } u \text{ and } v\}$. Let M be the adjacency matrix of G. Define graph $G_2$ on the same vertices with adjacency matrix N, where $N_{ij} = 1$ if $M_{ij} > 0$ or $P_{ij} > 0$ (with $P = M^2$), and 0 otherwise.
Which one of the following statements is true?""",
  [r"$\text{diam}(G_2) \le \lceil \text{diam}(G)/2 \rceil$", r"$\lceil \text{diam}(G)/2 \rceil < \text{diam}(G_2) < \text{diam}(G)$",
   r"$\text{diam}(G_2) = \text{diam}(G)$", r"$\text{diam}(G) < \text{diam}(G_2) \le 2\,\text{diam}(G)$"], "A",
  r"In $G_2$, two vertices are adjacent if they are within distance 2 in G. A shortest path of length $d$ can be covered two steps at a time, so the new distance is $\lceil d/2 \rceil$.")

q(37, "pds", "MCQ", 2, """Consider the following ANSI C program.
```c
#include <stdio.h>
int main()
{
    int i, j, count;
    count = 0;
    i = 0;
    for (j = -3; j <= 3; j++)
    {
        if ((j >= 0) && (i++))
            count = count + j;
    }
    count = count + i;
    printf("%d", count);
    return 0;
}
```
Which one of the following options is correct?""",
  ["The program will not compile successfully.", "The program will compile successfully and output 10 when executed.",
   "The program will compile successfully and output 8 when executed.", "The program will compile successfully and output 13 when executed."], "B",
  """For negative j, `&&` short-circuits and `i++` never runs.
- j = 0: `i++` returns 0 (false), and i becomes 1.
- j = 1, 2, 3: `i++` returns a non-zero value, so count becomes 1 + 2 + 3 = 6, and i becomes 4.
- Finally count = 6 + 4 = **10**.""")

q(39, "toc", "MCQ", 2, r"""For a Turing machine M, $\langle M \rangle$ denotes its encoding. Consider:
$L_1 = \{\langle M \rangle \mid M$ takes more than 2021 steps on all inputs$\}$
$L_2 = \{\langle M \rangle \mid M$ takes more than 2021 steps on some input$\}$
Which one of the following options is correct?""",
  [r"Both $L_1$ and $L_2$ are decidable.", r"$L_1$ is decidable and $L_2$ is undecidable.", r"$L_1$ is undecidable and $L_2$ is decidable.", r"Both $L_1$ and $L_2$ are undecidable."], "A",
  "In 2021 steps a machine can read at most the first 2021 symbols. So we only need to run M for 2021 steps on the finitely many inputs of length ≤ 2021, and that answers both questions.")

q(40, "algo", "MSQ", 2, r"""Define $R_n$ as the maximum amount earned by cutting a rod of length n meters into one or more pieces of integer length and selling them. For $i > 0$, let p[i] be the price of a piece of length i: p[1] = 1, p[2] = 5, p[3] = 8, p[4] = 9, p[5] = 10, p[6] = 17, p[7] = 18.
Which of the following statements is/are correct about $R_7$?""",
  [r"$R_7 = 18$", r"$R_7 = 19$", r"$R_7$ is achieved by three different solutions.", r"$R_7$ cannot be achieved by a solution consisting of three pieces."], "A,C",
  r"Checking all cuts, the best is 18, reached by {7}, {6, 1} (17 + 1) and {2, 2, 3} (5 + 5 + 8). There are three solutions, and one of them has three pieces.")

q(41, "algo", "MSQ", 2, "An articulation point in a connected graph is a vertex whose removal (with its edges) disconnects the graph. Let T be a DFS tree obtained by doing DFS in a connected undirected graph G. Which of the following options is/are correct?",
  ["Root of T can never be an articulation point in G.", "Root of T is an articulation point in G if and only if it has 2 or more children.",
   "A leaf of T can be an articulation point in G.", "If u is an articulation point in G such that x is an ancestor of u in T and y is a descendant of u in T, then all paths from x to y in G must pass through u."], "B",
  "An undirected DFS has no cross edges, so the root's subtrees connect only through the root. The root is a cut vertex exactly when it has 2 or more children. Removing a leaf leaves the rest of the tree connected, and (D) fails because a back edge can bypass u for some descendants.")

q(42, "dl", "MSQ", 2, r"Consider the Boolean expression $F = (X + Y + Z)(\overline{X} + Y)(\overline{Y} + Z)$. Which of the following Boolean expressions is/are equivalent to $\overline{F}$ (complement of F)?",
  [r"$(\overline{X} + \overline{Y} + \overline{Z})(X + \overline{Y})(Y + \overline{Z})$", r"$X\overline{Y} + \overline{Z}$",
   r"$(X + \overline{Z})(\overline{Y} + \overline{Z})$", r"$X\overline{Y} + Y\overline{Z} + \overline{X}\,\overline{Y}\,\overline{Z}$"], "B,C,D",
  r"""By De Morgan, $\overline{F} = \overline{X}\,\overline{Y}\,\overline{Z} + X\overline{Y} + Y\overline{Z}$, which is option D.
From the truth table, $\overline F = 1$ exactly when $Z = 0$, or when $X = 1, Y = 0$. That is $X\overline{Y} + \overline{Z}$ (option B), and option C, $(X + \overline Z)(\overline Y + \overline Z)$, expands to the same thing.
- Option A is just F with every literal complemented, not $\overline F$.""")

q(43, "dm", "MSQ", 2, "A relation R is said to be *circular* if aRb and bRc together imply cRa. Which of the following options is/are correct?",
  ["If a relation S is reflexive and symmetric, then S is an equivalence relation.", "If a relation S is circular and symmetric, then S is an equivalence relation.",
   "If a relation S is reflexive and circular, then S is an equivalence relation.", "If a relation S is transitive and circular, then S is an equivalence relation."], "C",
  r"""For **reflexive + circular**:
- **Symmetric:** from aRb and bRb, circularity gives bRa.
- **Transitive:** aRb and bRc give cRa, and symmetry turns that into aRc.

The other combinations don't guarantee reflexivity (e.g. the empty relation), so only C always gives an equivalence relation.""")

q(44, "cn", "MSQ", 2, "A TCP server application listens on port P on host S. A TCP client is connected to the server. While the connection was active, the server machine S crashed and rebooted. Assume the client does not use the TCP keepalive timer. Which of the following behaviors is/are possible?",
  ["If the client was waiting to receive a packet, it may wait indefinitely.", "The TCP server application on S can listen on P after reboot.",
   "If the client sends a packet after the server reboot, it will receive a RST segment.", "If the client sends a packet after the server reboot, it will receive a FIN segment."], "A,B,C",
  "The rebooted server has no record of the old connection. A client that only waits never finds out, so it may wait forever. The server can listen on P again. A segment for the unknown connection gets a RST, not a FIN (FIN is only sent for a graceful close).")

q(45, "cn", "MSQ", 2, "Hosts P and Q are connected through a router R. The MTU of the link P–R is 1500 bytes and of R–Q is 820 bytes. A TCP segment of size 1400 bytes is sent from P to Q through R, with IP identification value 0x1234. The IP header size is 20 bytes, and the Don't Fragment (DF) flag is not set. Which of the following statements is/are correct?",
  ["Two fragments are created at R and the IP datagram size carrying the second fragment is 620 bytes.", "If the second fragment is lost, R will resend the fragment with the IP identification value 0x1234.",
   "If the second fragment is lost, P is required to resend the whole TCP segment.", "TCP destination port can be determined by analysing *only* the second fragment."], "A,C",
  """- Each fragment on the R–Q link can carry 800 bytes of data (820 − 20, a multiple of 8). The 1400 bytes split into 800 + 600, so the second datagram is 620 bytes.
- IP doesn't retransmit fragments. A lost fragment means TCP at P must resend the whole segment.
- The TCP header, which holds the ports, is only in the first fragment.""")

q(46, "os", "MSQ", 2, """Consider the following pseudocode, where S is a semaphore initialized to 5 in line 2 and counter is a shared variable initialized to 0 in line 1. The increment in line 7 is *not* atomic.
```
1. int counter = 0;
2. Semaphore S = init(5);
3. void parop(void)
4. {
5.     wait(S);
6.     wait(S);
7.     counter++;
8.     signal(S);
9.     signal(S);
10.}
```
If five threads execute parop concurrently, which of the following program behavior(s) is/are possible?""",
  ["The value of counter is 5 after all the threads successfully complete the execution of parop.", "The value of counter is 1 after all the threads successfully complete the execution of parop.",
   "The value of counter is 0 after all the threads successfully complete the execution of parop.", "There is a deadlock involving all the threads."], "A,B,D",
  """- **5:** If the threads run one after another, every increment counts.
- **1:** Up to two threads can be inside together, so increments can be lost. A chain of overlapping lost updates can leave just 1.
- **0:** Impossible, because whichever increment finishes last writes at least 1.
- **Deadlock:** If all five threads do their first `wait`, S becomes 0 and every thread blocks on its second `wait`.""")

q(48, "pds", "NAT", 2, """Consider the following ANSI C function:
```c
int SimpleFunction(int Y[], int n, int x)
{
    int total = Y[0], loopIndex;
    for (loopIndex = 1; loopIndex <= n - 1; loopIndex++)
        total = x * total + Y[loopIndex];
    return total;
}
```
Let Z be an array of 10 elements with Z[i] = 1 for all 0 ≤ i ≤ 9. The value returned by SimpleFunction(Z, 10, 2) is ______.""", ans=[1023, 1023],
  exp=r"This is Horner's rule evaluating $1 + 2 + 2^2 + \dots + 2^9$, i.e. the binary number 1111111111. That equals $2^{10} - 1 = 1023$.")

q(49, "cn", "NAT", 2, """Consider the sliding window flow-control protocol between a sender and a receiver over a full-duplex error-free link. Assume:
- Processing time for data frames at the receiver and ACK frames at the sender is negligible.
- The sender has infinitely many frames to send.
- Data frames are 2,000 bits and acknowledgement frames are 10 bits.
- The link rate in each direction is 1 Mbps.
- The one-way propagation delay is 100 milliseconds.

The minimum value of the sender's window size (in frames, rounded to the nearest integer) needed to achieve a link utilization of 50% is ______.""", ans=[50, 52],
  exp=r"""- Data frame transmission time: $2000/10^6 = 2$ ms. ACK: 0.01 ms.
- One cycle $= 2 + 100 + 0.01 + 100 = 202.01$ ms.
- Utilisation $= \frac{W \times 2}{202.01} = 0.5$, so $W \approx 50.5$, i.e. about **51** frames.""")

q(50, "cd", "NAT", 2, """Consider the following C code segment:
```c
a = b + c;
e = a + 1;
d = b + c;
f = d + 1;
g = e + f;
```
In a compiler, this code segment is represented internally as a directed acyclic graph (DAG). The number of nodes in the DAG is ______.""", ans=[6, 6],
  exp="""The leaves are `b`, `c` and `1`. Then:
- one `+` node for `b + c` (shared by a and d),
- one `+` node for `(b + c) + 1` (shared by e and f, since d is the same node as a),
- one `+` node for `g = e + f`, with both operands pointing to the same node.

That is 3 + 3 = **6** nodes.""")

q(51, "toc", "NAT", 2, r"""A pushdown automaton over input alphabet $\{a, b\}$ with stack alphabet $\{\#, A\}$ has states $q_0$ (start), $q_1$, $q_2$ and $q_3$ (accepting). A label "$x, X \to Y$" means: read $x$, pop $X$, push $Y$.
- $q_0 \to q_1$ on $\epsilon, \epsilon \to \#$
- $q_1$ loops on $a, \epsilon \to A$
- $q_1 \to q_2$ on $\epsilon, \epsilon \to \epsilon$
- $q_2$ loops on $b, A \to \epsilon$
- $q_2 \to q_3$ on $\epsilon, A \to A$

The number of strings of length 100 accepted by this PDA is ______.""", ans=[50, 50],
  exp=r"""Each $a$ pushes an A and each $b$ pops one. To reach $q_3$, at least one A must remain, so the PDA accepts $a^m b^n$ with $m > n$.
With $m + n = 100$ and $m > n$: $m = 51, 52, \dots, 100$, which gives **50** strings.""")

q(52, "em", "NAT", 2, r"""The largest eigenvalue of the matrix $\begin{pmatrix}0&1&1&1\\1&0&1&1\\1&1&0&1\\1&1&1&0\end{pmatrix}$ is ______.""",
  ans=[3, 3], exp=r"The matrix is $J - I$, where $J$ is the all-ones matrix. $J$ has eigenvalues 4, 0, 0, 0, so $J - I$ has 3, −1, −1, −1. The largest is **3** (the all-ones vector: each row sums to 3).")

q(53, "coa", "NAT", 2, "A five-stage pipeline has stage delays of 150, 120, 150, 160 and 140 nanoseconds. The registers between the pipeline stages have a delay of 5 nanoseconds each. The total time to execute 100 independent instructions on this pipeline, assuming no pipeline stalls, is ______ nanoseconds.",
  ans=[17160, 17160], exp=r"Cycle time $= 160 + 5 = 165$ ns (slowest stage plus register delay). Cycles $= 5 + 99 = 104$, so total $= 104 \times 165 = 17160$ ns.")

q(54, "em", "NAT", 2, "A sender transmits a signal H or L with probabilities 0.1 and 0.9. The receiver gets: H as H with probability 0.3 and H as L with probability 0.7; L as H with probability 0.8 and L as L with probability 0.2.\n\nIf the received signal is H, the probability that the transmitted signal was H (rounded to 2 decimal places) is ______.",
  ans=[0.04, 0.04], exp=r"""By Bayes' rule: $P(\text{sent }H \mid \text{got }H) = \frac{0.1 \times 0.3}{0.1 \times 0.3 + 0.9 \times 0.8} = \frac{0.03}{0.75} = 0.04$.""")

q(55, "coa", "NAT", 2, """Consider the following instruction sequence, where R1, R2 and R3 are general purpose registers and MEMORY[X] is the content of memory location X:

| Instruction | Semantics | Size (bytes) |
|---|---|---|
| MOV R1, (5000) | R1 ← MEMORY[5000] | 4 |
| MOV R2, (R3) | R2 ← MEMORY[R3] | 4 |
| ADD R2, R1 | R2 ← R1 + R2 | 2 |
| MOV (R3), R2 | MEMORY[R3] ← R2 | 4 |
| INC R3 | R3 ← R3 + 1 | 2 |
| DEC R1 | R1 ← R1 − 1 | 2 |
| BNZ 1004 | Branch if not zero to address 1004 | 2 |
| HALT | Stop | 1 |

MEMORY[5000] = 10 and R3 = 3000. Each of the memory locations 3000 to 3010 contains 50. The program starts at memory location 1000, and memory is byte addressable. After the program runs, the content of memory location 3010 is ______.""", ans=[50, 50],
  exp="""The loop starts at address 1004 (the second instruction) and runs while R1 counts down from 10 to 1, which is 10 iterations. Each iteration updates MEMORY[R3] and then moves R3 forward by 1.

So locations 3000–3009 are changed, and 3010 is never touched. It still holds **50**.""")
