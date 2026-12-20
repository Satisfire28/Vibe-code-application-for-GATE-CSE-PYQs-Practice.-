from common import make
Q, q = make(2022)
# Skipped: Q5, Q10, Q22, Q50 (need figures)

q(1, "ga", "MCQ", 1, "The _________ is too high for it to be considered _________.",
  ["fair / fare", "faer / fair", "fare / fare", "fare / fair"], "D",
  "*Fare* is the price of a ticket, and *fair* means reasonable: \"The fare is too high for it to be considered fair.\"")

q(2, "ga", "MCQ", 1, r"""A function $y(x)$ is defined on $[0, 1]$ as:
$y(x) = 2$ if $0 \le x < \frac13$
$y(x) = 3$ if $\frac13 \le x < \frac34$
$y(x) = 1$ if $\frac34 \le x \le 1$

Which one of the following is the area under the curve for the interval [0, 1]?""",
  [r"$\frac56$", r"$\frac65$", r"$\frac{13}{6}$", r"$\frac{6}{13}$"], "C",
  r"Add the three rectangles: $2 \cdot \frac13 + 3 \cdot \frac{5}{12} + 1 \cdot \frac14 = \frac{8}{12} + \frac{15}{12} + \frac{3}{12} = \frac{26}{12} = \frac{13}{6}$.")

q(3, "ga", "MCQ", 1, r"Let $r$ be a root of the equation $x^2 + 2x + 6 = 0$. Then the value of $(r+2)(r+3)(r+4)(r+5)$ is",
  ["51", "−51", "126", "−126"], "D",
  r"""Pair the factors: $(r+2)(r+5) = r^2 + 7r + 10$ and $(r+3)(r+4) = r^2 + 7r + 12$.
Use $r^2 = -2r - 6$: these become $5r + 4$ and $5r + 6$.
Product $= 25r^2 + 50r + 24 = 25(-2r - 6) + 50r + 24 = -126$.""")

q(4, "ga", "MCQ", 1, """Given below are four statements.
Statement 1: All students are inquisitive.
Statement 2: Some students are inquisitive.
Statement 3: No student is inquisitive.
Statement 4: Some students are not inquisitive.

Find the two statements that CANNOT BE TRUE simultaneously, assuming that there is at least one student in the class.""",
  ["Statement 1 and Statement 3", "Statement 1 and Statement 2", "Statement 2 and Statement 4", "Statement 3 and Statement 4"], "A",
  "If there is at least one student, \"all are inquisitive\" and \"none is inquisitive\" directly contradict each other. Each of the other pairs can be true together.")

q(6, "ga", "MCQ", 2, "Some people believe that \"what gets measured, improves\". Some others believe that \"what gets measured, gets gamed\". One possible reason for the difference in the beliefs is the work culture in organizations. In organizations with good work culture, metrics help improve outcomes. However, the same metrics are counterproductive in organizations with poor work culture.\n\nWhich one of the following is the CORRECT logical inference based on the passage?",
  ["Metrics are useful in organizations with poor work culture", "Metrics are useful in organizations with good work culture",
   "Metrics are always counterproductive in organizations with good work culture", "Metrics are never useful in organizations with good work culture"], "B",
  "The passage says metrics help improve outcomes where the work culture is good, which is option B. The other options contradict it.")

q(7, "ga", "MCQ", 2, "In a recently conducted national entrance test, boys constituted 65% of those who appeared for the test. Girls constituted the remaining candidates and they accounted for 60% of the qualified candidates.\n\nWhich one of the following is the correct logical inference?",
  ["Equal number of boys and girls qualified", "Equal number of boys and girls appeared for the test",
   "The number of boys who appeared for the test is less than the number of girls who appeared",
   "The number of boys who qualified the test is less than the number of girls who qualified"], "D",
  "Girls are 60% of those who qualified, so boys are 40%. Fewer boys qualified than girls.")

q(8, "ga", "MCQ", 2, "A box contains five balls of the same size and shape: three green and two orange. Balls are drawn one at a time. If a green ball is drawn, it is not replaced. If an orange ball is drawn, it is replaced with another orange ball.\n\nThe first ball is drawn. What is the probability of getting an orange ball in the next draw?",
  [r"$\frac12$", r"$\frac{8}{25}$", r"$\frac{19}{50}$", r"$\frac{23}{50}$"], "D",
  r"""- First ball green ($\frac35$): 4 balls remain, 2 orange, so $\frac24$.
- First ball orange ($\frac25$): it is replaced, so still 2 orange out of 5: $\frac25$.

$P = \frac35 \cdot \frac12 + \frac25 \cdot \frac25 = \frac{15}{50} + \frac{8}{50} = \frac{23}{50}$.""")

q(9, "ga", "MCQ", 2, """The corners and mid-points of the sides of a triangle are named using the distinct letters P, Q, R, S, T and U, but not necessarily in the same order. Consider the following statements:
- The line joining P and R is parallel to the line joining Q and S.
- P is placed on the side opposite to the corner T.
- S and U cannot be placed on the same side.

Which one of the following statements is correct?""",
  ["P cannot be placed at a corner", "S cannot be placed at a corner", "U cannot be placed at a mid-point", "R cannot be placed at a corner"], "B",
  r"""Among these 6 points, the only parallel lines are a midline (joining two mid-points) and the opposite side.
- If QS is the midline, S is a mid-point.
- Otherwise PR is the midline around some corner X, and Q, S lie on the opposite side YZ. P is the mid-point of XY or XZ, so T is the far corner of that side (Z or Y). Then {Q, S} are the other corner of YZ and the mid-point of YZ, and U is the corner X. If S were a corner, S and U would share a side, which is not allowed.

Either way S is a mid-point, so it cannot be a corner.""")

q(11, "algo", "MCQ", 1, r"Which one of the following statements is TRUE for all positive functions $f(n)$?",
  [r"$f(n^2) = \Theta(f(n)^2)$, when $f(n)$ is a polynomial", r"$f(n^2) = o(f(n)^2)$",
   r"$f(n^2) = O(f(n)^2)$, when $f(n)$ is an exponential function", r"$f(n^2) = \Omega(f(n)^2)$"], "A",
  r"""- For a polynomial with leading term $n^k$: $f(n^2) \approx n^{2k}$ and $f(n)^2 \approx n^{2k}$, so they are $\Theta$ of each other.
- For an exponential like $2^n$: $f(n^2) = 2^{n^2}$, which is far bigger than $(2^n)^2 = 2^{2n}$, so (C) fails.
- (B) and (D) fail for $f(n) = \log n$-type or constant cases.""")

q(12, "toc", "MCQ", 1, """A finite automaton has a non-accepting start state S and two accepting states X and Y, with these transitions:
- S –a→ X, and X has a self-loop on b
- X –b→ S
- S –b→ Y, and Y has a self-loop on a
- Y –a→ S

Which one of the following regular expressions correctly represents the language of this automaton?""",
  [r"$ab^*bab^* + ba^*aba^*$", r"$(ab^*b)^*ab^* + (ba^*a)^*ba^*$", r"$(ab^*b + ba^*a)^*(a^* + b^*)$", r"$(ba^*a + ab^*b)^*(ab^* + ba^*)$"], "D",
  r"""A trip from S back to S is either $ab^*b$ (through X) or $ba^*a$ (through Y). Repeat such trips any number of times, then end in an accepting state: $ab^*$ (at X) or $ba^*$ (at Y).

That gives $(ab^*b + ba^*a)^*(ab^* + ba^*)$, which is option D. Option C wrongly accepts the empty string, since S is not accepting.""")

q(13, "cd", "MCQ", 1, "Which one of the following statements is TRUE?",
  ["The LALR(1) parser for a grammar G cannot have reduce-reduce conflict if the LR(1) parser for G does not have reduce-reduce conflict.",
   "Symbol table is accessed only during the lexical analysis phase.",
   "Data flow analysis is necessary for run-time memory management.",
   "LR(1) parsing is sufficient for deterministic context-free languages."], "D",
  "Every deterministic CFL has an LR(1) grammar. (A) is false because merging LR(1) states into LALR(1) can create new reduce-reduce conflicts. (B) is false because the symbol table is used in many phases. (C) is false because data-flow analysis is a compile-time optimisation.")

q(14, "db", "MCQ", 1, "In a relational data model, which one of the following statements is TRUE?",
  ["A relation with only two attributes is always in BCNF.", "If all attributes of a relation are prime attributes, then the relation is in BCNF.",
   "Every relation has at least one non-prime attribute.", "BCNF decompositions preserve functional dependencies."], "A",
  "With attributes A and B, any non-trivial FD is A → B or B → A, and its left side is then a key. So the relation is always in BCNF. All-prime relations are in 3NF but not necessarily BCNF, and BCNF decomposition can lose dependencies.")

q(15, "pds", "MCQ", 1, "Consider the problem of reversing a singly linked list (e.g. 1 → 2 → 3 → 4 becomes 4 → 3 → 2 → 1). Which one of the following statements is TRUE about the time complexity of algorithms that solve this problem in O(1) space?",
  [r"The best algorithm for the problem takes $\theta(n)$ time in the worst case.", r"The best algorithm for the problem takes $\theta(n \log n)$ time in the worst case.",
   r"The best algorithm for the problem takes $\theta(n^2)$ time in the worst case.", "It is not possible to reverse a singly linked list in O(1) space."], "A",
  "Walk the list once with three pointers (prev, curr, next) and flip each `next` pointer. That is one pass with constant extra space, and you must touch every node anyway, so it is Θ(n).")

q(16, "algo", "MCQ", 1, r"Suppose we are given $n$ keys, $m$ hash table slots, and two simple uniform hash functions $h_1$ and $h_2$. Our hashing scheme uses $h_1$ for the odd keys and $h_2$ for the even keys. What is the expected number of keys in a slot?",
  [r"$\frac{m}{n}$", r"$\frac{n}{m}$", r"$\frac{2n}{m}$", r"$\frac{n}{2m}$"], "B",
  r"Each key, odd or even, lands in any slot with probability $\frac1m$, since both functions are uniform. So the expected load per slot is $\frac{n}{m}$.")

q(17, "coa", "MCQ", 1, "Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?",
  ["DMA based I/O transfer", "Interrupt driven I/O transfer", "Polling based I/O transfer", "Programmed I/O transfer"], "A",
  "With DMA, the controller copies whole blocks directly to memory without the CPU handling each word, so bulk transfers are fastest.")

q(18, "dl", "MCQ", 1, "Let R1 and R2 be two 4-bit registers that store numbers in 2's complement form. For the operation R1 + R2, which one of the following gives an arithmetic overflow?",
  ["R1 = 1011 and R2 = 1110", "R1 = 1100 and R2 = 1010", "R1 = 0011 and R2 = 0100", "R1 = 1001 and R2 = 1111"], "B",
  r"""The 4-bit range is −8 to 7.
- (A) $-5 + (-2) = -7$ ✓
- (B) $-4 + (-6) = -10$, out of range, so overflow
- (C) $3 + 4 = 7$ ✓
- (D) $-7 + (-1) = -8$ ✓""")

q(19, "os", "MCQ", 1, """Threads T1, T2 and T3 run on a single processor and are synchronized using binary semaphores S1, S2 and S3 with standard wait() and signal(). They can be context switched in any order at any time.
```
T1                T2                T3
while(true){      while(true){      while(true){
  wait(S3);         wait(S1);         wait(S2);
  print("C");       print("B");       print("A");
  signal(S2); }     signal(S3); }     signal(S1); }
```
Which initialization of the semaphores would print the sequence BCABCABCA...?""",
  ["S1 = 1; S2 = 1; S3 = 1", "S1 = 1; S2 = 1; S3 = 0", "S1 = 1; S2 = 0; S3 = 0", "S1 = 0; S2 = 1; S3 = 1"], "C",
  "B must come first, so only T2 may start: S1 = 1 and the others 0. Then T2 signals S3 (C prints), T1 signals S2 (A prints), T3 signals S1 (B again), and so on.")

q(20, "em", "MCQ", 1, r"""Consider matrices $A_{m\times n}$, $B_{n\times m}$, $C_{n\times n}$ and $D_{n\times n}$.
Statement 1: $\text{tr}(AB) = \text{tr}(BA)$
Statement 2: $\text{tr}(CD) = \text{tr}(DC)$
Which one of the following holds?""",
  ["Statement 1 is correct and Statement 2 is wrong.", "Statement 1 is wrong and Statement 2 is correct.",
   "Both Statement 1 and Statement 2 are correct.", "Both Statement 1 and Statement 2 are wrong."], "C",
  r"$\text{tr}(AB) = \sum_i\sum_j a_{ij}b_{ji} = \text{tr}(BA)$ whenever both products are defined, even if $AB$ ($m\times m$) and $BA$ ($n \times n$) have different sizes. Both statements are true.")

q(21, "pds", "MCQ", 1, """What is printed by the following ANSI C program?
```c
#include<stdio.h>
int main(int argc, char *argv[])
{
    int x = 1, z[2] = {10, 11};
    int *p = NULL;
    p = &x;
    *p = 10;
    p = &z[1];
    *(&z[0] + 1) += 3;
    printf("%d, %d, %d\\n", x, z[0], z[1]);
    return 0;
}
```""", ["1, 10, 11", "1, 10, 14", "10, 14, 11", "10, 10, 14"], "D",
  "`*p = 10` changes x to 10. `&z[0] + 1` is `&z[1]`, so z[1] becomes 11 + 3 = 14. z[0] is unchanged, so the output is 10, 10, 14.")

q(23, "toc", "MSQ", 1, "Which of the following statements is/are TRUE?",
  ["Every subset of a recursively enumerable language is recursive.",
   r"If a language $L$ and its complement $\overline{L}$ are both recursively enumerable, then $L$ must be recursive.",
   "Complement of a context-free language must be recursive.",
   r"If $L_1$ and $L_2$ are regular, then $L_1 \cap L_2$ must be deterministic context-free."], "B,C,D",
  r"""- **(A) False:** $\Sigma^*$ is RE, and it has non-recursive subsets such as the halting problem.
- **(B) True:** Run both recognisers in parallel. One of them always accepts, so we can decide.
- **(C) True:** Every CFL is recursive, and recursive languages are closed under complement.
- **(D) True:** $L_1 \cap L_2$ is regular, and every regular language is a DCFL.""")

q(24, "coa", "MSQ", 1, "Let WB and WT be two set associative cache organizations that use LRU for block replacement. WB is a write-back cache and WT is a write-through cache. Which of the following statements is/are FALSE?",
  ["Each cache block in WB and WT has a dirty bit.", "Every write hit in WB leads to a data transfer from cache to main memory.",
   "Eviction of a block from WT will not lead to data transfer from cache to main memory.", "A read miss in WB will never lead to eviction of a dirty block from WB."], "A,B,D",
  """- **(A) False:** Write-through keeps memory updated at all times, so it needs no dirty bit.
- **(B) False:** Write-back only writes to memory on eviction, not on every hit.
- **(C) True:** In WT, memory is already up to date, so eviction writes nothing.
- **(D) False:** A read miss can evict a dirty block, which then has to be written back.""")

q(25, "db", "MSQ", 1, r"""Consider the relations Employee(<u>eId</u>, Name), Brand(<u>bId</u>, bName), Own(<u>eId</u>, <u>bId</u>).
Which of the following relational algebra expressions return the set of eIds who own all the brands?""",
  [r"$\Pi_{eId}(\Pi_{eId,bId}(Own) \,/\, \Pi_{bId}(Brand))$",
   r"$\Pi_{eId}(Own) - \Pi_{eId}\big((\Pi_{eId}(Own) \times \Pi_{bId}(Brand)) - \Pi_{eId,bId}(Own)\big)$",
   r"$\Pi_{eId}(\Pi_{eId,bId}(Own) \,/\, \Pi_{bId}(Own))$",
   r"$\Pi_{eId}\big((\Pi_{eId}(Own) \times \Pi_{bId}(Own)) \,/\, \Pi_{bId}(Brand)\big)$"], "A,B",
  r"""- **(A)** is the standard division: owners paired with every brand in Brand.
- **(B)** is division written out. Take all (owner, brand) combinations, remove those that actually exist to get the missing pairs, then remove anyone with a missing pair.
- **(C)** divides by brands that appear in Own, which may not be all brands.
- **(D)** divides a full cross product, which returns every owner.""")

q(26, "os", "MSQ", 1, "Which of the following statements is/are TRUE with respect to deadlocks?",
  ["Circular wait is a necessary condition for the formation of deadlock.",
   "In a system where each resource has more than one instance, a cycle in its wait-for graph indicates the presence of a deadlock.",
   "If the current allocation of resources to processes leads the system to unsafe state, then deadlock will necessarily occur.",
   "In the resource-allocation graph of a system, if every edge is an assignment edge, then the system is not in deadlock state."], "A,D",
  """- **(A) True:** Circular wait is one of the four Coffman conditions.
- **(B) False:** With multiple instances, a cycle is necessary but not sufficient for deadlock.
- **(C) False:** An unsafe state only means deadlock *may* happen.
- **(D) True:** If there are only assignment edges, no process is waiting, so there is no deadlock.""")

q(27, "dm", "MSQ", 1, "Which of the following statements is/are TRUE for a group G?",
  [r"If for all $x, y \in G$, $(xy)^2 = x^2y^2$, then G is commutative.", r"If for all $x \in G$, $x^2 = 1$, then G is commutative. Here, 1 is the identity element of G.",
   "If the order of G is 2, then G is commutative.", "If G is commutative, then a subgroup of G need not be commutative."], "A,B,C",
  r"""- **(A):** $xyxy = xxyy$; cancel $x$ on the left and $y$ on the right to get $yx = xy$.
- **(B):** Every element is its own inverse, so $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$.
- **(C):** A group of prime order is cyclic, hence abelian.
- **(D) False:** A subgroup of an abelian group inherits commutativity.""")

q(28, "pds", "NAT", 1, "Suppose a binary search tree with 1000 distinct elements is also a complete binary tree. The tree is stored using the array representation of binary heap trees, with array indices starting at 0. The 3rd largest element of the tree is stored at index ______.",
  ans=[509, 509], exp=r"""Children of index $i$ are $2i+1$ and $2i+2$, and the last index is 999.
- **Largest:** follow right children 0 → 2 → 6 → 14 → 30 → 62 → 126 → 254 → 510 (510's child would be 1022 > 999). So the largest is at 510.
- **2nd largest:** 510 has no left child, so it is its parent, 254.
- **3rd largest:** the maximum of 254's left subtree. Go to 509, then right to 1020, which doesn't exist. So it is at **509**.""")

q(29, "cd", "NAT", 1, r"""Consider the augmented grammar with $\{+, *, (, ), id\}$ as the set of terminals:
$S' \to S$
$S \to S + R \mid R$
$R \to R * P \mid P$
$P \to (S) \mid id$

If $I_0$ is the set of two LR(0) items $\{[S' \to S\,\bullet], [S \to S\,\bullet + R]\}$, then goto(closure($I_0$), +) contains exactly ______ items.""",
  ans=[5, 5], exp=r"""Moving over + gives $S \to S + \bullet R$. Its closure adds:
- $R \to \bullet R * P$ and $R \to \bullet P$
- $P \to \bullet (S)$ and $P \to \bullet id$

That is 1 + 4 = **5** items.""")

q(30, "dm", "NAT", 1, "Consider a simple undirected graph of 10 vertices. If the graph is disconnected, then the maximum number of edges it can have is ______.",
  ans=[36, 36], exp=r"""Keep one vertex isolated and make the other 9 a complete graph: $\binom92 = 36$ edges. Any other split has fewer edges.""")

q(31, "db", "NAT", 1, r"Consider a relation $R(A, B, C, D, E)$ with functional dependencies $AB \to C$, $BC \to D$, $C \to E$. The number of superkeys of R is ______.",
  ans=[8, 8], exp=r"""A and B never appear on a right side, so every key contains both. $AB^+ = ABCDE$, so AB is the only key.
Superkeys are AB plus any subset of {C, D, E}: $2^3 = 8$.""")

q(32, "dm", "NAT", 1, "The number of arrangements of six identical balls in three identical bins is ______.",
  ans=[7, 7], exp="Identical balls in identical bins means partitions of 6 into at most 3 parts: 6, 5+1, 4+2, 3+3, 4+1+1, 3+2+1 and 2+2+2. That is **7**.")

q(33, "coa", "NAT", 1, "A cache memory has a hit rate of 0.8, an access latency of 10 ns and a miss penalty of 100 ns. An optimization reduces the miss rate but increases cache access latency to 15 ns; the miss penalty is unchanged. The minimum hit rate (rounded off to two decimal places) needed after the optimization so that the average memory access time does not increase is ______.",
  ans=[0.85, 0.85], exp=r"""Before: AMAT $= 10 + 0.2 \times 100 = 30$ ns.
After: $15 + (1 - h) \times 100 \le 30$, so $1 - h \le 0.15$ and $h \ge 0.85$.""")

q(34, "em", "NAT", 1, r"The value of $\displaystyle\lim_{x \to 0^+} \frac{\sqrt{x}}{1 - e^{2\sqrt{x}}}$ is ______.",
  ans=[-0.5, -0.5], exp=r"""Let $t = \sqrt x \to 0^+$. Since $e^{2t} \approx 1 + 2t$, the expression is about $\frac{t}{-2t} = -\frac12$.""")

q(35, "cn", "NAT", 1, "Consider the resolution of the domain name www.gate.org.in by a DNS resolver. Assume no resource records are cached anywhere and that the iterative query mechanism is used. The number of DNS query-response pairs involved in completely resolving the domain name is ______.",
  ans=[4, 4], exp="The resolver asks the root server, then the .in server, then the org.in server, then the gate.org.in server, which gives the address of www. That is **4** query-response pairs.")

q(36, "dm", "MCQ", 2, r"""Which one of the following is the closed form for the generating function of the sequence $\{a_n\}_{n \ge 0}$, where $a_n = n + 1$ if $n$ is odd, and $a_n = 1$ otherwise?""",
  [r"$\dfrac{x(1+x^2)}{(1-x^2)^2} + \dfrac{1}{1-x}$", r"$\dfrac{x(3-x^2)}{(1-x^2)^2} + \dfrac{1}{1-x}$",
   r"$\dfrac{2x}{(1-x^2)^2} + \dfrac{1}{1-x}$", r"$\dfrac{x}{(1-x^2)^2} + \dfrac{1}{1-x}$"], "A",
  r"""Write $a_n = 1 + (n \text{ if } n \text{ odd, else } 0)$.
- The 1's give $\frac{1}{1-x}$.
- The odd part is $\sum_k (2k+1)x^{2k+1} = x\sum_k (2k+1)y^k$ with $y = x^2$, which equals $x\cdot\frac{1+y}{(1-y)^2} = \frac{x(1+x^2)}{(1-x^2)^2}$.""")

q(37, "dm", "MCQ", 2, "Consider a simple undirected unweighted graph with at least three vertices. If A is its adjacency matrix, the number of 3-cycles in the graph is given by the trace of",
  [r"$A^3$", r"$A^3$ divided by 2", r"$A^3$ divided by 3", r"$A^3$ divided by 6"], "D",
  r"$(A^3)_{ii}$ counts closed walks of length 3 from $i$. Each triangle is counted 6 times: 3 starting vertices × 2 directions. So the number of triangles is $\text{tr}(A^3)/6$.")

q(38, "os", "MCQ", 2, "Which one of the following statements is FALSE?",
  ["The TLB performs an associative search in parallel on all its valid entries using page number of incoming virtual address.",
   "If the virtual address of a word given by CPU has a TLB hit, but the subsequent search for the word results in a cache miss, then the word will always be present in the main memory.",
   "The memory access time using a given inverted page table is always same for all incoming virtual addresses.",
   "In a system that uses hashed page tables, if two distinct virtual addresses V1 and V2 map to the same value while hashing, then the memory access time of these addresses will not be the same."], "C",
  "An inverted page table is searched (often through a hash with chains), so some addresses are found sooner than others. The access time is not constant. (B) is true because a TLB hit means the page is in memory.")

q(39, "db", "MCQ", 2, r"""Let $R_i(z)$ and $W_i(z)$ denote read and write operations on data element $z$ by transaction $T_i$. Consider the schedule
S: $R_4(x)\,R_2(x)\,R_3(x)\,R_1(y)\,W_1(y)\,W_2(x)\,W_3(y)\,R_4(y)$
Which one of the following serial schedules is conflict equivalent to S?""",
  [r"$T_1 \to T_3 \to T_4 \to T_2$", r"$T_1 \to T_4 \to T_3 \to T_2$", r"$T_4 \to T_1 \to T_3 \to T_2$", r"$T_3 \to T_1 \to T_4 \to T_2$"], "A",
  r"""Conflicting pairs (same item, different transactions, at least one write):
- On x: $R_4, R_3$ before $W_2$ gives $T_4 \to T_2$ and $T_3 \to T_2$.
- On y: $R_1, W_1$ before $W_3$ gives $T_1 \to T_3$. $W_1, W_3$ before $R_4$ gives $T_1 \to T_4$ and $T_3 \to T_4$.

The only order satisfying all of these is $T_1 \to T_3 \to T_4 \to T_2$.""")

q(40, "dl", "MCQ", 2, "A digital display system (DDS) displays the contents of register X. A 16-bit code word loads a word into X either from S (a 1024-word memory segment) or from R (a 32-word register file). The code word has a mode bit M, a 10-bit S-address field and a 5-bit R-address field. Unit P interfaces the S-address bits with S, and unit Q interfaces the R-address bits with R, to choose the addressed word. Based on M, unit T selects which input word (from S or R) is loaded into X.\n\nWhich one of the following represents the functionality of P, Q, and T?",
  ["P is 10:1 multiplexer; Q is 5:1 multiplexer; T is 2:1 multiplexer", r"P is 10:$2^{10}$ decoder; Q is 5:$2^5$ decoder; T is 2:1 encoder",
   r"P is 10:$2^{10}$ decoder; Q is 5:$2^5$ decoder; T is 2:1 multiplexer", "P is 1:10 de-multiplexer; Q is 1:5 de-multiplexer; T is 2:1 multiplexer"], "C",
  r"A 10-bit address picks one of $2^{10}$ words, which is a 10-to-1024 decoder, and the 5-bit address needs a 5-to-32 decoder. Choosing one of two data words using M is a 2:1 multiplexer.")

q(41, "coa", "MCQ", 2, "Three floating point numbers A, B and C are stored in registers RA, RB and RC in IEEE-754 single precision format. Their contents (hex) are RA = 0xC1400000, RB = 0x42100000, RC = 0x41400000. Which one of the following is FALSE?",
  [r"$A + C = 0$", r"$C = A + B$", r"$B = 3C$", r"$(B - C) > 0$"], "B",
  r"""- RA: sign 1, exponent 130, mantissa 1.5, so $A = -1.5 \times 2^3 = -12$.
- RB: exponent 132, mantissa 1.125, so $B = 1.125 \times 2^5 = 36$.
- RC: $C = 12$.

$A + B = 24 \ne 12$, so (B) is false. The others hold: $-12 + 12 = 0$, $36 = 3 \times 12$, and $36 - 12 > 0$.""")

q(42, "os", "MCQ", 2, "Four processes P, Q, R and S are scheduled with round robin, time quantum 4 units. They arrive in the order P, Q, R, S, all at time t = 0. There is exactly one context switch from S to Q, exactly one from R to Q, and exactly two from Q to R. There is no context switch from S to P. Switching to a ready process after another process terminates also counts as a context switch. Which one of the following is NOT possible as the CPU burst times?",
  ["P = 4, Q = 10, R = 6, S = 2", "P = 2, Q = 9, R = 5, S = 1", "P = 4, Q = 12, R = 5, S = 4", "P = 3, Q = 7, R = 7, S = 3"], "D",
  r"""The required pattern is P Q R S Q R Q: P and S finish in their first turn, R needs 2 turns, and Q needs 3.
- (A), (B), (C): Q is 9–12 (3 turns), R is 5–6 (2 turns), P and S are ≤ 4. ✓
- (D): Q = 7 needs only 2 turns, so the order is P Q R S Q R. There is no R → Q switch, so (D) is not possible.""")

q(43, "pds", "MCQ", 2, """What is printed by the following ANSI C program?
```c
#include<stdio.h>
int main(int argc, char *argv[])
{
    int a[3][3][3] =
        {{1, 2, 3, 4, 5, 6, 7, 8, 9},
         {10, 11, 12, 13, 14, 15, 16, 17, 18},
         {19, 20, 21, 22, 23, 24, 25, 26, 27}};
    int i = 0, j = 0, k = 0;
    for( i = 0; i < 3; i++ ){
        for(k = 0; k < 3; k++ )
            printf("%d ", a[i][j][k]);
        printf("\\n");
    }
    return 0;
}
```""", ["1 2 3 / 10 11 12 / 19 20 21", "1 4 7 / 10 13 16 / 19 22 25", "1 2 3 / 4 5 6 / 7 8 9", "1 2 3 / 13 14 15 / 25 26 27"], "A",
  "Each inner brace fills one `a[i]`, a 3×3 block, row by row. With `j = 0` fixed, the program prints the first row of each block: 1 2 3, then 10 11 12, then 19 20 21.")

q(44, "pds", "MCQ", 2, """What is printed by the following ANSI C program? (ASCII: 'P' = 80, 'x' = 120, '*' = 42, '-' = 45, '+' = 43, 'K' = 75, 'S' = 83, 'z' = 122)
```c
#include<stdio.h>
int main(int argc, char *argv[]){
    char a = 'P';
    char b = 'x';
    char c = (a & b) + '*';
    char d = (a | b) - '-';
    char e = (a ^ b) + '+';
    printf("%c %c %c\\n", c, d, e);
    return 0;
}
```""", ["z K S", "122 75 83", "* - +", "P x +"], "A",
  r"""In binary, 'P' = `0101 0000` and 'x' = `0111 1000`.
- `a & b` = `0101 0000` = 80, and 80 + 42 = 122 = 'z'
- `a | b` = `0111 1000` = 120, and 120 − 45 = 75 = 'K'
- `a ^ b` = `0010 1000` = 40, and 40 + 43 = 83 = 'S'

`%c` prints characters, so the output is **z K S**.""")

q(45, "em", "MCQ", 2, r"""Consider solving the following system using LU decomposition:
$x_1 + x_2 - 2x_3 = 4$
$x_1 + 3x_2 - x_3 = 7$
$2x_1 + x_2 - 5x_3 = 7$

where $L = \begin{pmatrix}L_{11}&0&0\\L_{21}&L_{22}&0\\L_{31}&L_{32}&L_{33}\end{pmatrix}$ and $U = \begin{pmatrix}U_{11}&U_{12}&U_{13}\\0&U_{22}&U_{23}\\0&0&U_{33}\end{pmatrix}$.

Which one of the following is the correct combination of values for $L_{32}$, $U_{33}$ and $x_1$?""",
  [r"$L_{32} = 2,\ U_{33} = -\frac12,\ x_1 = -1$", r"$L_{32} = 2,\ U_{33} = 2,\ x_1 = -1$",
   r"$L_{32} = -\frac12,\ U_{33} = 2,\ x_1 = 0$", r"$L_{32} = -\frac12,\ U_{33} = -\frac12,\ x_1 = 0$"], "D",
  r"""Gaussian elimination with multipliers stored in $L$ (unit diagonal):
- $R_2 - 1\cdot R_1 = (0, 2, 1)$ and $R_3 - 2\cdot R_1 = (0, -1, -1)$
- $L_{32} = -1/2$, then $R_3 + \frac12 R_2$ gives $U_{33} = -1 + \frac12 = -\frac12$

Solving gives $x = (0, 2, -1)$, so $x_1 = 0$.""")

q(46, "toc", "MSQ", 2, "Which of the following is/are undecidable?",
  [r"Given two Turing machines $M_1$ and $M_2$, decide if $L(M_1) = L(M_2)$.", "Given a Turing machine M, decide if L(M) is regular.",
   "Given a Turing machine M, decide if M accepts all strings.", "Given a Turing machine M, decide if M takes more than 1073 steps on every string."], "A,B,C",
  "(A), (B) and (C) ask non-trivial questions about the language L(M), so they are undecidable by Rice's theorem. (D) is about running time: only inputs up to length 1073 matter, so you can simulate M for 1073 steps on each of those finitely many inputs. It is decidable.")

q(47, "toc", "MSQ", 2, r"""Consider the languages:
$L_1 = \{a^n w a^n \mid w \in \{a,b\}^*\}$
$L_2 = \{wxw^R \mid w, x \in \{a,b\}^*, |w|, |x| > 0\}$
Which of the following is/are TRUE?""",
  [r"$L_1$ and $L_2$ are regular.", r"$L_1$ and $L_2$ are context-free.", r"$L_1$ is regular and $L_2$ is context-free.", r"$L_1$ and $L_2$ are context-free but not regular."], "A,B,C",
  r"""- $L_1$: take $n = 0$, so $w$ can be anything. $L_1 = (a+b)^*$, which is regular.
- $L_2$: you can always take $|w| = 1$ and push the rest into $x$. So $L_2$ is the strings of length ≥ 3 that start and end with the same letter: $a(a+b)^+a + b(a+b)^+b$, which is regular.

Regular languages are also context-free, so A, B and C are true.""")

q(48, "toc", "MSQ", 2, r"""Consider the languages:
$L_1 = \{ww \mid w \in \{a,b\}^*\}$
$L_2 = \{a^nb^nc^m \mid m, n \ge 0\}$
$L_3 = \{a^mb^nc^n \mid m, n \ge 0\}$
Which of the following statements is/are FALSE?""",
  [r"$L_1$ is not context-free but $L_2$ and $L_3$ are deterministic context-free.", r"Neither $L_1$ nor $L_2$ is context-free.",
   r"$L_2$, $L_3$ and $L_2 \cap L_3$ all are context-free.", r"Neither $L_1$ nor its complement is context-free."], "B,C,D",
  r"""- **(A) True:** $ww$ is not CF, and $L_2$, $L_3$ each need one stack comparison, so they are DCFLs.
- **(B) False:** $L_2$ is context-free.
- **(C) False:** $L_2 \cap L_3 = \{a^nb^nc^n\}$ is not CF.
- **(D) False:** The complement of $\{ww\}$ is context-free.""")

q(49, "algo", "MSQ", 2, "Consider a simple undirected weighted graph G whose edge weights are all distinct. Which of the following statements about the minimum spanning trees of G is/are TRUE?",
  ["The edge with the second smallest weight is always part of any minimum spanning tree of G.",
   "One or both of the edges with the third smallest and the fourth smallest weights are part of any minimum spanning tree of G.",
   r"Suppose $S \subseteq V$ with $S \ne \emptyset$ and $S \ne V$. The minimum-weight edge with one end in S and the other in $V \setminus S$ will always be part of any minimum spanning tree of G.",
   "G can have multiple minimum spanning trees."], "A,B,C",
  """- **(A):** The two lightest edges can never form a cycle, so Kruskal takes both.
- **(B):** Edges 1–4 could form a cycle only through 3 + 1 edges. Edges 3 and 4 can't both be rejected, since that would need two separate cycles among only the 4 lightest edges.
- **(C):** This is the cut property.
- **(D) False:** With distinct weights, the MST is unique.""")

q(51, "dm", "MSQ", 2, r"""Consider the recurrence:
$f(1) = 1$
$f(2n) = 2f(n) - 1$ for $n \ge 1$
$f(2n+1) = 2f(n) + 1$ for $n \ge 1$
Which of the following statements is/are TRUE?""",
  [r"$f(2^n - 1) = 2^n - 1$", r"$f(2^n) = 1$", r"$f(5 \cdot 2^n) = 2^{n+1} + 1$", r"$f(2^n + 1) = 2^n + 1$"], "A,B,C",
  r"""- **(A):** $2^n - 1$ is all 1-bits, and each odd step doubles and adds 1, so it maps to itself.
- **(B):** $f(2^n) = 2f(2^{n-1}) - 1 = 2\cdot1 - 1 = 1$.
- **(C):** $f(5) = 2f(2) + 1 = 3$, then each doubling gives $2x - 1$: $3 \to 5 \to 9 \to \dots = 2^{n+1} + 1$.
- **(D) False:** $f(2^n + 1) = 2f(2^{n-1}) + 1 = 3$.""")

q(52, "dm", "MSQ", 2, "Which of the properties hold for the adjacency matrix A of a simple undirected unweighted graph having n vertices?",
  [r"The diagonal entries of $A^2$ are the degrees of the vertices of the graph.", r"If the graph is connected, then none of the entries of $A^{n-1} + I_n$ can be zero.",
   r"If the sum of all the elements of A is at most $2(n-1)$, then the graph must be acyclic.", "If there is at least a 1 in each of A's rows and columns, then the graph must be connected."], "A",
  r"""- **(A) True:** $(A^2)_{ii}$ counts walks $i \to j \to i$, which is the number of neighbours of $i$.
- **(B) False:** $A^{n-1}$ counts walks of length exactly $n-1$. In a bipartite graph like a path, parity can make an entry 0.
- **(C) False:** A triangle plus an isolated vertex has $2 \cdot 3 = 6 = 2(4-1)$ but has a cycle.
- **(D) False:** Two separate edges give every row a 1, but the graph is disconnected.""")

q(53, "em", "MSQ", 2, r"""Which of the following is/are eigenvector(s) of the matrix
$\begin{pmatrix}-9&-6&-2&-4\\-8&-6&-3&-1\\20&15&8&5\\32&21&7&12\end{pmatrix}$?""",
  [r"$(-1, 1, 0, 1)^T$", r"$(1, 0, -1, 0)^T$", r"$(-1, 0, 2, 2)^T$", r"$(0, 1, -3, 0)^T$"], "A,C,D",
  r"""Multiply each vector by the matrix:
- $(-1,1,0,1) \mapsto (-1,1,0,1)$, eigenvalue 1 ✓
- $(1,0,-1,0) \mapsto (-7,-5,12,25)$, not a multiple ✗
- $(-1,0,2,2) \mapsto (-3,0,6,6)$, eigenvalue 3 ✓
- $(0,1,-3,0) \mapsto (0,3,-9,0)$, eigenvalue 3 ✓""")

q(54, "coa", "MSQ", 2, "A system has a 2 KB direct mapped data cache with a block size of 64 bytes, a physical address space of 64 KB and a word length of 16 bits. Data words P, Q, R and S are accessed in that order 10 times (PQRSPQRS...), 40 accesses in all. The cache is initially empty and no other data is accessed. The addresses of the first bytes of P, Q, R and S are 0xA248, 0xC28A, 0xCA8A and 0xA262. Which of the following statements is/are TRUE?",
  ["Every access to S is a hit.", "Once P is brought to the cache it is never evicted.",
   "At the end of the execution only R and S reside in the cache.", "Every access to R evicts Q from the cache."], "A,B,D",
  r"""There are 32 lines. Block number = address ÷ 64, and line = block mod 32.
- P (0xA248) and S (0xA262) are in the **same block** (0x289), line 9.
- Q (0xC28A, block 0x30A) and R (0xCA8A, block 0x32A) both map to line 10.

So P is loaded once and never evicted, and S always hits because P brought its block in. Q and R keep evicting each other. At the end, P/S and R are in the cache, so (C) is false.""")

q(55, "cn", "MSQ", 2, """Consider the routing table of an organization's router:

| Subnet Number | Subnet Mask | Next Hop |
|---|---|---|
| 12.20.164.0 | 255.255.252.0 | R1 |
| 12.20.170.0 | 255.255.254.0 | R2 |
| 12.20.168.0 | 255.255.254.0 | Interface 0 |
| 12.20.166.0 | 255.255.254.0 | Interface 1 |
| default | | R3 |

Which of the following prefixes in CIDR notation can be collectively used to correctly aggregate all of the subnets in the routing table?""",
  ["12.20.164.0/20", "12.20.164.0/22", "12.20.164.0/21", "12.20.168.0/22"], "B,D",
  """The subnets cover third octets 164–167 (the /22, which includes 166/23) and 168–171 (168/23 and 170/23).
- 12.20.164.0/22 covers 164–167 exactly.
- 12.20.168.0/22 covers 168–171 exactly.

Together they aggregate everything. A /21 must start at a multiple of 8 (160), and a /20 at 160, so both would also take in addresses that aren't in the table.""")

q(56, "db", "NAT", 2, """Consider the following relations:

Student(sNo, sName, dNo): (S01, James, D01), (S02, Rocky, D01), (S03, Jackson, D02), (S04, Jane, D01), (S05, Milli, D02)
Dept(dNo, dName): (D01, CSE), (D02, EEE)
Course(cNo, cName, dNo): (C11, DS, D01), (C12, OS, D01), (C21, DE, D02), (C22, PT, D02), (C23, CV, D03)
Register(sNo, cNo): (S01, C11), (S01, C12), (S02, C11), (S03, C21), (S03, C22), (S03, C23), (S04, C11), (S04, C12), (S05, C11), (S05, C21)

```sql
SELECT * FROM Student AS S WHERE NOT EXISTS
 (SELECT cNo FROM Course WHERE dNo = 'D01'
    EXCEPT
  SELECT cNo FROM Register WHERE sNo = S.sNo)
```
The number of rows returned by the above SQL query is ______.""", ans=[2, 2],
  exp="The query finds students who registered for **every** D01 course, i.e. both C11 and C12. Only S01 and S04 have both, so **2** rows.")

q(57, "cn", "NAT", 2, "Three routers are connected in a line: P — Q — R. All links have cost 1. The routers exchange distance vector routing information and have converged, after which the link Q−R fails. Assume P and Q send out routing updates at random times, each at the same average rate. The probability of a routing loop forming between P and Q (leading to count-to-infinity), rounded off to one decimal place, is ______.",
  ans=[0.5, 0.5], exp="After the failure, Q knows R is unreachable but P still believes R is 2 hops away via Q. If Q's update reaches P first, P learns the truth and there is no loop. If P's update reaches Q first, Q thinks it can reach R through P, and a loop forms. Each is equally likely, so the probability is **0.5**.")

q(58, "algo", "NAT", 2, r"""Let $G(V, E)$ be a directed graph with $V = \{1, 2, 3, 4, 5\}$ and adjacency matrix $A[i][j] = 1$ if $1 \le j \le i \le 5$, and 0 otherwise. $A[i][j] = 1$ means a directed edge from $i$ to $j$.
A directed spanning tree rooted at $r$ is a subgraph T such that the undirected version of T is a tree and T contains a directed path from $r$ to every other vertex. The number of such directed spanning trees rooted at vertex 5 is ______.""",
  ans=[24, 24], exp=r"""Edges only go from a larger number to a smaller one, so every vertex other than 5 just needs one parent with a larger number:
- 4: parent 5 (1 way)
- 3: parent 4 or 5 (2 ways)
- 2: 3 ways
- 1: 4 ways

$1 \cdot 2 \cdot 3 \cdot 4 = 24$.""")

q(59, "cn", "NAT", 2, r"A 100 Mbps link connects an earth station (sender) and a satellite (receiver) at an altitude of 2100 km. The signal propagates at $3 \times 10^8$ m/s. The time taken (in milliseconds, rounded off to two decimal places) for the receiver to completely receive a packet of 1000 bytes is ______.",
  ans=[7.07, 7.09], exp=r"""Transmission: $\frac{8000 \text{ bits}}{10^8} = 0.08$ ms.
Propagation: $\frac{2.1 \times 10^6}{3 \times 10^8} = 7$ ms.
Total $= 7.08$ ms.""")

q(60, "cn", "NAT", 2, "Data is transferred using TCP over a 1 Gbps link. The maximum segment lifetime (MSL) is 60 seconds. The minimum number of bits required for the sequence number field of the TCP header, to prevent the sequence number space from wrapping around during the MSL, is ______.",
  ans=[33, 33], exp=r"""Bytes sent in 60 s $= \frac{10^9}{8} \times 60 = 7.5 \times 10^9$.
$2^{32} \approx 4.3 \times 10^9$ is too small, while $2^{33} \approx 8.6 \times 10^9$ is enough. So **33** bits.""")

q(61, "coa", "NAT", 2, "Processor X1 at 2 GHz has a 5-stage RISC pipeline with base CPI 1. Program P has 30% branch instructions, and control hazards cause a 2-cycle stall for every branch. Processor X2 (same clock) adds a branch predictor that completely eliminates stalls for correctly predicted branches, with no savings or extra stalls for wrong predictions. There are no structural or data hazards. If the predictor accuracy is 80%, the speedup (rounded off to two decimal places) of X2 over X1 for P is ______.",
  ans=[1.42, 1.45], exp=r"""CPI of X1 $= 1 + 0.3 \times 2 = 1.6$.
CPI of X2 $= 1 + 0.3 \times 0.2 \times 2 = 1.12$, since only mispredicted branches stall.
Speedup $= 1.6 / 1.12 \approx 1.43$.""")

q(62, "pds", "NAT", 2, "Queue Q1 initially holds four elements a, b, c, d (a at the front), and queue Q2 is empty. The only operations allowed are Enqueue(Q, element) and Dequeue(Q). The goal is to place the elements of Q1 into Q2 in reverse order (d at the front, then c, b, a), without using any additional storage. The minimum number of Enqueue operations on **Q1** required is ______.",
  ans=[0, 0], exp="""You can rotate Q2 instead of Q1. Move a into Q2. Then for each next element x: dequeue it from Q1, enqueue it into Q2, and rotate Q2 (dequeue and re-enqueue the older elements) until x is at the front. Q2 becomes b a, then c b a, then d c b a.

No element is ever enqueued back into Q1, so the answer is **0**.""")

q(63, "os", "NAT", 2, r"File systems A and B use contiguous allocation and linked allocation, respectively. A file of 100 blocks is stored in both. A new block is inserted in the middle of the file (between the 50th and 51st blocks), and its data is already in memory. There are enough free blocks at the end of the file, and the file control blocks are already in memory. Let $n_A$ and $n_B$ be the number of disk accesses required in A and B. The value of $n_A + n_B$ is ______.",
  ans=[153, 153], exp=r"""- **Contiguous:** Shift blocks 51–100 one place right, which takes 50 reads + 50 writes. Then write the new block: $n_A = 101$.
- **Linked:** Read blocks 1–50 to reach the 50th (50 reads), write the new block pointing to the old 51st (1), then rewrite the 50th block's pointer (1): $n_B = 52$.

Total $= 153$.""")

q(64, "os", "NAT", 2, "A demand paging system has four page frames (initially empty) and uses LRU page replacement. For the reference string\n\n`7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1`\n\nthe page fault rate (number of page faults ÷ number of memory accesses, rounded off to one decimal place) is ______.",
  ans=[0.6, 0.6], exp="""Simulating LRU with 4 frames:
- **Faults:** 7, 2, 3, 5, 4 (evicts 7), 6 (evicts 2), 7 (evicts 5), 1 (evicts 3), 5 (evicts 4), for 9 faults in total.
- **Hits:** 7, 2, 3, 7, 6 and 1.

Rate $= 9/15 = 0.6$.""")

q(65, "cd", "NAT", 2, r"""Consider the following grammar with translation rules:
$S \to S_1 \# T$ { S.val = S₁.val × T.val }
$S \to T$ { S.val = T.val }
$T \to T_1 \% R$ { T.val = T₁.val ÷ R.val }
$T \to R$ { T.val = R.val }
$R \to id$ { R.val = id.val }

Here # and % are operators, and id is a token representing an integer. Using this scheme, the computed value of S.val at the root of the parse tree for `20#10%5#8%2%2` is ______.""",
  ans=[80, 80], exp=r"""% sits lower in the grammar, so it binds tighter than #. Both operators are left-associative.
The expression is $20 \times (10 \div 5) \times ((8 \div 2) \div 2) = 20 \times 2 \times 2 = 80$.""")
