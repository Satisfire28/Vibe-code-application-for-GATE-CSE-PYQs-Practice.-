from common import make
Q, _q = make(2017, "2017 Set 2")
# In this paper's key, CS questions are 1-55 and GA questions 56-65; GA ones are labelled "GA Q1".."GA Q10" here.


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


q = _q

q(1, "dl", "MCQ", 1, "The representation of a 16-bit unsigned integer X in hexadecimal is BCA9. The representation of X in octal is",
  ["571244", "736251", "571247", "136251"], "D",
  "BCA9 = 1011 1100 1010 1001. Regroup in 3s from the right: 1 011 110 010 101 001, which is **136251**.")
q(2, "pds", "MCQ", 1, """Match the following:
(P) `static char var;`  (Q) `m = malloc(10); m = NULL;`  (R) `char *ptr[10];`  (S) `register int var1;`
(i) Sequence of memory locations to store addresses  (ii) A variable located in data section of memory  (iii) Request to allocate a CPU register to store data  (iv) A lost memory which cannot be freed""",
  ["P→ii, Q→iv, R→i, S→iii", "P→ii, Q→i, R→iv, S→iii", "P→ii, Q→iv, R→iii, S→i", "P→iii, Q→iv, R→i, S→ii"], "A",
  "Static variables live in the data section. Overwriting the malloc pointer leaks the block. An array of pointers stores addresses. `register` asks for a CPU register.")
q(3, "algo", "MCQ", 1, "Match the algorithms with their time complexities: (P) Towers of Hanoi with n disks, (Q) Binary search on n sorted numbers, (R) Heap sort on n numbers in the worst case, (S) Addition of two n × n matrices; (i) Θ(n²) (ii) Θ(n log n) (iii) Θ(2ⁿ) (iv) Θ(log n).",
  ["P→iii, Q→iv, R→i, S→ii", "P→iv, Q→iii, R→i, S→ii", "P→iii, Q→iv, R→ii, S→i", "P→iv, Q→iii, R→ii, S→i"], "C",
  "Hanoi takes 2ⁿ − 1 moves, binary search log n, heap sort n log n, and adding matrices touches n² entries.")
q(4, "toc", "MCQ", 1, r"Let $L_1, L_2$ be any two context-free languages and R any regular language. Which are CORRECT? I. $L_1 \cup L_2$ is CF. II. $\overline{L_1}$ is CF. III. $L_1 - R$ is CF. IV. $L_1 \cap L_2$ is CF.",
  ["I, II and IV only", "I and III only", "II and IV only", "I only"], "B",
  r"CFLs are closed under union, and $L_1 - R = L_1 \cap \overline{R}$ is CFL ∩ regular, which is CF. They are not closed under complement or intersection.")
q(5, "cd", "MCQ", 1, "Match the input (left) to the compiler phase that processes it (right): (P) Syntax tree, (Q) Character stream, (R) Intermediate representation, (S) Token stream; (i) Code generator, (ii) Syntax analyzer, (iii) Semantic analyzer, (iv) Lexical analyzer.",
  ["P→ii, Q→iii, R→iv, S→i", "P→ii, Q→i, R→iii, S→iv", "P→iii, Q→iv, R→i, S→ii", "P→i, Q→iv, R→ii, S→iii"], "C",
  "The lexer reads characters, the parser reads tokens, the semantic analyser works on the syntax tree, and the code generator works on the IR.")
q(6, "cd", "MCQ", 1, "Which statements about parsers are CORRECT? I. Canonical LR is more powerful than SLR. II. SLR is more powerful than LALR. III. SLR is more powerful than Canonical LR.",
  ["I only", "II only", "III only", "II and III only"], "A", "The order of power is CLR(1) ⊃ LALR(1) ⊃ SLR(1).")
q(7, "os", "MCQ", 1, "Which of the following is/are shared by all the threads in a process? I. Program counter II. Stack III. Address space IV. Registers",
  ["I and II only", "III only", "IV only", "III and IV only"], "B", "Each thread has its own PC, stack and registers. They share the address space.")
q(8, "os", "MCQ", 1, "In a file allocation system, which allocation scheme(s) can be used if no external fragmentation is allowed? I. Contiguous II. Linked III. Indexed",
  ["I and III only", "II only", "III only", "II and III only"], "D",
  "Linked and indexed allocation can use any free block, so there is no external fragmentation. Contiguous allocation needs runs of adjacent blocks.")
q(9, "cn", "MCQ", 1, "Statements about RIP and OSPF in an IPv4 network: I: RIP uses distance vector routing. II: RIP packets are sent using UDP. III: OSPF packets are sent using TCP. IV: OSPF operation is based on link-state routing. Which are CORRECT?",
  ["I and IV only", "I, II and III only", "I, II and IV only", "II, III and IV only"], "C",
  "RIP is distance-vector over UDP port 520. OSPF is link-state and runs directly over IP (protocol 89), not TCP.")
q(10, "em", "MCQ", 1, r"If $f(x) = R\sin\left(\frac{\pi x}{2}\right) + S$, $f'\left(\frac12\right) = \sqrt2$ and $\int_0^1 f(x)\,dx = \frac{2R}{\pi}$, then the constants R and S are, respectively,",
  [r"$\frac2\pi$ and $\frac{16}{\pi}$", r"$\frac2\pi$ and 0", r"$\frac4\pi$ and 0", r"$\frac4\pi$ and $\frac{16}{\pi}$"], "C",
  r"$f'(x) = \frac{R\pi}{2}\cos\frac{\pi x}{2}$, so $f'(\tfrac12) = \frac{R\pi}{2\sqrt2} = \sqrt2$, giving $R = \frac4\pi$. Also $\int_0^1 f = \frac{2R}{\pi} + S$, which must equal $\frac{2R}{\pi}$, so $S = 0$.")
q(11, "dm", "MCQ", 1, "Let p, q and r be \"It is raining\", \"It is cold\" and \"It is pleasant\". The statement \"It is not raining and it is pleasant, and it is not pleasant only if it is raining and it is cold\" is represented by",
  [r"$(\lnot p \wedge r) \wedge (\lnot r \to (p \wedge q))$", r"$(\lnot p \wedge r) \wedge ((p \wedge q) \to \lnot r)$", r"$(\lnot p \wedge r) \vee ((p \wedge q) \to \lnot r)$", r"$(\lnot p \wedge r) \vee (r \to (p \wedge q))$"], "A",
  r"\"A only if B\" means A → B. Here A = not pleasant ($\lnot r$) and B = raining and cold ($p \wedge q$). Joined by *and* with $\lnot p \wedge r$.")
q(12, "coa", "MCQ", 1, "Given the IEEE-754 single precision number 0 01111100 11011010000000000000000, the decimal value closest to it is",
  [r"$1.45 \times 10^1$", r"$1.45 \times 10^{-1}$", r"$2.27 \times 10^{-1}$", r"$2.27 \times 10^1$"], "C",
  r"Exponent $124 - 127 = -3$, mantissa $1.1101101_2 \approx 1.852$. Value $\approx 1.852 / 8 \approx 0.231$, closest to $2.27 \times 10^{-1}$.")
q(13, "pds", "MCQ", 1, "A circular queue is implemented with a singly linked list (each node has a value and a next pointer). Two external pointers FRONT and REAR point to the front and rear nodes. For insertion and deletion in O(1): I. The next pointer of the front node points to the rear node. II. The next pointer of the rear node points to the front node. Which is/are CORRECT?",
  ["I only", "II only", "Both I and II", "Neither I nor II"], "B",
  "In a circular list the last node links back to the first. Insert after REAR and delete at FRONT, fixing rear→next, both in O(1).")
q(14, "pds", "MCQ", 1, """Consider the following C function:
```c
void printxy(int x, int y) {
    int *ptr;
    x = 0;
    ptr = &x;
    y = *ptr;
    *ptr = 1;
    printf("%d,%d", x, y);
}
```
The output of invoking printxy(1, 1) is""", ["0,0", "0,1", "1,0", "1,1"], "C",
  "y copies the 0 that x held at that moment. Then x is set to 1 through ptr. Output: 1,0.")
q(15, "algo", "MCQ", 1, "BFS is implemented using a queue on an undirected graph with edges M–N, N–O, M–R, M–Q, N–Q, O–Q, O–P and Q–P. Which one of the following is a possible order of visiting the nodes?",
  ["MNOPQR", "NQMPOR", "QMNROP", "POQNMR"], "D",
  "From P: neighbours Q and O. From O: N. From Q: M. Then R from M. That gives POQNMR. The others visit a vertex before one of its BFS predecessors is processed (e.g. MNOPQR reaches P from O before Q and R).")
q(16, "toc", "MCQ", 1, r"""Identify the language generated by the grammar with start symbol S:
$S \to XY$
$X \to aX \mid a$
$Y \to aYb \mid \epsilon$""",
  [r"$\{a^mb^n \mid m \ge n, n > 0\}$", r"$\{a^mb^n \mid m \ge n, n \ge 0\}$", r"$\{a^mb^n \mid m > n, n \ge 0\}$", r"$\{a^mb^n \mid m > n, n > 0\}$"], "C",
  r"X gives $a^k$ with $k \ge 1$, and Y gives $a^jb^j$ with $j \ge 0$. So the string has $k + j$ a's and $j$ b's: $m > n \ge 0$.")
q(17, "db", "MCQ", 1, "An ER model has entity types A and B connected by a relationship R which has no attributes of its own. Under which condition can the relational table for R be merged with that of A?",
  ["R is one-to-many and the participation of A in R is total.", "R is one-to-many and the participation of A in R is partial.",
   "R is many-to-one and the participation of A in R is total.", "R is many-to-one and the participation of A in R is partial."], "C",
  "If each A relates to at most one B (many-to-one), B's key can be stored as a column of A. Total participation means that column is never null.")
q(18, "cn", "MCQ", 1, "A Linux machine supports connected UDP sockets (UDP sockets on which connect has been called). I. A connected UDP socket can be used to communicate with multiple peers simultaneously. II. A process can successfully call connect again on an already connected UDP socket. Which is/are CORRECT?",
  ["I only", "II only", "Both I and II", "Neither I nor II"], "B",
  "Connecting a UDP socket fixes a single peer. Calling connect again is allowed and simply changes (or dissolves) that association.")
q(19, "db", "NAT", 1, """Consider tables T1(P, Q) and T2(R, S):

T1: (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8)
T2: (2,2), (8,3), (3,2), (9,7), (5,7), (7,2)

In T1, P is the primary key and Q is a foreign key referencing R in T2, with on-delete cascade and on-update cascade. In T2, R is the primary key and S is a foreign key referencing P in T1, with on-delete set NULL and on-update cascade. To delete the record (3, 8) from T1, the number of additional records that need to be deleted from T1 is ______.""",
  ans=[0, 0], exp="Deleting P = 3 affects T2 row (8, 3), whose S references 3. That FK is on-delete set NULL, so S becomes NULL and the row stays. Nothing cascades back into T1: **0**.")
q(20, "cn", "NAT", 1, "The maximum number of IPv4 router addresses that can be listed in the record route (RR) option field of an IPv4 header is ______.",
  ans=[9, 9], exp="The options field is at most 40 bytes. RR uses 3 bytes (type, length, pointer), leaving 37 bytes, which fit ⌊37/4⌋ = **9** addresses.")
q(21, "dm", "NAT", 1, "Consider the set X = {a, b, c, d, e} under the partial ordering R = {(a,a), (a,b), (a,c), (a,d), (a,e), (b,b), (b,c), (b,e), (c,c), (c,e), (d,d), (d,e), (e,e)}. (Its Hasse diagram: a → b → c → e and a → d → e.) The minimum number of ordered pairs that need to be added to R to make (X, R) a lattice is ______.",
  ans=[0, 0], exp="Every pair already has a least upper bound and a greatest lower bound. a is the bottom and e is the top, so for example b and d meet at a and join at e. It is already a lattice: **0**.")
q(22, "em", "NAT", 1, r"Let $P = \begin{pmatrix}1&1&-1\\2&-3&4\\3&-2&3\end{pmatrix}$ and $Q = \begin{pmatrix}-1&-2&-1\\6&12&6\\5&10&5\end{pmatrix}$. Then the rank of P + Q is ______.",
  ans=[2, 2], exp=r"$P + Q = \begin{pmatrix}0&-1&-2\\8&9&10\\8&8&8\end{pmatrix}$. Row 2 − row 3 = (0, 1, 2), which is −row 1. Rows 2 and 3 are independent, so the rank is **2**.")
q(23, "dm", "NAT", 1, "G is an undirected graph with n vertices and 25 edges such that each vertex of G has degree at least 3. Then the maximum possible value of n is ______.",
  ans=[16, 16], exp="The degree sum is 2 × 25 = 50 and must be ≥ 3n, so n ≤ 16.")
q(24, "dl", "NAT", 1, r"Consider the quadratic equation $x^2 - 13x + 36 = 0$ with coefficients in a base b. The solutions of this equation in the same base b are x = 5 and x = 6. Then b = ______.",
  ans=[8, 8], exp=r"The sum of the roots is $(13)_b = b + 3 = 11$, so $b = 8$. Check the product: $(36)_8 = 30 = 5 \times 6$ ✓.")
q(25, "toc", "NAT", 1, r"The minimum possible number of states of a DFA that accepts $L = \{w_1aw_2 \mid w_1, w_2 \in \{a, b\}^*, |w_1| = 2, |w_2| \ge 3\}$ is ______.",
  ans=[8, 8], exp="Count the first 2 symbols (3 states: 0, 1, 2 read). The third symbol must be a, otherwise go to a dead state. Then count 0, 1, 2, ≥3 more symbols (4 states). 3 + 1 + 4 = **8**.")
q(26, "em", "MCQ", 2, r"P and Q are considering applying for a job. The probability that P applies is $\frac14$, the probability that P applies given that Q applies is $\frac12$, and the probability that Q applies given that P applies is $\frac13$. Then the probability that P does not apply given that Q does not apply is",
  [r"$\frac45$", r"$\frac56$", r"$\frac78$", r"$\frac{11}{12}$"], "A",
  r"""$P(P \cap Q) = \frac14 \cdot \frac13 = \frac1{12}$, so $P(Q) = \frac{1/12}{1/2} = \frac16$.
$P(P \cup Q) = \frac14 + \frac16 - \frac1{12} = \frac13$.
$P(\bar P \mid \bar Q) = \frac{1 - 1/3}{1 - 1/6} = \frac{2/3}{5/6} = \frac45$.""")
q(27, "dl", "MCQ", 2, "If w, x, y, z are Boolean variables, which one of the following is INCORRECT?",
  [r"$wx + w(x + y) + x(x + y) = x + wy$", r"$\overline{w\bar x(y + \bar z) + \bar w x} = \bar w + x + \bar y z$", r"$(w\bar x(y + x\bar z) + \bar w\bar x)y = x\bar y$", r"$(w + y)(wxy + wyz) = wxy + wyz$"], "C",
  r"In (C) the left side is multiplied by y, so it is 0 whenever $y = 0$. But $x\bar y$ is 1 when $x = 1, y = 0$. They can't be equal.")
q(28, "dl", "MCQ", 2, r"Given $f(w, x, y, z) = \sum_m(0, 1, 2, 3, 7, 8, 10) + \sum_d(5, 6, 11, 15)$, where d denotes don't-care terms, which is a minimum product-of-sums form of f?",
  [r"$(\bar w + \bar z)(\bar x + z)$", r"$(\bar w + z)(x + z)$", r"$(w + z)(\bar x + z)$", r"$(w + \bar z)(\bar x + z)$"], "A",
  r"The zeros are 4, 9, 12, 13 and 14 (plus don't cares). Cover them with two big groups: $w = 1, z = 1$ gives the clause $(\bar w + \bar z)$, and $x = 1, z = 0$ gives $(\bar x + z)$. Each listed 1 satisfies both clauses.")
q(29, "coa", "MCQ", 2, "In a two-level cache system, the access times of L1 and L2 are 1 and 8 clock cycles. The miss penalty from L2 to main memory is 18 clock cycles. The miss rate of L1 is twice that of L2. The average memory access time is 2 cycles. The miss rates of L1 and L2 respectively are:",
  ["0.111 and 0.056", "0.056 and 0.111", "0.0892 and 0.1784", "0.1784 and 0.0892"], "A",
  r"$1 + m_1(8 + 18m_2) = 2$ with $m_1 = 2m_2$ gives $36m_2^2 + 16m_2 - 1 = 0$, so $m_2 = \frac{4}{72} \approx 0.056$ and $m_1 \approx 0.111$.")
q(30, "algo", "MCQ", 2, r"Consider the recurrence $T(n) = 2T(\sqrt n) + 1$ for $n > 2$, and $T(n) = 2$ for $0 < n \le 2$. Then T(n) in Θ notation is",
  [r"$\Theta(\log\log n)$", r"$\Theta(\log n)$", r"$\Theta(\sqrt n)$", r"$\Theta(n)$"], "B",
  r"Let $n = 2^m$ and $S(m) = T(2^m)$. Then $S(m) = 2S(m/2) + 1 = \Theta(m) = \Theta(\log n)$.")
q(31, "em", "MCQ", 2, r"For a discrete random variable X with $P(X = j) = p_j$, $j \in \{0, \dots, N\}$, define $g_X(z) = \sum_{j=0}^N p_jz^j$. For a certain random variable Y there is $\beta \in [0, 1]$ such that $g_Y(z) = (1 - \beta + \beta z)^N$. The expectation of Y is",
  [r"$N\beta(1 - \beta)$", r"$N\beta$", r"$N(1 - \beta)$", r"Not expressible in terms of N and β alone"], "B",
  r"$E[Y] = g_Y'(1) = N\beta(1 - \beta + \beta)^{N-1} = N\beta$. (Y is Binomial(N, β).)")
q(32, "cd", "MCQ", 2, """Consider the expression grammar G:
```
E -> E - T | T
T -> T + F | F
F -> (E) | id
```
Which of the following grammars is not left recursive, but is equivalent to G?""",
  ["E → E − T | T; T → T + F | F; F → (E) | id", "E → TE′; E′ → −TE′ | ε; T → T + F | F; F → (E) | id",
   "E → TX; X → −TX | ε; T → FY; Y → +FY | ε; F → (E) | id", "E → TX | (TX); X → −TX | +TX | ε; T → id"], "C",
  "Remove both left recursions with the standard rewrite A → βA′, A′ → αA′ | ε. Only C does it for both E and T while keeping the same language. B still has T → T + F, and D changes the language.")
q(33, "os", "MCQ", 2, """A system shares 9 tape drives. Current allocation and maximum requirement:

| Process | Current Allocation | Maximum Requirement |
|---|---|---|
| P1 | 3 | 7 |
| P2 | 1 | 6 |
| P3 | 3 | 5 |

Which best describes the current state of the system?""", ["Safe, Deadlocked", "Safe, Not Deadlocked", "Not Safe, Deadlocked", "Not Safe, Not Deadlocked"], "B",
  "2 drives are free. The remaining needs are P1 4, P2 5 and P3 2. P3 can finish (free becomes 5), then P1 (8), then P2. A safe sequence exists, so the system is not deadlocked.")
q(34, "cn", "MCQ", 2, "A binary code has only four valid codewords: 00000, 01011, 10101, 11110. Let p be the minimum Hamming distance of the code and q the maximum number of erroneous bits that can be corrected. Then p and q are",
  ["p=3 and q=1", "p=3 and q=2", "p=4 and q=1", "p=4 and q=2"], "A",
  "The pairwise distances are 3, 3, 4, 4, 3, 3, so p = 3. It can correct ⌊(3 − 1)/2⌋ = 1 error.")
q(35, "cn", "MCQ", 2, r"Hosts X and Y are connected by a direct link of $10^6$ bits/s. They are 10,000 km apart and the propagation speed is $2 \times 10^8$ m/s. X sends a 50,000-byte file to Y as one large message. Let the transmission and propagation delays be p ms and q ms. Then",
  ["p=50 and q=100", "p=50 and q=400", "p=100 and q=50", "p=400 and q=50"], "D",
  r"$p = \frac{400{,}000 \text{ bits}}{10^6} = 400$ ms and $q = \frac{10^7 \text{ m}}{2 \times 10^8} = 50$ ms.")
q(36, "pds", "MCQ", 2, "The pre-order traversal of a binary search tree is 12, 8, 6, 2, 7, 9, 10, 16, 15, 19, 17, 20. Then the post-order traversal is:",
  ["2, 6, 7, 8, 9, 10, 12, 15, 16, 17, 19, 20", "2, 7, 6, 10, 9, 8, 15, 17, 20, 19, 16, 12", "7, 2, 6, 8, 9, 10, 20, 17, 19, 15, 16, 12", "7, 6, 2, 10, 9, 8, 15, 16, 17, 20, 19, 12"], "B",
  "The root is 12. Left subtree: 8 with children 6 (2, 7) and 9 (right child 10), giving postorder 2 7 6 10 9 8. Right subtree: 16 with children 15 and 19 (17, 20), giving 15 17 20 19 16. Then 12.")
q(37, "pds", "MCQ", 2, """This C fragment is meant to divide x by y using repeated subtraction; x, y, q and r are all unsigned int.
```c
while (r >= y) {
    r = r - y;
    q = q + 1;
}
```
Which condition on the variables before the fragment ensures the loop terminates in a state satisfying x == (y*q + r)?""",
  ["(q == r) && (r == 0)", "(x > 0) && (r == x) && (y > 0)", "(q == 0) && (r == x) && (y > 0)", "(q == 0) && (y > 0)"], "C",
  "The invariant x = y·q + r must hold at the start: with q = 0 that needs r = x. y > 0 guarantees r keeps shrinking, so the loop ends.")
q(38, "algo", "MCQ", 2, """Consider the following C function.
```c
int fun(int n) {
    int i, j;
    for(i = 1; i <= n; i++) {
        for (j = 1; j < n; j += i) {
            printf(" %d %d", i, j);
        }
    }
}
```
Time complexity of fun in Θ notation is""", [r"$\Theta(n\sqrt n)$", r"$\Theta(n^2)$", r"$\Theta(n\log n)$", r"$\Theta(n^2\log n)$"], "C",
  r"For each i the inner loop runs about $n/i$ times. $\sum_i n/i = n \cdot H_n = \Theta(n\log n)$.")
q(39, "toc", "MCQ", 2, r"""Let δ be the transition function and $\hat\delta$ the extended transition function of the ε-NFA below (q0 is the start state):

| δ | ε | a | b |
|---|---|---|---|
| q0 | {q2} | {q1} | {q0} |
| q1 | {q2} | {q2} | {q3} |
| q2 | {q0} | ∅ | ∅ |
| q3 | ∅ | ∅ | {q2} |

Then $\hat\delta(q_2, aba)$ is""", [r"$\emptyset$", r"$\{q_0, q_1, q_3\}$", r"$\{q_0, q_1, q_2\}$", r"$\{q_0, q_2, q_3\}$"], "C",
  r"""- Start: ε-closure(q2) = {q2, q0}.
- On a: {q1}, whose closure is {q1, q2, q0}.
- On b: {q0, q3}, whose closure is {q0, q2, q3}.
- On a: {q1}, whose closure is $\{q_0, q_1, q_2\}$.""")
q(40, "toc", "MCQ", 2, r"""Consider the languages:
$L_1 = \{a^p \mid p$ is a prime number$\}$, $L_2 = \{a^nb^mc^{2m} \mid n, m \ge 0\}$, $L_3 = \{a^nb^nc^{2n} \mid n \ge 0\}$, $L_4 = \{a^nb^n \mid n \ge 1\}$.
Which are CORRECT? I. $L_1$ is context-free but not regular. II. $L_2$ is not context-free. III. $L_3$ is not context-free but recursive. IV. $L_4$ is deterministic context-free.""",
  ["I, II and IV only", "II and III only", "I and IV only", "III and IV only"], "D",
  r"$L_1$ is not even CF. $L_2$ is CF (one push/pop matching between b and c). $L_3$ needs two matchings, so it is not CF but is decidable. $L_4$ is a DCFL.")
q(41, "toc", "MCQ", 2, """Which of the following decision problems are undecidable?
I. Given a regular expression R and a string w, is w ∈ L(R)?
II. Given a context-free grammar G, is L(G) = ∅?
III. Given a context-free grammar G, is L(G) = Σ* for some alphabet Σ?
IV. Given a Turing machine M and a string w, is w ∈ L(M)?""",
  ["I and IV only", "II and III only", "II, III and IV only", "III and IV only"], "D",
  "Regex membership and CFG emptiness are decidable. CFG universality and TM membership are undecidable.")
q(42, "dl", "MCQ", 2, """The next state table of a 2-bit saturating up-counter is:

| Q1 Q0 | Q1⁺ Q0⁺ |
|---|---|
| 00 | 01 |
| 01 | 10 |
| 10 | 11 |
| 11 | 11 |

The counter uses T flip-flops. The expressions for T1 and T0 are""",
  [r"$T_1 = Q_1Q_0$, $T_0 = \bar Q_1\bar Q_0$", r"$T_1 = \bar Q_1Q_0$, $T_0 = \bar Q_1 + \bar Q_0$", r"$T_1 = Q_1 + Q_0$, $T_0 = \bar Q_1 + \bar Q_0$", r"$T_1 = \bar Q_1Q_0$, $T_0 = Q_1 + Q_0$"], "B",
  r"T = Q ⊕ Q⁺. T1 is 1 only for state 01, giving $\bar Q_1Q_0$. T0 is 1 for 00, 01 and 10 (every state except 11), giving $\bar Q_1 + \bar Q_0$.")
q(43, "pds", "NAT", 2, """Consider the following C program, where swap(&x, &y) exchanges x and y.
```c
int main() {
    int array[] = {3, 5, 1, 4, 6, 2};
    int done = 0;
    int i;
    while (done == 0) {
        done = 1;
        for (i=0; i<=4; i++) {
            if (array[i] < array[i+1]) {
                swap(&array[i], &array[i+1]);
                done = 0;
            }
        }
        for (i=5; i>=1; i--) {
            if (array[i] > array[i-1]) {
                swap(&array[i], &array[i-1]);
                done = 0;
            }
        }
    }
    printf("%d", array[3]);
}
```
The output of the program is ______.""", ans=[3, 3],
  exp="This is a two-way bubble sort into descending order, ending with 6 5 4 3 2 1. array[3] = **3**.")
q(44, "db", "NAT", 2, r"""Two transactions are
$T_1: r_1(X)\,w_1(X)\,r_1(Y)\,w_1(Y)$
$T_2: r_2(Y)\,w_2(Y)\,r_2(Z)\,w_2(Z)$
The total number of conflict serializable schedules that can be formed by $T_1$ and $T_2$ is ______.""", ans=[54, 54],
  exp="""They conflict only on Y, and there are 70 interleavings in all.
- **Equivalent to T2 → T1:** T2's r2(Y) w2(Y) must both come before T1's r1(Y). Counting interleavings with w2(Y) before r1(Y) gives 53.
- **Equivalent to T1 → T2:** T1's w1(Y) is its last operation, so all of T1 must come first. That is just the 1 serial schedule.

Total **54**.""")
q(45, "coa", "NAT", 2, """Read access times and hit ratios:

| Cache | Read access time (ns) | Hit ratio |
|---|---|---|
| I-cache | 2 | 0.8 |
| D-cache | 2 | 0.9 |
| L2-cache | 8 | 0.9 |

Main memory read access time is 90 ns. Caches use referred-word-first read policy and write back; all are direct mapped, and dirty bits are always 0. In a program, 60% of memory reads are instruction fetches and 40% are operand fetches. The average read access time in ns (up to 2 decimal places) is ______.""",
  ans=[4.72, 4.72], exp=r"""L2 path: $8 + 0.1 \times 90 = 17$ ns.
- Instruction reads: $2 + 0.2 \times 17 = 5.4$
- Data reads: $2 + 0.1 \times 17 = 3.7$

Average $= 0.6(5.4) + 0.4(3.7) = 4.72$ ns.""")
q(46, "db", "NAT", 2, """The table top_scorer(player, country, goals) contains:
Klose, Germany, 16; Ronaldo, Brazil, 15; G Müller, Germany, 14; Fontaine, France, 13; Pelé, Brazil, 12; Klinsmann, Germany, 11; Kocsis, Hungary, 11; Batistuta, Argentina, 10; Cubillas, Peru, 10; Lato, Poland, 10; Lineker, England, 10; T Müller, Germany, 10; Rahn, Germany, 10.
```sql
SELECT ta.player FROM top_scorer AS ta
WHERE ta.goals > ALL (SELECT tb.goals
                      FROM top_scorer AS tb
                      WHERE tb.country = 'Spain')
AND   ta.goals > ANY (SELECT tc.goals
                      FROM top_scorer AS tc
                      WHERE tc.country = 'Germany')
```
The number of tuples returned is ______.""", ans=[7, 7],
  exp="There are no Spain rows, so `> ALL` of an empty set is true for everyone. `> ANY` of the Germany goals (minimum 10) means goals > 10. Klose, Ronaldo, G Müller, Fontaine, Pelé, Klinsmann and Kocsis qualify: **7**.")
q(47, "dm", "NAT", 2, r"If the ordinary generating function of a sequence $\{a_n\}_{n=0}^\infty$ is $\frac{1+z}{(1-z)^3}$, then $a_3 - a_0$ is equal to ______.",
  ans=[15, 15], exp=r"$\frac{1}{(1-z)^3}$ has coefficients $\binom{n+2}{2}$: 1, 3, 6, 10. So $a_n = \binom{n+2}{2} + \binom{n+1}{2}$, giving $a_0 = 1$ and $a_3 = 10 + 6 = 16$. Difference **15**.")
q(48, "em", "NAT", 2, r"If a random variable X has a Poisson distribution with mean 5, then the expectation $E[(X + 2)^2]$ equals ______.",
  ans=[54, 54], exp=r"$E[X^2] = \text{Var} + \text{mean}^2 = 5 + 25 = 30$. $E[(X+2)^2] = 30 + 4 \times 5 + 4 = 54$.")
q(49, "db", "NAT", 2, "In a B+ tree, the search-key value is 8 bytes long, the block size is 512 bytes and the block pointer size is 2 bytes. The maximum order of the B+ tree is ______.",
  ans=[52, 52], exp=r"An internal node with $p$ pointers has $p - 1$ keys: $2p + 8(p - 1) \le 512$, so $10p \le 520$ and $p = 52$.")
q(50, "algo", "NAT", 2, "A message uses characters from {P, Q, R, S, T} with probabilities P 0.22, Q 0.34, R 0.17, S 0.19, T 0.08. If a 100-character message is encoded using Huffman coding, the expected length of the encoded message in bits is ______.",
  ans=[225, 225], exp="""Merge the smallest each time: T + R = 0.25, then S + P = 0.41, then 0.25 + Q = 0.59, then the root.
Code lengths are T 3, R 3, Q 2, S 2, P 2. Average = 3(0.25) + 2(0.75) = 2.25 bits, so 100 characters take **225** bits.""")
q(51, "os", "NAT", 2, """Processes (priority 0 is highest; no I/O bursts):

| Process | Arrival (ms) | Burst (ms) | Priority |
|---|---|---|---|
| P1 | 0 | 11 | 2 |
| P2 | 5 | 28 | 0 |
| P3 | 12 | 2 | 3 |
| P4 | 2 | 10 | 1 |
| P5 | 9 | 16 | 4 |

The average waiting time (ms) of all the processes using preemptive priority scheduling is ______.""", ans=[29, 29],
  exp="""Timeline: P1 0–2, P4 2–5, P2 5–33, P4 33–40, P1 40–49, P3 49–51, P5 51–67.
Waiting time = completion − arrival − burst: P1 38, P2 0, P3 37, P4 28, P5 42. Total 145, average **29**.""")
q(52, "em", "NAT", 2, r"If the characteristic polynomial of a 3 × 3 real matrix M is $\lambda^3 - 4\lambda^2 + a\lambda + 30$ ($a \in \mathbb{R}$), and one eigenvalue of M is 2, then the largest among the absolute values of the eigenvalues of M is ______.",
  ans=[5, 5], exp=r"Put λ = 2: $8 - 16 + 2a + 30 = 0$, so $a = -11$. Then $\lambda^3 - 4\lambda^2 - 11\lambda + 30 = (\lambda - 2)(\lambda - 5)(\lambda + 3)$. The largest absolute value is **5**.")
q(53, "coa", "NAT", 2, r"A machine has a byte addressable main memory of $2^{32}$ bytes divided into blocks of 32 bytes. A direct mapped cache with 512 cache lines is used. The size of the tag field in bits is ______.",
  ans=[18, 18], exp="Offset 5 bits, index 9 bits: tag = 32 − 9 − 5 = **18**.")
q(54, "pds", "NAT", 2, """Consider the following C program.
```c
#include<stdio.h>
int main() {
    int m = 10;
    int n, n1;
    n = ++m;
    n1 = m++;
    n--;
    --n1;
    n -= n1;
    printf("%d", n);
    return 0;
}
```
The output of the program is ______.""", ans=[0, 0], exp="n = 11 (m becomes 11). n1 = 11 (m becomes 12). Then n = 10 and n1 = 10, so n − n1 = **0**.")
q(55, "pds", "NAT", 2, """Consider the following C program.
```c
#include<stdio.h>
#include<string.h>
int main() {
    char* c = "GATECSIT2017";
    char* p = c;
    printf("%d", (int)strlen(c+2[p]-6[p]-1));
    return 0;
}
```
The output of the program is ______.""", ans=[2, 2],
  exp="`2[p]` is `p[2]` = 'T' (84) and `6[p]` is `p[6]` = 'I' (73). So c + 84 − 73 − 1 = c + 10, which points to \"17\". strlen gives **2**.")

ga(1, "MCQ", 1, "Choose the option with words that are not synonyms.", ["aversion, dislike", "luminous, radiant", "plunder, loot", "yielding, resistant"], "D",
   "*Yielding* and *resistant* are opposites. The other pairs mean the same thing.")
ga(2, "MCQ", 1, "Saturn is __________ to be seen on a clear night with the naked eye.", ["enough bright", "bright enough", "as enough bright", "bright as enough"], "B",
   "*Enough* goes after an adjective: *bright enough to be seen*.")
ga(3, "MCQ", 1, "Five buildings V, W, X, Y and Z are in a row (not necessarily in that order). V is to the West of W. Z is to the East of X and the West of V. W is to the West of Y. Which is the building in the middle?",
   ["V", "W", "X", "Y"], "A", "From west to east: X, Z, V, W, Y. The middle one is **V**.")
ga(4, "MCQ", 1, "A test has twenty questions worth 100 marks in total. Multiple choice questions are worth 3 marks each and essay questions 11 marks each. How many multiple choice questions does the exam have?",
   ["12", "15", "18", "19"], "B", "m + e = 20 and 3m + 11e = 100. Substituting e = 20 − m: 220 − 8m = 100, so m = **15**.")
ga(5, "MCQ", 1, "There are 3 red socks, 4 green socks and 3 blue socks. You choose 2 socks. The probability that they are of the same colour is",
   ["1/5", "7/30", "1/4", "4/15"], "D", r"$\frac{\binom32 + \binom42 + \binom32}{\binom{10}{2}} = \frac{3 + 6 + 3}{45} = \frac{4}{15}$.")
ga(6, "MCQ", 2, "\"We lived in a culture that denied any merit to literary works, considering them important only when they were handmaidens to something seemingly more urgent – namely ideology. This was a country where all gestures, even the most private, were interpreted in political terms.\" The author's belief that ideology is not as important as literature is revealed by the word:",
   ["'culture'", "'seemingly'", "'urgent'", "'political'"], "B", "*Seemingly* more urgent shows the author doubts that ideology really matters more.")
ga(7, "MCQ", 2, "There are three boxes: one contains apples, another oranges, and the last both apples and oranges. All three are known to be incorrectly labelled. If you may open just one box and inspect only one fruit, which box would you open to determine the contents of all three boxes?",
   ["The box labelled 'Apples'", "The box labelled 'Apples and Oranges'", "The box labelled 'Oranges'", "Cannot be determined"], "B",
   "The box labelled \"Apples and Oranges\" must hold only one kind. One fruit from it tells you which kind, and the wrong labels then force the other two boxes.")
ga(8, "MCQ", 2, r"X is a 30 digit number starting with the digit 4 followed by the digit 7. Then the number $X^3$ will have",
   ["90 digits", "91 digits", "92 digits", "93 digits"], "A", r"$X \approx 4.7 \times 10^{29}$, and $4.7^3 \approx 103.8$, so $X^3 \approx 1.04 \times 10^{89}$, which has **90** digits.")
ga(9, "MCQ", 2, r"The number of roots of $e^x + 0.5x^2 - 2 = 0$ in the range [−5, 5] is", ["0", "1", "2", "3"], "C",
   r"Let $f(x) = e^x + 0.5x^2 - 2$. $f(-5) \approx 10.5 > 0$, $f(0) = -1 < 0$ and $f(5) > 0$. f is convex ($f'' > 0$), so it crosses zero exactly **2** times.")
