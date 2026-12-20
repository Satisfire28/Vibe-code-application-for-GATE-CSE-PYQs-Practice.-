from common import make
Q, _q = make(2017, "2017 Set 1")
# In this paper's key, CS questions are 1-55 and GA questions 56-65; GA ones are labelled "GA Q1".."GA Q10" here.


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


q = _q

q(1, "dm", "MCQ", 1, r"""The statement $(\lnot p) \Rightarrow (\lnot q)$ is logically equivalent to which of the statements below?
I. $p \Rightarrow q$  II. $q \Rightarrow p$  III. $(\lnot q) \vee p$  IV. $(\lnot p) \vee q$""",
  ["I only", "I and IV only", "II only", "II and III only"], "D",
  r"$\lnot p \Rightarrow \lnot q$ is $p \vee \lnot q$, which is the contrapositive $q \Rightarrow p$. So II and III.")
q(2, "dm", "MCQ", 1, r"""Consider the first-order logic sentence $F: \forall x(\exists y\, R(x, y))$. Assuming non-empty logical domains, which of the sentences below are *implied* by F?
I. $\exists y(\exists x\, R(x,y))$  II. $\exists y(\forall x\, R(x,y))$  III. $\forall y(\exists x\, R(x,y))$  IV. $\lnot\exists x(\forall y\, \lnot R(x,y))$""",
  ["IV only", "I and IV only", "II only", "II and III only"], "B",
  "F says every x has some partner y. Then some pair exists (I), and no x lacks a partner (IV is F rewritten). II and III would need a single y for all x, or every y to be hit, which F doesn't guarantee.")
q(3, "em", "MCQ", 1, r"Let $c_1, \dots, c_n$ be scalars, not all zero, such that $\sum_{i=1}^n c_ia_i = 0$, where the $a_i$ are column vectors in $\mathbb{R}^n$. Consider the system $Ax = b$, where $A = [a_1, \dots, a_n]$ and $b = \sum_{i=1}^n a_i$. The set of equations has",
  [r"a unique solution at $x = J_n$, where $J_n$ is the n-dimensional vector of all 1s", "no solution", "infinitely many solutions", "finitely many solutions"], "C",
  r"$x = J_n$ is a solution, since $AJ_n = b$. The columns are dependent ($Ac = 0$ with $c \ne 0$), so $J_n + tc$ is a solution for every $t$: infinitely many.")
q(4, "algo", "MCQ", 1, r"Consider the following functions from positive integers to real numbers: $10, \sqrt n, n, \log_2 n, \frac{100}{n}$. The CORRECT arrangement in increasing order of asymptotic complexity is:",
  [r"$\log_2 n, \frac{100}{n}, 10, \sqrt n, n$", r"$\frac{100}{n}, 10, \log_2 n, \sqrt n, n$", r"$10, \frac{100}{n}, \sqrt n, \log_2 n, n$", r"$\frac{100}{n}, \log_2 n, 10, \sqrt n, n$"], "B",
  r"$\frac{100}{n} \to 0$, 10 is constant, and $\log n < \sqrt n < n$.")
q(5, "algo", "MCQ", 1, "Match the algorithms to their design paradigms: (P) Kruskal, (Q) Quicksort, (R) Floyd-Warshall; (i) Divide and Conquer, (ii) Greedy, (iii) Dynamic Programming.",
  ["P↔ii, Q↔iii, R↔i", "P↔iii, Q↔i, R↔ii", "P↔ii, Q↔i, R↔iii", "P↔i, Q↔ii, R↔iii"], "C",
  "Kruskal greedily picks the cheapest safe edge. Quicksort partitions and recurses. Floyd-Warshall builds a DP table.")
q(6, "pds", "MCQ", 1, "Let T be a binary search tree with 15 nodes. The minimum and maximum possible heights of T are (a single node has height 0):",
  ["4 and 15 respectively", "3 and 14 respectively", "4 and 14 respectively", "3 and 15 respectively"], "B",
  r"The most balanced tree is a perfect tree of height 3 ($2^4 - 1 = 15$). The tallest is a chain of 15 nodes, which has height 14.")
q(7, "dl", "MCQ", 1, "The n-bit fixed-point representation of an unsigned real number X uses f bits for the fraction part. Let i = n − f. The range of decimal values for X in this representation is",
  [r"$2^{-f}$ to $2^i$", r"$2^{-f}$ to $(2^i - 2^{-f})$", r"0 to $2^i$", r"0 to $(2^i - 2^{-f})$"], "D",
  r"All zeros gives 0. All ones gives $2^i - 1$ for the integer part plus $1 - 2^{-f}$ for the fraction: $2^i - 2^{-f}$.")
q(8, "pds", "MCQ", 1, """Consider the C code fragment below.
```c
typedef struct node {
    int data;
    node* next;
} node;

void join(node* m, node* n){
    node* p = n;
    while(p->next != NULL) {
        p = p->next;
    }
    p->next = m;
}
```
Assuming that m and n point to valid NULL-terminated linked lists, invocation of join will""",
  ["append list m to the end of list n for all inputs.", "either cause a null pointer dereference or append list m to the end of list n.",
   "cause a null pointer dereference for all inputs.", "append list n to the end of list m for all inputs."], "B",
  "If n is an empty list (NULL), `p->next` dereferences NULL. Otherwise the loop finds n's last node and attaches m there.")
q(9, "dl", "MCQ", 1, r"Two 8-bit numbers $A_7\cdots A_0$ and $B_7\cdots B_0$ in 2's complement ($A_0$, $B_0$ least significant) are added using a ripple-carry adder, giving sum bits $S_7\cdots S_0$ and carry bits $C_7\cdots C_0$. An overflow is said to have occurred if",
  [r"the carry bit $C_7$ is 1", r"all the carry bits ($C_7, \dots, C_0$) are 1", r"$(A_7 \cdot B_7 \cdot \overline{S_7} + \overline{A_7} \cdot \overline{B_7} \cdot S_7)$ is 1", r"$(A_0 \cdot B_0 \cdot \overline{S_0} + \overline{A_0} \cdot \overline{B_0} \cdot S_0)$ is 1"], "C",
  "Overflow happens when two numbers of the same sign give a result of the opposite sign. The sign bits are $A_7$, $B_7$ and $S_7$.")
q(10, "toc", "MCQ", 1, r"""Consider the grammar over $\{a, b, c\}$ with start symbol S:
$S \to abScT \mid abcT$
$T \to bT \mid b$
Which one represents the language generated by the grammar?""",
  [r"$\{(ab)^n(cb)^n \mid n \ge 1\}$", r"$\{(ab)^ncb^{m_1}cb^{m_2}\cdots cb^{m_n} \mid n, m_1, \dots, m_n \ge 1\}$", r"$\{(ab)^n(cb^m)^n \mid m, n \ge 1\}$", r"$\{(ab)^n(cb^n)^m \mid m, n \ge 1\}$"], "B",
  r"Each use of S adds one $ab$ at the front and one $cT$ at the back, and every T independently becomes $b^{m_i}$ with $m_i \ge 1$. So the counts after each c can differ.")
q(11, "coa", "MCQ", 1, """Consider the C struct defined below:
```c
struct data {
    int marks [100];
    char grade;
    int cnumber;
};
struct data student;
```
The base address of student is in register R1. The field student.grade can be accessed efficiently using""",
  ["Post-increment addressing mode, (R1)+", "Pre-decrement addressing mode, −(R1)", "Register direct addressing mode, R1", "Index addressing mode, X(R1), where X is an offset represented in 2's complement 16-bit representation."], "D",
  "grade sits at a fixed offset (400 bytes) from the struct's base address. Base register plus constant offset is indexed addressing.")
q(12, "cd", "MCQ", 1, """Consider the intermediate program in three address code:
```
p = a - b
q = p * c
p = u * v
q = p + q
```
Which one of the following corresponds to a static single assignment form of the above code?""",
  ["p1 = a − b; q1 = p1 * c; p1 = u * v; q1 = p1 + q1", "p3 = a − b; q4 = p3 * c; p4 = u * v; q5 = p4 + q4",
   "p1 = a − b; q1 = p2 * c; p3 = u * v; q2 = p4 + q3", "p1 = a − b; q1 = p * c; p2 = u * v; q2 = p + q"], "B",
  "In SSA every assignment gets a new name and every use refers to the latest definition. Only B does both (the subscripts don't need to start at 1). A reassigns p1 and q1; C and D use undefined or stale names.")
q(13, "pds", "MCQ", 1, """Consider the following C code:
```c
#include <stdio.h>
int *assignval(int *x, int val) {
    *x = val;
    return x;
}
void main () {
    int *x = malloc(sizeof(int));
    if(NULL == x) return;
    x = assignval(x,0);
    if(x) {
        x = (int *)malloc(sizeof(int));
        if(NULL == x) return;
        x = assignval(x,10);
    }
    printf("%d\\n", *x);
    free(x);
}
```
The code suffers from which one of the following problems:""",
  ["compiler error as the return of malloc is not typecast appropriately", "compiler error because the comparison should be made as x == NULL and not as shown",
   "compiles successfully but execution may result in dangling pointer", "compiles successfully but execution may result in memory leak"], "D",
  "The first malloc'd block is lost when x is overwritten by the second malloc and is never freed. That is a memory leak. In C, `void*` converts automatically and `NULL == x` is valid.")
q(14, "cn", "MCQ", 1, "After completing data transfer, a TCP client calls close and a FIN segment is sent to the TCP server. Server-side TCP responds with an ACK, which the client receives. As per the TCP state diagram (RFC 793), in which state does the client-side TCP connection wait for the FIN from the server?",
  ["LAST-ACK", "TIME-WAIT", "FIN-WAIT-1", "FIN-WAIT-2"], "D", "The client sends FIN and enters FIN-WAIT-1. When the ACK arrives it moves to FIN-WAIT-2 and waits there for the server's FIN.")
q(15, "cn", "MCQ", 1, """A sender S sends a message m to receiver R, digitally signed by S with its private key. Which of these security violations are possible?
(I) S can launch a birthday attack to replace m with a fraudulent message.
(II) A third party attacker can launch a birthday attack to replace m with a fraudulent message.
(III) R can launch a birthday attack to replace m with a fraudulent message.""",
  ["(I) and (II) only", "(I) only", "(II) only", "(II) and (III) only"], "B",
  "A birthday attack needs to find two messages with the same hash before signing. Only the signer S can then get one signed and later swap in the other. Others can't produce a new valid signature.")
q(16, "db", "MCQ", 1, r"The FDs $V \to W$, $VW \to X$, $Y \to VX$, $Y \to Z$ hold on R(V, W, X, Y, Z). Which is an irreducible equivalent (minimal cover)?",
  [r"$V \to W$, $V \to X$, $Y \to V$, $Y \to Z$", r"$V \to W$, $W \to X$, $Y \to V$, $Y \to Z$", r"$V \to W$, $V \to X$, $Y \to V$, $Y \to X$, $Y \to Z$", r"$V \to W$, $W \to X$, $Y \to V$, $Y \to X$, $Y \to Z$"], "A",
  r"Since $V \to W$, W is extraneous in $VW \to X$, giving $V \to X$. Split $Y \to VX$; $Y \to X$ then follows from $Y \to V \to X$, so drop it.")
q(17, "cd", "MCQ", 1, r"""Consider the grammar:
$P \to xQRS$
$Q \to yz \mid z$
$R \to w \mid \varepsilon$
$S \to y$
What is FOLLOW(Q)?""", [r"$\{R\}$", r"$\{w\}$", r"$\{w, y\}$", "{w, ＄}"], "C",
  "R follows Q, so FIRST(R) = {w} is in FOLLOW(Q). R can be empty, so FIRST(S) = {y} is too.")
q(18, "os", "MCQ", 1, "Threads of a process share", ["global variables but not heap.", "heap but not global variables.", "neither global variables nor heap.", "both heap and global variables."], "D",
  "Threads share the whole address space (code, globals, heap). Only stacks and registers are per-thread.")
q(19, "em", "NAT", 1, r"Let X be a Gaussian random variable with mean 0 and variance $\sigma^2$. Let $Y = \max(X, 0)$. The median of Y is ______.",
  ans=[0, 0], exp=r"$P(Y = 0) = P(X \le 0) = 0.5$, so $P(Y \le 0) \ge 0.5$ and $P(Y \ge 0) = 1$. The median is **0**.")
q(20, "dm", "NAT", 1, "Let T be a tree with 10 vertices. The sum of the degrees of all the vertices in T is ______.",
  ans=[18, 18], exp="A tree with 10 vertices has 9 edges, and each edge adds 2 to the degree sum: **18**.")
q(21, "dl", "NAT", 1, """Consider the Karnaugh map below (rows dc, columns ba; X = don't care, blank = 0):

| dc \\\\ ba | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | | X | X | |
| 01 | 1 | | | X |
| 11 | 1 | | | 1 |
| 10 | | X | X | |

All inputs and their complements are available. The logic is implemented using 2-input NOR gates only. The minimum number of gates required is ______.""",
  ans=[1, 1], exp=r"The 1s (with one don't care) form the group $c = 1, a = 0$, so $F = c\,\bar a = \overline{\bar c + a} = \text{NOR}(\bar c, a)$. That is **1** gate.")
q(22, "toc", "NAT", 1, r"Consider the language L given by the regular expression $(a + b)^*b(a + b)$ over {a, b}. The smallest number of states needed in a DFA accepting L is ______.",
  ans=[4, 4], exp=r"L means the second-to-last symbol is b. The DFA must remember the last 2 symbols: $2^2 = 4$ states.")
q(23, "db", "NAT", 1, """The relation EMP(EmpId, EmpName, DeptName) has 13 employees: 4 in department AA, 3 in AB, 3 in AC, 2 in AD and 1 in AE.
```sql
SELECT AVG(EC.Num)
FROM EC
WHERE (DeptName, Num) IN
      (SELECT DeptName, COUNT(EmpId) AS EC(DeptName, Num)
       FROM EMP
       GROUP BY DeptName)
```
The output of executing the SQL query is ______.""", ans=[2.6, 2.6], exp="EC holds the per-department counts 4, 3, 3, 2, 1. Their average is 13 / 5 = **2.6**.")
q(24, "os", "NAT", 1, """Consider the processes:

| Process | Arrival (ms) | Burst (ms) |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 3 | 3 |
| P3 | 5 | 5 |
| P4 | 6 | 2 |

With pre-emptive shortest remaining time first, the average waiting time across all processes is ______ ms.""", ans=[3, 3],
  exp="Timeline: P1 0–3, P2 3–6, P4 6–8, P1 8–12, P3 12–17. Waiting times: P1 5, P2 0, P3 7, P4 0. Average 12 / 4 = **3**.")
q(25, "coa", "NAT", 1, "In a two-level cache hierarchy with L1 and L2, an application makes 1.4 memory accesses per instruction on average. The L1 miss rate is 0.1, and L2 has on average 7 misses per 1000 instructions. The miss rate of L2, correct to two decimal places, is ______.",
  ans=[0.05, 0.05], exp="Accesses reaching L2 per instruction: 1.4 × 0.1 = 0.14. L2 misses per instruction: 0.007. Miss rate = 0.007 / 0.14 = **0.05**.")
q(26, "algo", "MCQ", 2, "Let G be any connected undirected edge-weighted graph with positive and distinct weights. (I) The Minimum Spanning Tree of G is always unique. (II) The shortest path between any two vertices of G is always unique. Which are necessarily true?",
  ["(I) only", "(II) only", "both (I) and (II)", "neither (I) nor (II)"], "A",
  "Distinct weights make the MST unique. Two different paths can still have the same total weight, e.g. 1 + 4 = 2 + 3, so shortest paths need not be unique.")
q(27, "os", "MCQ", 2, "A multithreaded program P runs with x threads and uses y locks. All locks are non-reentrant: a thread holding lock l cannot re-acquire l without releasing it. A thread that can't get a lock blocks until it is available. The minimum values of x and y together for which P can deadlock are:",
  ["x = 1, y = 2", "x = 2, y = 1", "x = 2, y = 2", "x = 1, y = 1"], "D",
  "One thread trying to acquire a lock it already holds blocks forever, waiting on itself.")
q(28, "em", "MCQ", 2, r"The value of $\displaystyle\lim_{x \to 1} \frac{x^7 - 2x^5 + 1}{x^3 - 3x^2 + 2}$",
  ["is 0", "is −1", "is 1", "does not exist"], "C",
  r"At $x = 1$ it is $\frac00$. By L'Hôpital: $\frac{7x^6 - 10x^4}{3x^2 - 6x}$ at 1 gives $\frac{-3}{-3} = 1$.")
q(29, "dm", "MCQ", 2, r"Let p, q and r be propositions and the expression $(p \to q) \to r$ be a contradiction. Then the expression $(r \to p) \to q$ is",
  ["a tautology.", "a contradiction.", "always TRUE when p is FALSE.", "always TRUE when q is TRUE."], "D",
  r"For $(p \to q) \to r$ to always be false, r must be false (and $p \to q$ true). Then $r \to p$ is true, so the expression reduces to just q. It is true whenever q is true.")
q(30, "em", "MCQ", 2, r"Let u and v be two vectors in $\mathbb{R}^2$ with $\|u\| = 2\|v\|$. What is the value of α such that $w = u + \alpha v$ bisects the angle between u and v?",
  ["2", "1/2", "1", "−1/2"], "A",
  r"The bisector points along $\frac{u}{\|u\|} + \frac{v}{\|v\|} = \frac{1}{\|u\|}(u + 2v)$, so $\alpha = 2$.")
q(31, "em", "MCQ", 2, r"""Let A be an $n \times n$ real symmetric matrix of rank 2 with $\sum_{i=1}^n\sum_{j=1}^n A_{ij}^2 = 50$.
(I) One eigenvalue must be in [−5, 5]
(II) The eigenvalue with the largest magnitude must be strictly greater than 5
Which are necessarily CORRECT?""", ["Both (I) and (II)", "(I) only", "(II) only", "Neither (I) nor (II)"], "B",
  r"For a symmetric matrix, $\sum A_{ij}^2 = \sum \lambda_i^2$. Rank 2 means two non-zero eigenvalues with $\lambda_1^2 + \lambda_2^2 = 50$, and the rest are 0, which lies in [−5, 5]. With $\lambda_1 = \lambda_2 = 5$, the largest magnitude is exactly 5, so (II) fails.")
q(32, "cn", "MCQ", 2, r"A network uses polynomials over GF(2) for error checking with 8 information bits and uses $x^3 + x + 1$ as the generator polynomial to generate the check bits. The message 01011011 is transmitted as",
  ["01011011010", "01011011011", "01011011101", "01011011100"], "C",
  "The generator is 1011. Append 3 zeros (01011011000) and divide mod 2. The remainder is 101, which gets appended: 01011011**101**.")
q(33, "dl", "MCQ", 2, r"A T flip-flop (output $Q_1$) and a D flip-flop (output $Q_0$) share a clock. The D flip-flop's output feeds the T input, and the T flip-flop's output feeds the D input. Initially $Q_0 = Q_1 = 1$. The outputs $Q_1Q_0$ after the 3rd cycle and after the 4th cycle are, respectively,",
  ["11 and 00", "11 and 01", "00 and 11", "01 and 01"], "B",
  r"Next state: $Q_1 \leftarrow Q_1 \oplus Q_0$ and $Q_0 \leftarrow Q_1$. Starting from 11: 01, 10, **11** (3rd), **01** (4th).")
q(34, "toc", "MCQ", 2, r"If G is a grammar with productions $S \to SaS \mid aSb \mid bSa \mid SS \mid \epsilon$, which one of the following strings is not generated by G?",
  ["abab", "aaab", "abbaa", "babba"], "D",
  "Every production adds at least as many a's as b's, so generated strings never have more b's than a's. babba has 3 b's and 2 a's.")
q(35, "pds", "MCQ", 2, """Consider the following two functions.
```c
void fun1(int n) {           void fun2(int n) {
    if(n == 0) return;           if(n == 0) return;
    printf("%d", n);             printf("%d", n);
    fun2(n - 2);                 fun1(++n);
    printf("%d", n);             printf("%d", n);
}                            }
```
The output printed when fun1(5) is called is""", ["53423122233445", "53423120112233", "53423122132435", "53423120213243"], "A",
  "fun2 increments n before calling fun1, then prints the incremented value. Tracing the calls prints 5 3 4 2 3 1 2 on the way down; fun2(0) returns at once. On the way back each call prints its own n: 2 2 3 3 4 4 5. Output: 53423122233445.")
q(36, "pds", "MCQ", 2, """Consider the C functions foo and bar:
```c
int foo(int val) {
    int x = 0;
    while(val > 0) {
        x = x + foo(val--);
    }
    return val;
}
int bar(int val) {
    int x = 0;
    while(val > 0) {
        x = x + bar(val-1);
    }
    return val;
}
```
Invocations of foo(3) and bar(3) will result in:""",
  ["Return of 6 and 6 respectively.", "Infinite loop and abnormal termination respectively.", "Abnormal termination and infinite loop respectively.", "Both terminating abnormally."], "C",
  "`foo(val--)` passes the old value (3), so foo(3) calls foo(3) forever until the stack overflows (abnormal termination). bar(1) calls bar(0), which returns, but bar(1)'s own val never changes, so its while loop runs forever.")
q(37, "toc", "MCQ", 2, r"""Consider the grammars over {a, b, c} (S and T are non-terminals):
$G_1: S \to aSb \mid T,\ T \to cT \mid \epsilon$
$G_2: S \to bSa \mid T,\ T \to cT \mid \epsilon$
The language $L(G_1) \cap L(G_2)$ is""", ["Finite.", "Not finite but regular.", "Context-Free but not regular.", "Recursive but not context-free."], "B",
  r"$L(G_1) = \{a^nc^mb^n\}$ and $L(G_2) = \{b^nc^ma^n\}$. A string in both must have $n = 0$, so the intersection is $c^*$: infinite but regular.")
q(38, "toc", "MCQ", 2, r"Over {a, b, c}, let $L_1 = \{a^nb^nc^m \mid m, n \ge 0\}$ and $L_2 = \{a^mb^nc^n \mid m, n \ge 0\}$. Which are context-free? I. $L_1 \cup L_2$  II. $L_1 \cap L_2$",
  ["I only", "II only", "I and II", "Neither I nor II"], "A",
  r"CFLs are closed under union. $L_1 \cap L_2 = \{a^nb^nc^n\}$ is not context-free.")
q(39, "toc", "MCQ", 2, r"Let A and B be finite alphabets and # a symbol outside both. Let f be a total function from $A^*$ to $B^*$. f is *computable* if some Turing machine, given input x, always halts with f(x) on its tape. Let $L_f = \{x\#f(x) \mid x \in A^*\}$. Which statement is true?",
  [r"f is computable if and only if $L_f$ is recursive.", r"f is computable if and only if $L_f$ is recursively enumerable.", r"If f is computable then $L_f$ is recursive, but not conversely.", r"If f is computable then $L_f$ is recursively enumerable, but not conversely."], "A",
  r"If f is computable, compute f(x) and compare: $L_f$ is decidable. Conversely, if $L_f$ is decidable, try every y in order until $x\#y$ is accepted. f is total, so this always halts with f(x).")
q(40, "os", "MCQ", 2, "Belady's anomaly is that the page-fault rate may increase as the number of allocated frames increases. S1: Random page replacement suffers from Belady's anomaly. S2: LRU page replacement suffers from Belady's anomaly. Which is CORRECT?",
  ["S1 is true, S2 is true", "S1 is true, S2 is false", "S1 is false, S2 is true", "S1 is false, S2 is false"], "B",
  "Random replacement can behave like FIFO, so it can show the anomaly. LRU is a stack algorithm, which means more frames never cause more faults.")
q(41, "db", "MCQ", 2, r"""Relations EMP(EmpId, EmpName, DeptId) and DEPT(DeptName, DeptId); DeptId may be NULL in EMP. Which of these tuple relational calculus queries are safe?
(I) $\{t \mid \exists u \in EMP(t[EmpName] = u[EmpName] \wedge \forall v \in DEPT(t[DeptId] \ne v[DeptId]))\}$
(II) $\{t \mid \exists u \in EMP(t[EmpName] = u[EmpName] \wedge \exists v \in DEPT(t[DeptId] \ne v[DeptId]))\}$
(III) $\{t \mid \exists u \in EMP(t[EmpName] = u[EmpName] \wedge \exists v \in DEPT(t[DeptId] = v[DeptId]))\}$""",
  ["(I) and (II) only", "(I) and (III) only", "(II) and (III) only", "(I), (II) and (III)"], "D",
  "In all three, t's attributes are tied to tuples that exist in EMP (and DEPT), and each quantifier ranges over a finite relation. So every query returns a finite answer: all are safe.")
q(42, "db", "MCQ", 2, r"""A database assigns unique timestamps to transactions using Lamport's logical clock. T1 holds a lock on resource R, and T2 requests a conflicting lock on R. To prevent deadlocks:
if $TS(T_2) < TS(T_1)$ then $T_1$ is killed, else $T_2$ waits.
A killed transaction is restarted with the same timestamp, and any transaction that isn't killed terminates eventually. Which one is TRUE?""",
  ["The database system is both deadlock-free and starvation-free.", "The database system is deadlock-free, but not starvation-free.",
   "The database system is starvation-free, but not deadlock-free.", "The database system is neither deadlock-free nor starvation-free."], "A",
  "This is wound-wait: only younger transactions ever wait for older ones, so no wait cycle can form. A killed transaction keeps its old timestamp, so it eventually becomes the oldest and can't be killed again. No starvation.")
q(43, "cd", "NAT", 2, """Consider the grammar:
```
stmt   -> if expr then expr else expr; stmt | ε
expr   -> term relop term | term
term   -> id | number
id     -> a | b | c
number -> [0-9]
```
where relop is a relational operator and ε is the empty statement. A program P following this grammar contains ten `if` terminals. The number of control flow paths in P is ______. (For example, `if e1 then e2 else e3` has 2 paths: e1 → e2 and e1 → e3.)""",
  ans=[1024, 1024], exp=r"The if statements come one after another, and each one independently takes one of 2 branches: $2^{10} = 1024$ paths.")
q(44, "cn", "NAT", 2, "In an RSA cryptosystem, A uses primes p = 13 and q = 17 to generate her keys. If the public key of A is 35, then the private key of A is ______.",
  ans=[11, 11], exp=r"$\varphi = 12 \times 16 = 192$. We need $35d \equiv 1 \pmod{192}$: $35 \times 11 = 385 = 2 \times 192 + 1$, so $d = 11$.")
q(45, "cn", "NAT", 2, "Stop-and-Wait ARQ parameters: channel bit rate 1 Mbps; propagation delay 0.75 ms; time to process a frame 0.25 ms; information frame 1980 bytes; acknowledgement frame 20 bytes; overhead bytes in the information frame 20. Assuming no transmission errors, the transmission efficiency (in percent, to two decimal places) is ______.",
  ans=[86.5, 89.5], exp=r"""Each frame is 2000 bytes, of which 1980 are useful data.
- Frame transmission: 16 ms, of which useful data accounts for 15.84 ms.
- ACK: 0.16 ms. Propagation both ways: 1.5 ms. Processing: about 0.25–0.5 ms.

Efficiency $\approx \frac{15.84}{18.16} \approx 87.2\%$. The official key accepts 86.5–89.5, which covers the different ways of counting processing time.""")
q(46, "db", "NAT", 2, """The relation CR(StudentName, CourseName) contains:
SA: CA, CB, CC
SB: CB, CC
SC: CA, CB, CC
SD: CA, CB, CC, CD
SE: CD, CA, CB
SF: CA, CB, CC

The query is $T1 \\leftarrow \\pi_{CourseName}(\\sigma_{StudentName = 'SA'}(CR))$, then $T2 \\leftarrow CR \\div T1$. The number of rows in T2 is ______.""",
  ans=[4, 4], exp="T1 = {CA, CB, CC}. Division keeps students who take all three: SA, SC, SD and SF, so **4**.")
q(47, "dm", "NAT", 2, "The number of integers between 1 and 500 (both inclusive) that are divisible by 3 or 5 or 7 is ______.",
  ans=[271, 271], exp="By inclusion–exclusion: 166 + 100 + 71 − 33 − 23 − 14 + 4 = **271**.")
q(48, "algo", "NAT", 2, "Let A be an array of 31 numbers consisting of a sequence of 0's followed by a sequence of 1's. The problem is to find the smallest index i such that A[i] is 1, by probing the minimum number of locations in A. The worst case number of probes performed by an optimal algorithm is ______.",
  ans=[5, 5], exp=r"Binary search over the 32 possible boundary positions (0–31 zeros) needs $\log_2 32 = 5$ probes.")
q(49, "coa", "NAT", 2, """A RISC machine has 4-byte instructions. Branches use PC-relative addressing, with the offset in bytes measured from the address of the next instruction. Consider:
```
i   : add R2, R3, R4
i+1 : sub R5, R6, R7
i+2 : cmp R1, R9, R10
i+3 : beq R1, Offset
```
If the target of the branch instruction is i, then the decimal value of the Offset is ______.""",
  ans=[-16, -16], exp="The instruction after beq is at i + 4 (in instruction units). Jumping back to i is −4 instructions × 4 bytes = **−16**.")
q(50, "coa", "NAT", 2, "Instruction execution has 5 stages: IF, ID, OF, EX and WB, taking 5, 4, 20, 10 and 3 ns. A pipelined implementation needs buffering between stages with a 2 ns delay. Two pipelines are considered: (i) a naive pipeline (NP) with 5 stages, and (ii) an efficient pipeline (EP) where OF is split into OF1 and OF2 taking 12 ns and 8 ns. The speedup (to two decimal places) of EP over NP for 20 independent instructions with no hazards is ______.",
  ans=[1.49, 1.52], exp="""- NP: cycle = 20 + 2 = 22 ns, time = (5 + 19) × 22 = 528 ns.
- EP: cycle = 12 + 2 = 14 ns, time = (6 + 19) × 14 = 350 ns.

Speedup ≈ 528 / 350 ≈ **1.51**.""")
q(51, "coa", "NAT", 2, "A 2-way set associative cache has 256 blocks and uses LRU replacement, starting empty. Conflict misses are misses caused by several blocks competing for the same set; compulsory misses are first-time accesses. The sequence of memory block accesses (0, 128, 256, 128, 0, 128, 256, 128, 1, 129, 257, 129, 1, 129, 257, 129) is repeated 10 times. The number of conflict misses is ______.",
  ans=[76, 76], exp="""There are 128 sets, so blocks 0/128/256 share set 0 and 1/129/257 share set 1. Simulating LRU:
- In each set, the pattern X, 128-type, Y, 128-type keeps evicting the block needed next. That gives 4 conflict misses per set in the first round, and 4 per set in every later round.
- Total 6 compulsory misses, and 8 × 10 − 4 = **76** conflict misses.""")
q(52, "cd", "NAT", 2, r"Consider the expression $(a - 1) * (((b + c)/3) + d)$. Let X be the minimum number of registers required by an optimal code generation algorithm (without register spill) for a load/store architecture, where only load and store instructions can have memory operands and arithmetic instructions can have only register or immediate operands. The value of X is ______.",
  ans=[2, 2], exp="Evaluate the larger subtree first: load b, load c, add, divide by 3 (immediate), load d, add, which needs 2 registers. Keep that result, load a into the other register, subtract 1, multiply. **2** registers.")
q(53, "pds", "NAT", 2, """Consider the following C program. Recall that strlen returns size_t, an unsigned int.
```c
#include <stdio.h>
#include <string.h>
void printlength(char *s, char *t) {
    unsigned int c = 0;
    int len = ((strlen(s) - strlen(t)) > c) ? strlen(s) : strlen(t);
    printf("%d\\n", len);
}
void main() {
    char *x = "abc";
    char *y = "defgh";
    printlength(x, y);
}
```
The output of the program is ______.""", ans=[3, 3],
  exp="3 − 5 in unsigned arithmetic wraps to a huge positive number, which is > 0. So len = strlen(s) = **3**.")
q(54, "coa", "NAT", 2, "A cache with capacity N words and block size B words is to be designed. As a direct mapped cache, its TAG field is 10 bits. If it is instead designed as a 16-way set-associative cache, the length of the TAG field is ______ bits.",
  ans=[14, 14], exp=r"Going from direct-mapped to 16-way divides the number of sets by 16, so the index loses $\log_2 16 = 4$ bits and the tag gains them: 10 + 4 = **14**.")
q(55, "pds", "NAT", 2, """The output of executing the following C program is ______.
```c
#include <stdio.h>
int total(int v) {
    static int count = 0;
    while(v) {
        count += v&1;
        v >>= 1;
    }
    return count;
}
void main() {
    static int x = 0;
    int i = 5;
    for(; i > 0; i--) {
        x = x + total(i);
    }
    printf("%d\\n", x);
}
```""", ans=[23, 23], exp="""`total` adds the number of 1-bits in v to a running static count.
- i = 5 (101): count 2, x = 2
- i = 4: count 3, x = 5
- i = 3: count 5, x = 10
- i = 2: count 6, x = 16
- i = 1: count 7, x = **23**""")

ga(1, "MCQ", 1, "After Rajendra Chola returned from his voyage to Indonesia, he ______ to visit the temple in Thanjavur.",
   ["was wishing", "is wishing", "wished", "had wished"], "C", "The returning came first and the wishing after it, so the simple past *wished* fits.")
ga(2, "MCQ", 1, "Research in the workplace reveals that people work for many reasons _____________.",
   ["money beside", "beside money", "money besides", "besides money"], "D", "*Besides* means *in addition to*, and it comes before its object: *besides money*.")
ga(3, "MCQ", 1, "Rahul, Murali, Srinivas and Arul are seated around a square table. Rahul is sitting to the left of Murali. Srinivas is sitting to the right of Arul. Which of the following pairs are seated opposite each other?",
   ["Rahul and Murali", "Srinivas and Arul", "Srinivas and Murali", "Srinivas and Rahul"], "C",
   "Rahul and Murali are neighbours, and so are Srinivas and Arul. Working out the left/right positions around the square puts Srinivas opposite Murali.")
ga(4, "MCQ", 1, "Find the smallest number y such that y × 162 is a perfect cube.", ["24", "27", "32", "36"], "D",
   r"$162 = 2 \times 3^4$. Each exponent must become a multiple of 3, so multiply by $2^2 \times 3^2 = 36$.")
ga(5, "MCQ", 1, "The probability that a k-digit number does NOT contain the digits 0, 5, or 9 is", [r"$0.3^k$", r"$0.6^k$", r"$0.7^k$", r"$0.9^k$"], "C",
   r"Each digit has 7 of 10 allowed values, so $0.7^k$.")
ga(6, "MCQ", 2, "\"The hold of the nationalist imagination on our colonial past is such that anything inadequately or improperly nationalist is just not history.\" Which statement best reflects the author's opinion?",
   ["Nationalists are highly imaginative.", "History is viewed through the filter of nationalism.", "Our colonial past never happened.", "Nationalism has to be both adequately and properly imagined."], "B",
   "Only history that fits the nationalist view is accepted, so history is seen through a nationalist filter.")
ga(7, "MCQ", 2, "Six people are seated around a circular table. There are at least two men and two women. There are at least three right-handed persons. Every woman has a left-handed person to her immediate right. None of the women are right-handed. The number of women at the table is",
   ["2", "3", "4", "Cannot be determined"], "A",
   "Women are left-handed and each needs a left-handed person to her right, so left-handers come in runs that include women. With at least 3 right-handers (all men) among 6 people, the arrangement only works with exactly **2** women.")
ga(8, "MCQ", 2, r"The expression $\frac{(x + y) - |x - y|}{2}$ is equal to", ["the maximum of x and y", "the minimum of x and y", "1", "none of the above"], "B",
   r"If $x \ge y$: $\frac{x + y - x + y}{2} = y$. If $x < y$ it gives x. So it is the minimum.")
ga(9, "MCQ", 2, "Arun, Gulab, Neel and Shweta must each choose one shirt from four shirts coloured red, pink, blue and white. Arun dislikes red and Shweta dislikes white; Gulab and Neel like all colours. In how many different ways can they choose so that no one has a colour he or she dislikes?",
   ["21", "18", "16", "14"], "D", "Total 4! = 24. Arun gets red in 6 ways, Shweta gets white in 6 ways, both happen in 2 ways. 24 − 6 − 6 + 2 = **14**.")
