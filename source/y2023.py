from common import make
Q, q = make(2023)
# Skipped: Q2 (marks to all), Q10, Q14, Q19, Q21, Q30, Q36, Q37, Q40, Q43, Q44 (need figures)

q(1, "ga", "MCQ", 1, "We reached the station late, and _______ missed the train.",
  ["near", "nearly", "utterly", "mostly"], "B",
  "*Nearly missed* means we almost missed it. The other words don't fit the meaning or the grammar.")

q(3, "ga", "MCQ", 1, r"A series of natural numbers $F_1, F_2, F_3, \dots$ obeys $F_{n+1} = F_n + F_{n-1}$ for all $n \ge 2$. If $F_6 = 37$ and $F_7 = 60$, what is $F_1$?",
  ["4", "5", "8", "9"], "A",
  r"""Go backwards using $F_{n-1} = F_{n+1} - F_n$:
$F_5 = 60 - 37 = 23$, $F_4 = 37 - 23 = 14$, $F_3 = 23 - 14 = 9$, $F_2 = 14 - 9 = 5$, $F_1 = 9 - 5 = 4$.""")

q(4, "ga", "MCQ", 1, "A survey for a certain year found that 90% of pregnant women received medical care at least once before giving birth. Of these women, 60% received medical care from doctors, while 40% received medical care from other healthcare providers.\n\nWhich one of the following statements can be inferred with certainty?",
  ["More than half of the pregnant women received medical care at least once from a doctor.",
   "Less than half of the pregnant women received medical care at least once from a doctor.",
   "More than half of the pregnant women received medical care at most once from a doctor.",
   "Less than half of the pregnant women received medical care at most once from a doctor."], "A",
  r"$60\%$ of $90\% = 54\%$ of all pregnant women saw a doctor at least once, which is more than half.")

q(5, "ga", "MCQ", 1, "Looking at the surface of a smooth 3-dimensional object from the outside, which one of the following options is TRUE?",
  ["The surface of the object must be concave everywhere.", "The surface of the object must be convex everywhere.",
   "The surface of the object may be concave in some places and convex in other places.", "The object can have edges, but no corners."], "C",
  "A smooth object (like a peanut shape) can bulge out in some places and curve in at others. Nothing forces it to be all convex or all concave, and *smooth* rules out edges.")

q(6, "ga", "MCQ", 2, "The country of Zombieland is in distress since more than 75% of its working population is suffering from serious health issues. Studies conducted by competent health experts concluded that a complete lack of physical exercise among its working population was one of the leading causes of their health issues. As one of the measures to address the problem, the Government of Zombieland has decided to provide monetary incentives to those who ride bicycles to work.\n\nBased only on the information provided above, which one of the following statements can be logically inferred with certainty?",
  ["All the working population of Zombieland will henceforth ride bicycles to work.",
   "Riding bicycles will ensure that all of the working population of Zombieland is free of health issues.",
   "The health experts suggested to the Government of Zombieland to declare riding bicycles as mandatory.",
   "The Government of Zombieland believes that riding bicycles is a form of physical exercise."], "D",
  "The government is rewarding cycling to fix a problem caused by lack of exercise, so it must believe cycling is exercise. The other options claim things the passage never says.")

q(7, "ga", "MCQ", 2, r"""Consider two functions of time $t$: $f(t) = 0.01t^2$ and $g(t) = 4t$, where $0 < t < \infty$.

(i) For some $t > 0$, $g(t) > f(t)$.
(ii) There exists a $T$ such that $f(t) > g(t)$ for all $t > T$.

Which one of the following options is TRUE?""",
  ["only (i) is correct", "only (ii) is correct", "both (i) and (ii) are correct", "neither (i) nor (ii) is correct"], "C",
  r"""$f(t) = g(t)$ when $0.01t^2 = 4t$, i.e. $t = 400$.
- For $0 < t < 400$, $g > f$, so (i) is true (e.g. $t = 1$).
- For $t > 400$, $f > g$, so (ii) is true with $T = 400$.""")

q(8, "ga", "MCQ", 2, """Which one of the following sentence sequences creates a coherent narrative?

(i) Once on the terrace, on her way to her small room in the corner, she notices the man right away.
(ii) She begins to pant by the time she has climbed all the stairs.
(iii) Mina has bought vegetables and rice at the market, so her bags are heavy.
(iv) He was leaning against the parapet, watching the traffic below.""",
  ["(i), (ii), (iv), (iii)", "(ii), (iii), (i), (iv)", "(iv), (ii), (i), (iii)", "(iii), (ii), (i), (iv)"], "D",
  "(iii) introduces Mina and her heavy bags, (ii) she climbs the stairs, (i) she reaches the terrace and sees a man, and (iv) describes that man.")

q(9, "ga", "MCQ", 2, r"$f(x)$ and $g(y)$ are functions of $x$ and $y$ respectively, and $f(x) = g(y)$ for all real values of $x$ and $y$. Which one of the following is necessarily TRUE for all $x$ and $y$?",
  [r"$f(x) = 0$ and $g(y) = 0$", r"$f(x) = g(y) = \text{constant}$", r"$f(x) \ne \text{constant}$ and $g(y) \ne \text{constant}$", r"$f(x) + g(y) = f(x) - g(y)$"], "B",
  r"Fix $y$ and change $x$: $f(x)$ always equals the same number $g(y)$, so $f$ is constant. Likewise $g$ is constant, and the two constants are equal. They need not be zero.")

q(11, "cd", "MCQ", 1, """Consider the following statements regarding the front-end and back-end of a compiler.
S1: The front-end includes phases that are independent of the target hardware.
S2: The back-end includes phases that are specific to the target hardware.
S3: The back-end includes phases that are specific to the programming language used in the source code.

Identify the CORRECT option.""",
  ["Only S1 is TRUE.", "Only S1 and S2 are TRUE.", "S1, S2, and S3 are all TRUE.", "Only S1 and S3 are TRUE."], "B",
  "The front-end (lexing, parsing, semantic analysis) depends on the source language, not the machine. The back-end (code generation, machine-level optimisation) depends on the target machine, not the source language. So S3 is false.")

q(12, "pds", "MCQ", 1, "Which one of the following sequences when stored in an array at locations A[1], ..., A[10] forms a max-heap?",
  ["23, 17, 10, 6, 13, 14, 1, 5, 7, 12", "23, 17, 14, 7, 13, 10, 1, 5, 6, 12",
   "23, 17, 14, 6, 13, 10, 1, 5, 7, 15", "23, 14, 17, 1, 10, 13, 16, 12, 7, 5"], "B",
  r"""Check that every A[i] ≥ its children A[2i] and A[2i+1].
- (A): A[3] = 10 < A[6] = 14 ✗
- (C): A[5] = 13 < A[10] = 15 ✗
- (D): A[4] = 1 < A[8] = 12 ✗
- (B): 23 ≥ 17, 14; 17 ≥ 7, 13; 14 ≥ 10, 1; 7 ≥ 5, 6; 13 ≥ 12 ✓""")

q(13, "pds", "MCQ", 1, "Let SLLdel be a function that deletes a node in a singly-linked list given a pointer to the node and a pointer to the head of the list. Similarly, let DLLdel be another function that deletes a node in a doubly-linked list given a pointer to the node and a pointer to the head of the list. Let n denote the number of nodes in each list. Which one of the following is TRUE about the worst-case time complexity of SLLdel and DLLdel?",
  ["SLLdel is O(1) and DLLdel is O(n)", "Both SLLdel and DLLdel are O(log(n))", "Both SLLdel and DLLdel are O(1)", "SLLdel is O(n) and DLLdel is O(1)"], "D",
  "To unlink a node you need its predecessor. A singly-linked list must walk from the head to find it, which is O(n). A doubly-linked node has a `prev` pointer, so deletion is O(1).")

q(15, "dm", "MCQ", 1, r"The Lucas sequence is defined by $L_n = L_{n-1} + L_{n-2}$ for $n \ge 3$, with $L_1 = 1$ and $L_2 = 3$. Which one of the options is TRUE?",
  [r"$L_n = \left(\frac{1+\sqrt5}{2}\right)^n + \left(\frac{1-\sqrt5}{2}\right)^n$",
   r"$L_n = \left(\frac{1+\sqrt5}{2}\right)^n - \left(\frac{1-\sqrt5}{3}\right)^n$",
   r"$L_n = \left(\frac{1+\sqrt5}{2}\right)^n + \left(\frac{1-\sqrt5}{3}\right)^n$",
   r"$L_n = \left(\frac{1+\sqrt5}{2}\right)^n - \left(\frac{1-\sqrt5}{2}\right)^n$"], "A",
  r"""The roots of $x^2 = x + 1$ are $\varphi = \frac{1+\sqrt5}{2}$ and $\psi = \frac{1-\sqrt5}{2}$, so $L_n = a\varphi^n + b\psi^n$.
Check option A with $a = b = 1$: $\varphi + \psi = 1 = L_1$ and $\varphi^2 + \psi^2 = (\varphi+\psi)^2 - 2\varphi\psi = 1 + 2 = 3 = L_2$. ✓""")

q(16, "db", "MCQ", 1, "Which one of the options given below refers to the degree (or arity) of a relation in relational database systems?",
  ["Number of attributes of its relation schema.", "Number of tuples stored in the relation.",
   "Number of entries in the relation.", "Number of distinct domains of its relation schema."], "A",
  "Degree (arity) is the number of attributes, i.e. columns. The number of tuples (rows) is called the cardinality.")

q(17, "cn", "MCQ", 1, "Two hosts are connected by a point-to-point link and use the Stop-and-Wait protocol for reliable data transfer. In which one of the following scenarios is the utilization of the link the lowest?",
  ["Longer link length and lower transmission rate", "Longer link length and higher transmission rate",
   "Shorter link length and lower transmission rate", "Shorter link length and higher transmission rate"], "B",
  r"""Utilisation $= \dfrac{1}{1 + 2a}$ with $a = T_p / T_t$.
A longer link increases propagation delay $T_p$. A higher rate decreases transmission time $T_t$. Both make $a$ large, so utilisation is lowest.""")

q(18, "em", "MCQ", 1, r"""Let
$A = \begin{pmatrix}1&2&3&4\\4&1&2&3\\3&4&1&2\\2&3&4&1\end{pmatrix}$ and $B = \begin{pmatrix}3&4&1&2\\4&1&2&3\\1&2&3&4\\2&3&4&1\end{pmatrix}$.

Which one of the options given below is TRUE?""",
  [r"$\det(A) = \det(B)$", r"$\det(B) = -\det(A)$", r"$\det(A) = 0$", r"$\det(AB) = \det(A) + \det(B)$"], "B",
  "B is A with rows 1 and 3 swapped. One row swap flips the sign of the determinant, so det(B) = −det(A).")

q(20, "algo", "MCQ", 1, "An algorithm has to store several keys generated by an adversary in a hash table. The adversary is malicious and tries to maximize the number of collisions. Let k be the number of keys, m the number of slots, and k > m. Which one of the following is the best hashing strategy to counteract the adversary?",
  ["Division method, i.e., h(k) = k mod m.", r"Multiplication method, i.e., $h(k) = \lfloor m(kA - \lfloor kA \rfloor) \rfloor$, where A is a carefully chosen constant.",
   "Universal hashing method.", "If k is a prime number, use Division method. Otherwise, use Multiplication method."], "C",
  "Any fixed hash function can be beaten: the adversary just picks keys that collide. Universal hashing picks the function at random at run time, so the adversary can't predict it and expected collisions stay low.")

q(22, "os", "MSQ", 1, "Which one or more of the following need to be saved on a context switch from one thread (T1) of a process to another thread (T2) of the same process?",
  ["Page table base register", "Stack pointer", "Program counter", "General purpose registers"], "B,C,D",
  "Threads of one process share the same address space, so the page table stays the same. Each thread has its own stack, program counter and register values, so those must be saved.")

q(23, "os", "MSQ", 1, "Which one or more of the following options guarantee that a computer system will transition from user mode to kernel mode?",
  ["Function Call", "malloc Call", "Page Fault", "System Call"], "C,D",
  "A page fault is a trap handled by the OS, and a system call is an explicit trap into the kernel. An ordinary function call stays in user mode, and `malloc` usually finds memory in the existing heap without entering the kernel.")

q(24, "toc", "MSQ", 1, "Which of the following statements is/are CORRECT?",
  ["The intersection of two regular languages is regular.", "The intersection of two context-free languages is context-free.",
   "The intersection of two recursive languages is recursive.", "The intersection of two recursively enumerable languages is recursively enumerable."], "A,C,D",
  r"""- Regular, recursive and RE languages are all closed under intersection (run both machines together).
- CFLs are not: $\{a^nb^nc^m\} \cap \{a^mb^nc^n\} = \{a^nb^nc^n\}$, which is not context-free.""")

q(25, "cn", "MSQ", 1, "Which of the following statements is/are INCORRECT about the OSPF (Open Shortest Path First) routing protocol used in the Internet?",
  ["OSPF implements Bellman-Ford algorithm to find shortest paths.", "OSPF uses Dijkstra's shortest path algorithm to implement least-cost path routing.",
   "OSPF is used as an inter-domain routing protocol.", "OSPF implements hierarchical routing."], "A,C",
  "OSPF is a link-state protocol, so it uses Dijkstra, not Bellman-Ford. It is an intra-domain protocol inside one AS (BGP is the inter-domain one). It does support hierarchy through areas.")

q(26, "dm", "MSQ", 1, r"Geetha has a conjecture about integers of the form $\forall x\,(P(x) \Rightarrow \exists y\, Q(x,y))$, where P is a statement about integers and Q is a statement about pairs of integers. Which of the following option(s) would imply Geetha's conjecture?",
  [r"$\exists x\,(P(x) \wedge \forall y\, Q(x,y))$", r"$\forall x\, \forall y\, Q(x,y)$",
   r"$\exists y\, \forall x\,(P(x) \Rightarrow Q(x,y))$", r"$\exists x\,(P(x) \wedge \exists y\, Q(x,y))$"], "B,C",
  r"""- (B): if $Q$ holds for every pair, then for each $x$ some $y$ works, so the conjecture holds.
- (C): one fixed $y$ works for every $x$ with $P(x)$, so certainly "some $y$" exists for each such $x$.
- (A) and (D) only talk about one $x$, so they can't prove a statement about all $x$.""")

q(27, "os", "MSQ", 1, "Which one or more of the following CPU scheduling algorithms can potentially cause starvation?",
  ["First-in First-Out", "Round Robin", "Priority Scheduling", "Shortest Job First"], "C,D", alt=["A,C,D"],
  exp="Priority scheduling can keep postponing low-priority jobs, and SJF can keep postponing long jobs if short ones keep arriving. Round Robin gives everyone a turn. The official key also accepts A, C, D, since a process that never finishes would block FIFO.")

q(28, "em", "MSQ", 1, r"Let $f(x) = x^3 + 15x^2 - 33x - 36$ be a real-valued function. Which of the following statements is/are TRUE?",
  [r"$f(x)$ does not have a local maximum.", r"$f(x)$ has a local maximum.", r"$f(x)$ does not have a local minimum.", r"$f(x)$ has a local minimum."], "B,D",
  r"""$f'(x) = 3x^2 + 30x - 33 = 3(x + 11)(x - 1)$, so the critical points are $x = -11$ and $x = 1$.
$f''(x) = 6x + 30$: at $x = -11$ it is negative (local maximum), and at $x = 1$ it is positive (local minimum).""")

q(29, "algo", "MSQ", 1, r"Let $f(n) = n$ and $g(n) = n^2$. Which of the following statements is/are TRUE?",
  [r"$f \in O(g)$", r"$f \in \Omega(g)$", r"$f \in o(g)$", r"$f \in \Theta(g)$"], "A,C",
  r"$n \le n^2$, so $f \in O(g)$. Also $n / n^2 \to 0$, so $f$ grows strictly slower: $f \in o(g)$. It is not $\Omega$ or $\Theta$.")

q(31, "em", "NAT", 1, r"The value of the definite integral $\displaystyle\int_{-3}^{3}\int_{-2}^{2}\int_{-1}^{1} (4x^2y - z^3)\, dz\, dy\, dx$ is ______ (rounded off to the nearest integer).",
  ans=[0, 0], exp=r"""Integrate in $z$ first: $\int_{-1}^{1} z^3\,dz = 0$ (odd function), leaving $\int_{-1}^{1} 4x^2y\,dz = 8x^2y$.
Then $\int_{-2}^{2} 8x^2 y\,dy = 0$, since $y$ is odd over a symmetric range. The answer is **0**.""")

q(32, "dl", "NAT", 1, "A particular number is written as 132 in radix-4 representation. The same number in radix-5 representation is ______.",
  ans=[110, 110], exp=r"""$(132)_4 = 1\cdot16 + 3\cdot4 + 2 = 30$.
$30 = 1\cdot25 + 1\cdot5 + 0$, so it is $(110)_5$.""")

q(33, "coa", "NAT", 1, "Consider a 3-stage pipelined processor with delays of 10 ns, 20 ns, and 14 ns for the first, second, and third stages, respectively. Assume there is no other delay and no pipeline hazards, and one instruction is fetched every cycle. The total execution time for executing 100 instructions on this processor is ______ ns.",
  ans=[2040, 2040], exp=r"""The clock cycle is set by the slowest stage: 20 ns.
Cycles $= k + n - 1 = 3 + 99 = 102$, so time $= 102 \times 20 = 2040$ ns.""")

q(34, "coa", "NAT", 1, r"""A keyboard is used at a rate of 1 keystroke per second. The computer polls the keyboard every 10 ms and consumes 100 μs for each poll. If a key has been pressed, it consumes an additional 200 μs to process the keystroke. Let T1 be the fraction of a second spent in polling and processing a keystroke.

In an alternative implementation, an interrupt is raised for every keystroke, and it takes a total of 1 ms to service the interrupt and process the keystroke. Let T2 be the fraction of a second spent on this.

The ratio $T_1 / T_2$ is ______ (rounded off to one decimal place).""",
  ans=[10.2, 10.2], exp=r"""Polling: 100 polls/s × 100 μs = 10 ms, plus 200 μs for the keystroke, so $T_1 = 10.2$ ms per second.
Interrupt: $T_2 = 1$ ms per second.
Ratio $= 10.2$.""")

q(35, "pds", "NAT", 1, """The integer value printed by the ANSI-C program given below is ______.
```c
#include<stdio.h>
int funcp(){
    static int x = 1;
    x++;
    return x;
}
int main(){
    int x,y;
    x = funcp();
    y = funcp()+x;
    printf("%d\\n", (x+y));
    return 0;
}
```""", ans=[7, 7], exp="""The static `x` keeps its value between calls.
- First call: static x becomes 2, so `x = 2`.
- Second call returns 3, so `y = 3 + 2 = 5`.
- It prints `x + y = 7`.""")

q(38, "os", "MCQ", 2, """Consider the two functions incr and decr shown below.
```c
incr(){            decr(){
  wait(s);           wait(s);
  X = X+1;           X = X-1;
  signal(s);         signal(s);
}                  }
```
There are 5 threads each invoking incr once, and 3 threads each invoking decr once, on the same shared variable X. The initial value of X is 10.

I-1: s is a binary semaphore initialized to 1.
I-2: s is a counting semaphore initialized to 2.

Let V1, V2 be the values of X at the end of execution of all threads with implementations I-1 and I-2, respectively. Which one of the following corresponds to the minimum possible values of V1 and V2?""",
  ["15, 7", "7, 7", "12, 7", "12, 8"], "C",
  r"""- **I-1:** Only one thread is in the critical section at a time, so every update counts: $10 + 5 - 3 = 12$.
- **I-2:** Two threads can be inside together, so updates can be lost. In the worst case, every increment is overwritten by a decrement that read the old value, and only the 3 decrements survive: $10 - 3 = 7$.""")

q(39, "toc", "MCQ", 2, r"""Consider the context-free grammar G with start symbol S:
$S \to aSb \mid X$
$X \to aX \mid Xb \mid a \mid b$

Which one of the following statements is CORRECT?""",
  [r"The language generated by G is $(a+b)^*$", r"The language generated by G is $a^*(a+b)b^*$",
   r"The language generated by G is $a^*b^*(a+b)$", "The language generated by G is not a regular language"], "B",
  r"""$X$ generates any number of $a$'s, then one $a$ or $b$, then any number of $b$'s: $a^*(a+b)b^*$.
$S \to aSb$ just adds equal $a$'s in front and $b$'s at the back, which stays inside $a^*(a+b)b^*$. So $L(G) = a^*(a+b)b^*$, which is regular.""")

q(41, "coa", "MCQ", 2, """Consider the given C-code and its corresponding assembly code, with operands U1–U4 unknown. The memory is byte-addressable and `int` is 32-bit.
```c
int a[10], b[10], i;
for (i=0; i<10; i++)
    a[i] = b[i] * 8;
```
```
; r1-r5 are 32-bit registers; r1=0, r2=10
; r3, r4 hold base addresses of a, b
L01: jeq r1, r2, end   ; if(r1==r2) goto end
L02: lw  r5, 0(r4)     ; r5 <- Memory[r4+0]
L03: shl r5, r5, U1    ; r5 <- r5 << U1
L04: sw  r5, 0(r3)     ; Memory[r3+0] <- r5
L05: add r3, r3, U2    ; r3 <- r3+U2
L06: add r4, r4, U3
L07: add r1, r1, 1
L08: jmp U4            ; goto U4
L09: end
```
Which one of the following is a CORRECT replacement for (U1, U2, U3, U4)?""",
  ["(8, 4, 1, L02)", "(3, 4, 4, L01)", "(8, 1, 1, L02)", "(3, 1, 1, L01)"], "B",
  r"""- Multiplying by 8 is a left shift by 3, so U1 = 3.
- Each `int` is 4 bytes, so both pointers advance by 4: U2 = U3 = 4.
- The loop must recheck the condition each time, so it jumps back to L01.""")

q(42, "coa", "MCQ", 2, "A 4 KB byte-addressable memory is built from four 1 KB memory blocks X1, X2, X3, X4. Address lines IA4 and IA3 go into a 2-to-4 decoder (IA4 → A1, IA3 → A0) whose outputs Q0–Q3 drive the active-high chip selects of X1–X4. The remaining ten address lines (IA11–IA5 and IA2–IA0) are connected to the address port of every block.\n\nWhat are the input addresses (IA11–IA0, in decimal) of the starting locations (Addr = 0) of X1, X2, X3, X4?",
  ["(0, 1, 2, 3)", "(0, 1024, 2048, 3072)", "(0, 8, 16, 24)", "(0, 0, 0, 0)"], "C",
  r"""Addr = 0 means all ten address-port bits are 0, so only IA4 and IA3 can be 1.
Block $k$ is selected when $(IA4, IA3) = k$, i.e. address $= k \times 2^3 = 8k$. The starts are 0, 8, 16 and 24.""")

q(45, "coa", "MCQ", 2, "Consider the IEEE-754 single precision floating point numbers P = 0xC1800000 and Q = 0x3F5C2EF4. Which one of the following corresponds to P × Q in IEEE-754 single precision format?",
  ["0x404C2EF4", "0x405C2EF4", "0xC15C2EF4", "0xC14C2EF4"], "C",
  r"""- P = `1 10000011 000…0` $= -1.0 \times 2^{4} = -16$.
- Multiplying by $-16$ keeps Q's mantissa, flips the sign and adds 4 to the exponent.
- Q's exponent field is `0x7E` (126), which becomes 130 (`0x82`). With sign 1, the bits are `1 10000010 1011100…`, which is **0xC15C2EF4**.""")

q(46, "pds", "MCQ", 2, "Let A be a priority queue implemented using a max-heap. Extract-Max(A) extracts and deletes the maximum element, and Insert(A, key) inserts a new element. Heap properties are preserved after each operation. When A contains n elements, which one of the following about the worst-case running time is TRUE?",
  ["Both Extract-Max(A) and Insert(A,key) run in O(1).", "Both Extract-Max(A) and Insert(A,key) run in O(log(n)).",
   "Extract-Max(A) runs in O(1) whereas Insert(A,key) runs in O(n).", "Extract-Max(A) runs in O(1) whereas Insert(A,key) runs in O(log(n))."], "B",
  "Extract-Max moves the last element to the root and sifts it down. Insert adds at the end and sifts it up. Both travel one root-to-leaf path, which is O(log n).")

q(47, "pds", "MCQ", 2, """Consider the C function foo and the binary tree below. The root is 10. Its left child is 5 (with children 3 and 8), and its right child is 11 (with only a right child, 13).
```c
typedef struct node {
  int val;
  struct node *left, *right;
} node;

int foo(node *p) {
  int retval;
  if (p == NULL)
    return 0;
  else {
    retval = p->val + foo(p->left) + foo(p->right);
    printf("%d ", retval);
    return retval;
  }
}
```
When foo is called with a pointer to the root node, what will it print?""",
  ["3 8 5 13 11 10", "3 5 8 10 11 13", "3 8 16 13 24 50", "3 16 8 50 24 13"], "C",
  """`foo` returns the sum of a subtree and prints it after both children (post-order).
- Leaves: 3, 8
- Node 5: 5 + 3 + 8 = 16
- Leaf 13: 13
- Node 11: 11 + 13 = 24
- Root: 10 + 16 + 24 = 50""")

q(48, "dm", "MCQ", 2, r"Let $U = \{1, 2, \dots, n\}$, where $n > 1000$. Let $k < n$, and let $A, B \subseteq U$ with $|A| = |B| = k$ and $A \cap B = \emptyset$. A permutation of U separates A from B if all members of A appear before any member of B, or all members of B appear before any member of A. How many permutations of U separate A from B?",
  [r"$n!$", r"$\binom{n}{2k}(n-2k)!$", r"$\binom{n}{2k}(n-2k)!\,(k!)^2$", r"$2\binom{n}{2k}(n-2k)!\,(k!)^2$"], "D",
  r"""- Choose the $2k$ positions for $A \cup B$: $\binom{n}{2k}$.
- Fill the other positions with the rest: $(n-2k)!$.
- In the chosen positions, A goes first or B goes first: 2 ways.
- Arrange A's members and B's members within their blocks: $(k!)^2$.""")

q(49, "dm", "MSQ", 2, r"Let $f: A \to B$ be an onto function, where A and B are nonempty sets. Define $a_1 \sim a_2$ if $f(a_1) = f(a_2)$. Let $E = \{[x] : x \in A\}$ be the set of equivalence classes. Define $F: E \to B$ by $F([x]) = f(x)$. Which of the following statements is/are TRUE?",
  ["F is NOT well-defined.", "F is an onto (or surjective) function.", "F is a one-to-one (or injective) function.", "F is a bijective function."], "B,C,D",
  r"""- **Well-defined:** All elements of a class have the same $f$-value, so $F$ is well-defined.
- **Onto:** $F$ is onto because $f$ is.
- **One-to-one:** Two different classes have different $f$-values, by the definition of $\sim$.
So $F$ is a bijection.""")

q(50, "cn", "MSQ", 2, "You are designing a reliable byte-stream transport protocol like TCP, named myTCP. It runs over a 100 Mbps network with a round trip time of 150 ms and a maximum segment lifetime of 2 minutes. Which of the following is/are valid lengths of the Sequence Number field in the myTCP header?",
  ["30 bits", "32 bits", "34 bits", "36 bits"], "B,C,D",
  r"""Sequence numbers count bytes and must not wrap around within one segment lifetime.
Bytes sent in 120 s $= \frac{100 \times 10^6}{8} \times 120 = 1.5 \times 10^9$.
$2^{30} \approx 1.07 \times 10^9$ is too small, while $2^{31} \approx 2.1 \times 10^9$ is enough. So 32, 34 and 36 bits are valid.""")

q(51, "dm", "MSQ", 2, r"Let X be a set and $2^X$ its powerset. Define $A \Delta B = (A - B) \cup (B - A)$. Let $H = (2^X, \Delta)$. Which of the following statements about H is/are correct?",
  ["H is a group.", "Every element in H has an inverse, but H is NOT a group.",
   r"For every $A \in 2^X$, the inverse of A is the complement of A.", r"For every $A \in 2^X$, the inverse of A is A."], "A,D",
  r"""Symmetric difference is closed and associative, the identity is $\emptyset$, and $A \Delta A = \emptyset$. So $H$ is a group in which every element is its own inverse.""")

q(52, "cn", "MSQ", 2, "You click on the www.gate-2023.in URL in a web browser. The browser cache is empty, and the IP address is not cached, so a DNS lookup is triggered over the 3-tier DNS hierarchy in iterative mode. No records are cached anywhere. Let RTT be the round trip time between your host and the DNS servers, and also between your host and the web server. The HTML file has negligible transmission and rendering time and references 10 equally small objects on the same server.\n\nWhich of the following is/are CORRECT about the minimum elapsed time between clicking and fully rendering the page?",
  ["7 RTTs, in case of non-persistent HTTP with 5 parallel TCP connections.", "5 RTTs, in case of persistent HTTP with pipelining.",
   "9 RTTs, in case of non-persistent HTTP with 5 parallel TCP connections.", "6 RTTs, in case of persistent HTTP with pipelining."], "C,D",
  r"""- **DNS:** root, TLD and authoritative servers take 3 RTT.
- **Base HTML:** TCP handshake plus request take 2 RTT, so we are at 5 RTT.
- **Non-persistent, 5 parallel:** 10 objects take 2 rounds × 2 RTT = 4 RTT, for a total of **9**.
- **Persistent with pipelining:** all 10 requests go together on the open connection, adding 1 RTT for a total of **6**.""")

q(53, "em", "MSQ", 2, "Two fair coins are tossed. Let A be the event HEAD on both throws, B the event HEAD on the first throw, and C the event HEAD on the second throw. Which of the following statements is/are TRUE?",
  ["A and B are independent.", "A and C are independent.", "B and C are independent.", "Prob(B|C) = Prob(B)"], "C,D",
  r"""- $P(A) = 1/4$ and $P(A \cap B) = P(A) = 1/4$, but $P(A)P(B) = 1/8$, so A and B are not independent. A and C fail the same way.
- $P(B \cap C) = 1/4 = P(B)P(C)$, so B and C are independent, which also means $P(B \mid C) = P(B)$.""")

q(54, "algo", "MSQ", 2, """Consider Function 1 and Function 2:
```
Function 1                  Function 2
while n > 1 do              for i = 1 to 100*n do
   for i = 1 to n do           x = x + 1;
      x = x + 1;            end for
   end for
   n = n/2;
end while
```
Let $f_1(n)$ and $f_2(n)$ be the number of times `x = x + 1` runs in Function 1 and Function 2. Which of the following is/are TRUE?""",
  [r"$f_1(n) \in \Theta(f_2(n))$", r"$f_1(n) \in o(f_2(n))$", r"$f_1(n) \in \omega(f_2(n))$", r"$f_1(n) \in O(n)$"], "A,D",
  r"$f_1(n) = n + n/2 + n/4 + \dots < 2n$, so $f_1 = \Theta(n)$. $f_2 = 100n = \Theta(n)$. They grow at the same rate, and $f_1 \in O(n)$.")

q(55, "dm", "MSQ", 2, r"""Let G be a simple, finite, undirected graph with vertices $v_1, \dots, v_n$, and let $\Delta(G)$ be its maximum degree. Color the vertices greedily:
for $i = 1, \dots, n$: color($v_i$) ← the smallest positive integer not used by any neighbour of $v_i$.

Which of the following statements is/are TRUE?""",
  ["This procedure results in a proper vertex coloring of G.", r"The number of colors used is at most $\Delta(G) + 1$.",
   r"The number of colors used is at most $\Delta(G)$.", "The number of colors used is equal to the chromatic number of G."], "A,B",
  r"""Each vertex avoids its neighbours' colours, so the colouring is proper. A vertex has at most $\Delta$ neighbours, so one of the colours $1..\Delta+1$ is always free.
$\Delta$ colours are not always enough (a triangle has $\Delta = 2$ but needs 3), and greedy can use more than the chromatic number for a bad vertex order.""")

q(56, "algo", "NAT", 2, r"Let $U = \{1, 2, 3\}$ and $2^U$ its powerset. Consider an undirected graph G with vertex set $2^U$, where (A, B) is an edge iff $A \ne B$ and either $A \subsetneq B$ or $B \subsetneq A$. Let $\mathcal{B}(A)$ be the set of all possible orderings in which the vertices can be visited in a BFS starting from A. The cardinality of $\mathcal{B}(\emptyset)$ is ______.",
  ans=[5040, 5040], exp=r"""$\emptyset$ is a proper subset of each of the other 7 subsets, so all 7 are its neighbours. BFS from $\emptyset$ visits all of them at level 1 in any order: $7! = 5040$.""")

q(57, "os", "NAT", 2, """Consider `int D[128][128];` stored in row-major order. Demand paging is used, and each physical page frame holds 512 elements of D. LRU page replacement is used, and the process has 30 page frames. It runs:
```c
for (int i = 0; i < 128; i++)
    for (int j = 0; j < 128; j++)
        D[j][i] *= 10;
```
The number of page faults generated is ______.""", ans=[4096, 4096],
  exp=r"""One page holds 512 elements, which is 4 rows, so D spans 32 pages.
The inner loop goes down a column, touching all 32 pages (4 consecutive accesses per page, the first one faulting).
With only 30 frames, LRU on a cycle of 32 pages always evicts the page needed next, so every column causes 32 faults: $128 \times 32 = 4096$.""")

q(58, "os", "NAT", 2, "A computer system has 57-bit virtual addressing with multi-level tree-structured page tables with L levels. The page size is 4 KB and a page table entry at any level occupies 8 bytes. The value of L is ______.",
  ans=[5, 5], exp=r"""The offset is 12 bits, leaving $57 - 12 = 45$ bits for page numbers.
One page holds $4096 / 8 = 512 = 2^9$ entries, so each level resolves 9 bits: $L = 45 / 9 = 5$.""")

q(59, "pds", "NAT", 2, """Consider the sequence a0 = 1, a1 = 5, a2 = 7, a3 = 8, a4 = 9, a5 = 2. A stack S and a queue Q are initially empty.
I: push a0 to a5 in order into S.
II: enqueue a0 to a5 in order into Q.
III: pop an element from S.
IV: dequeue an element from Q.
V: pop an element from S.
VI: dequeue an element from Q.
VII: dequeue an element from Q and push it into S.
VIII: repeat operation VII three times.
IX: pop an element from S.
X: pop an element from S.

The top element of S after executing these operations is ______.""", ans=[8, 8],
  exp="""- After I and II: S = [1 5 7 8 9 2] (top 2), and Q = 1 5 7 8 9 2 (front 1).
- III pops 2, IV removes 1, V pops 9, VI removes 5. Now S = [1 5 7 8] and Q = 7 8 9 2.
- VII and VIII move 7, 8, 9, 2 onto S, giving S = [1 5 7 8 7 8 9 2].
- IX pops 2 and X pops 9, so the top is **8**.""")

q(60, "cd", "NAT", 2, r"""Consider the syntax directed translation below. N is the start symbol, and 0.val = 0, 1.val = 1.
$N \to I\#F$: $N.val = I.val + F.val$
$I \to I_1 B$: $I.val = 2\,I_1.val + B.val$
$I \to B$: $I.val = B.val$
$F \to B F_1$: $F.val = \tfrac12(B.val + F_1.val)$
$F \to B$: $F.val = \tfrac12 B.val$
$B \to 0$ | $B \to 1$: $B.val$ = the digit's value

The value computed for the input string `10#011` is ______ (rounded off to three decimal places).""",
  ans=[2.374, 2.376], exp=r"""The scheme reads a binary number with a fractional part.
- $I$ for "10" $= 2$.
- $F$ is built from the right: "1" → 0.5, "11" → $\frac12(1 + 0.5) = 0.75$, "011" → $\frac12(0 + 0.75) = 0.375$.
- $N = 2 + 0.375 = 2.375$, which is $(10.011)_2$.""")

q(61, "db", "NAT", 2, """The table Student has primary key rollNum:

| rollNum | name | gender | marks |
|---|---|---|---|
| 1 | Naman | M | 62 |
| 2 | Aliya | F | 70 |
| 3 | Aliya | F | 80 |
| 4 | James | M | 82 |
| 5 | Swati | F | 65 |

```sql
SELECT * FROM Student WHERE gender = 'F' AND marks > 65;
```
The number of rows returned by the query is ______.""", ans=[2, 2],
  exp="The female students are rows 2 (70), 3 (80) and 5 (65). Only 70 and 80 are > 65 (65 is not), so **2** rows.")

q(62, "db", "NAT", 2, "A database of fixed-length records is stored as an ordered file. It has 25,000 records of 100 bytes each; the primary key occupies 15 bytes. The data file is block-aligned (each record is fully inside a block). It is indexed by a primary index (one entry per data block: block-anchor key + block pointer), also stored as a block-aligned ordered file. The block size is 1024 bytes and a block pointer is 5 bytes. Binary search on an index file of b blocks takes ⌈log₂ b⌉ block accesses in the worst case.\n\nGiven a key, the number of block accesses required to identify the data block that may contain the record, in the worst case, is ______.",
  ans=[6, 6], exp=r"""- Records per block: $\lfloor 1024/100 \rfloor = 10$, so there are 2500 data blocks and 2500 index entries.
- Index entry size: $15 + 5 = 20$ bytes, so $\lfloor 1024/20 \rfloor = 51$ entries per block.
- Index blocks: $\lceil 2500/51 \rceil = 50$, so binary search takes $\lceil \log_2 50 \rceil = 6$ accesses.""")

q(63, "toc", "NAT", 2, r"Consider $L = \{w \in \{0,1\}^* \mid w \text{ does not contain three or more consecutive 1's}\}$. The minimum number of states in a DFA for L is ______.",
  ans=[4, 4], exp="Track the current run of 1's: 0, 1 or 2 (all accepting). Seeing a third 1 goes to a dead state. That gives 3 + 1 = **4** states, all distinguishable.")

q(64, "coa", "NAT", 2, "An 8-way set associative cache of size 64 KB is used in a system with a 32-bit address. The address is divided into TAG, INDEX, and BLOCK OFFSET. The number of bits in the TAG is ______.",
  ans=[19, 19], exp=r"""INDEX + OFFSET together address one way of the cache: $64\text{KB} / 8 = 8\text{KB} = 2^{13}$. So TAG $= 32 - 13 = 19$, whatever the block size is.""")

q(65, "cn", "NAT", 2, """The forwarding table of a router is:

| Subnet Number | Subnet Mask | Interface ID |
|---|---|---|
| 200.150.0.0 | 255.255.0.0 | 1 |
| 200.150.64.0 | 255.255.224.0 | 2 |
| 200.150.68.0 | 255.255.255.0 | 3 |
| 200.150.68.64 | 255.255.255.224 | 4 |
| Default | | 0 |

A packet for destination 200.150.68.118 arrives. It will be forwarded to the interface with ID ______.""", ans=[3, 3],
  exp="""Check each entry for a match:
- /16 200.150.x.x matches.
- /19 covers third octets 64–95, and 68 is in that range, so it matches.
- /24 200.150.68.x matches.
- /27 200.150.68.64 covers .64–.95, but .118 is outside it.
The longest match is the /24, so interface **3**.""")
