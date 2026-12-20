from common import make
Q, _q = make(2018)
# Skipped (need figures): GA Q9, CS Q18, Q38, Q47, Q52


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


q = _q

ga(1, "MCQ", 1, "\"From where are they bringing their books? ________ bringing _______ books from _____.\" The words that best fill the blanks are",
   ["Their, they're, there", "They're, their, there", "There, their, they're", "They're, there, there"], "B",
   "*They're* (they are) bringing *their* (belonging to them) books from *there* (that place).")
ga(2, "MCQ", 1, "\"A _________ investigation can sometimes yield new facts, but typically organized ones are more successful.\" The word that best fills the blank is",
   ["meandering", "timely", "consistent", "systematic"], "A",
   "The blank must contrast with *organized*. *Meandering* means wandering without a clear plan.")
ga(3, "MCQ", 1, "The area of a square is d. What is the area of the circle which has the diagonal of the square as its diameter?",
   [r"$\frac14\pi d$", r"$\pi d^2$", r"$\frac14\pi d^2$", r"$\frac12\pi d$"], "D",
   r"The diagonal squared is $2 \times$ the area, i.e. $2d$. The circle's area is $\pi\left(\frac{\text{diag}}{2}\right)^2 = \pi \cdot \frac{2d}{4} = \frac{\pi d}{2}$.")
ga(4, "MCQ", 1, "What would be the smallest natural number which when divided either by 20 or by 42 or by 76 leaves a remainder of 7 in each case?",
   ["3047", "6047", "7987", "63847"], "C", "LCM(20, 42, 76) = 7980, and 7980 + 7 = 7987.")
ga(5, "MCQ", 1, "What is the missing number in the sequence: 2, 12, 60, 240, 720, 1440, _____, 0",
   ["2880", "1440", "720", "0"], "B", "Each term is multiplied by 6, 5, 4, 3, 2, then 1, then 0. So 1440 × 1 = 1440, and 1440 × 0 = 0.")
ga(6, "MCQ", 2, "A philanthropist decided to gift Rs 750 to each male senior citizen and Rs 1000 to each female senior citizen in a town. There were 300 eligible senior citizens in all. Only 8/9th of the eligible men and 2/3rd of the eligible women claimed the gift. How much money (in Rupees) was given away in total?",
   ["1,50,000", "2,00,000", "1,75,000", "1,51,000"], "B",
   r"Each eligible man brings in $750 \times \frac89 = \frac{2000}{3}$ and each eligible woman $1000 \times \frac23 = \frac{2000}{3}$, the same amount. Total $= 300 \times \frac{2000}{3} = 2{,}00{,}000$.")
ga(7, "MCQ", 2, r"If $pqr \ne 0$ and $p^{-x} = \frac1q$, $q^{-y} = \frac1r$, $r^{-z} = \frac1p$, what is the value of the product $xyz$?",
   ["−1", r"$\frac{1}{pqr}$", "1", "pqr"], "C",
   r"$q = p^x$, $r = q^y = p^{xy}$ and $p = r^z = p^{xyz}$, so $xyz = 1$.")
ga(8, "MCQ", 2, "In a party, 60% of the invited guests are male and 40% are female. If 80% of the invited guests attended the party and all the invited female guests attended, what is the ratio of males to females among the attendees?",
   ["2:3", "1:1", "3:2", "2:1"], "B", "Out of 100 guests, 80 attended. All 40 women came, so 40 were men: 1:1.")
ga(10, "MCQ", 2, "A six sided unbiased die with four green faces and two red faces is rolled seven times. Which of the following combinations is the most likely outcome?",
   ["Three green faces and four red faces.", "Four green faces and three red faces.", "Five green faces and two red faces.", "Six green faces and one red face."], "C",
   r"$P(k \text{ green}) = \binom7k\left(\frac23\right)^k\left(\frac13\right)^{7-k}$ peaks at $k = \lfloor 8 \cdot \frac23 \rfloor = 5$.")

q(1, "dm", "MCQ", 1, r"Which one of the following is a closed form expression for the generating function of the sequence $\{a_n\}$, where $a_n = 2n + 3$ for all $n = 0, 1, 2, \dots$?",
  [r"$\frac{3}{(1-x)^2}$", r"$\frac{3x}{(1-x)^2}$", r"$\frac{2-x}{(1-x)^2}$", r"$\frac{3-x}{(1-x)^2}$"], "D",
  r"$\sum 2n x^n = \frac{2x}{(1-x)^2}$ and $\sum 3x^n = \frac{3}{1-x}$. Adding them: $\frac{2x + 3(1-x)}{(1-x)^2} = \frac{3-x}{(1-x)^2}$.")
q(2, "pds", "MCQ", 1, """Consider the following C program.
```c
#include<stdio.h>
struct Ournode{
    char x,y,z;
};
int main(){
    struct Ournode p = {'1', '0', 'a'+2};
    struct Ournode *q = &p;
    printf("%c, %c", *((char*)q+1), *((char*)q+2));
    return 0;
}
```
The output of this program is:""", ["0, c", "0, a+2", "'0', 'a+2'", "'0', 'c'"], "A",
  "The struct's chars sit one after another, so byte 1 is y = '0' and byte 2 is z = 'a' + 2 = 'c'. `%c` prints the characters without quotes: 0, c.")
q(3, "pds", "MCQ", 1, "A queue is implemented using a non-circular singly linked list with a head pointer and a tail pointer (links run from head towards tail). Enqueue inserts a new node at the head, and dequeue deletes a node from the tail. What is the time complexity of the most time-efficient implementation of enqueue and dequeue, respectively?",
  [r"$\theta(1), \theta(1)$", r"$\theta(1), \theta(n)$", r"$\theta(n), \theta(1)$", r"$\theta(n), \theta(n)$"], "B",
  "Inserting at the head is O(1). Deleting the tail needs the node before it, and in a singly linked list that means walking from the head: θ(n).")
q(4, "dl", "MCQ", 1, r"Let $\oplus$ and $\odot$ denote XOR and XNOR. Which one of the following is NOT CORRECT?",
  [r"$\overline{P \oplus Q} = P \odot Q$", r"$\overline{P} \oplus Q = P \odot Q$", r"$\overline{P} \oplus \overline{Q} = P \oplus Q$", r"$(P \oplus \overline{P}) \oplus Q = (P \odot \overline{P}) \odot \overline{Q}$"], "D",
  r"Left side: $1 \oplus Q = \overline Q$. Right side: $0 \odot \overline Q = Q$ (XNOR with 0 inverts). They differ, so D is wrong. A, B and C are standard identities.")
q(5, "coa", "MCQ", 1, "Consider the processor design characteristics: I. Register-to-register arithmetic operations only; II. Fixed-length instruction format; III. Hardwired control unit. Which of these are used in the design of a RISC processor?",
  ["I and II only", "II and III only", "I and III only", "I, II and III"], "D",
  "RISC designs use load/store with register-only ALU operations, fixed-length instructions, and fast hardwired control. All three apply.")
q(6, "toc", "MCQ", 1, "Let N be an NFA with n states, and let k be the number of states of a minimal DFA equivalent to N. Which one of the following is necessarily true?",
  [r"$k \ge 2^n$", r"$k \ge n$", r"$k \le n^2$", r"$k \le 2^n$"], "D",
  r"The subset construction gives a DFA with at most $2^n$ states, so the minimal one has $k \le 2^n$. k can also be much smaller than n.")
q(7, "toc", "MCQ", 1, "The set of all recursively enumerable languages is",
  ["closed under complementation.", "closed under intersection.", "a subset of the set of all recursive languages.", "an uncountable set."], "B",
  "Run both TMs in parallel and accept if both accept. RE languages are not closed under complement, include non-recursive languages, and are countable.")
q(8, "cd", "MCQ", 1, "Which one of the following statements is FALSE?",
  ["Context-free grammar can be used to specify both lexical and syntax rules.", "Type checking is done before parsing.",
   "High-level language programs can be translated to different Intermediate Representations.", "Arguments to a function can be passed using the program stack."], "B",
  "Type checking is part of semantic analysis, which runs after parsing (it needs the syntax tree).")
q(9, "coa", "MCQ", 1, """These events occur after a device controller issues an interrupt while process L is running:
(P) The processor pushes the process status of L onto the control stack.
(Q) The processor finishes the execution of the current instruction.
(R) The processor executes the interrupt service routine.
(S) The processor pops the process status of L from the control stack.
(T) The processor loads the new PC value based on the interrupt.
Which is the correct order?""", ["QPTRS", "PTRSQ", "TRPQS", "QTPRS"], "A",
  "The CPU finishes the current instruction (Q), saves L's state (P), jumps to the handler (T), runs it (R), then restores L (S).")
q(10, "os", "MCQ", 1, "In a demand-paging system, a memory access takes M units if the page is in memory and D units if it causes a page fault. The measured average memory access time is X units. What is the page fault rate?",
  ["(D – M) / (X – M)", "(X – M) / (D – M)", "(D – X) / (D – M)", "(X – M) / (D – X)"], "B",
  r"$X = (1-p)M + pD$, so $p = \frac{X - M}{D - M}$.")
q(11, "db", "MCQ", 1, "In an ER model, R is a many-to-one relationship from entity set E1 to E2. E1 and E2 participate totally in R, and the cardinality of E1 is greater than that of E2. Which one of the following is true about R?",
  ["Every entity in E1 is associated with exactly one entity in E2.", "Some entity in E1 is associated with more than one entity in E2.",
   "Every entity in E2 is associated with exactly one entity in E1.", "Every entity in E2 is associated with at most one entity in E1."], "A",
  "Many-to-one means each E1 entity links to at most one E2 entity, and total participation makes it at least one. So it is exactly one.")
q(12, "db", "MCQ", 1, """Consider tables Book(isbn, bname) and Stock(isbn, copies) and four queries:
Query 1: `SELECT B.isbn, S.copies FROM Book B INNER JOIN Stock S ON B.isbn = S.isbn;`
Query 2: same with LEFT OUTER JOIN
Query 3: same with RIGHT OUTER JOIN
Query 4: same with FULL OUTER JOIN
Which one is certain to have an output that is a superset of the outputs of the other three?""",
  ["Query 1", "Query 2", "Query 3", "Query 4"], "D",
  "A full outer join contains the inner join rows plus the unmatched rows from both sides, so it contains the left and right join results too.")
q(13, "cn", "MCQ", 1, """Match the fields with their length in bits:
P. UDP Header's Port Number; Q. Ethernet MAC Address; R. IPv6 Next Header; S. TCP Header's Sequence Number
I. 48; II. 8; III. 32; IV. 16""",
  ["P-III, Q-IV, R-II, S-I", "P-II, Q-I, R-IV, S-III", "P-IV, Q-I, R-II, S-III", "P-IV, Q-I, R-III, S-II"], "C",
  "A port is 16 bits, a MAC address 48, IPv6 Next Header 8, and a TCP sequence number 32.")
q(14, "cn", "MCQ", 1, """Consider these statements about TCP slow start (cwnd = congestion window, MSS = maximum segment size):
(i) cwnd increases by 2 MSS on every successful acknowledgment.
(ii) cwnd approximately doubles on every successful acknowledgement.
(iii) cwnd increases by 1 MSS every round trip time.
(iv) cwnd approximately doubles every round trip time.
Which one is correct?""", ["Only (ii) and (iii) are true", "Only (i) and (iii) are true", "Only (iv) is true", "Only (i) and (iv) are true"], "C",
  "In slow start, each ACK adds 1 MSS. Over one RTT the whole window is acknowledged, so cwnd roughly doubles every RTT.")
q(15, "em", "NAT", 1, "Two people P and Q each roll a fair 6-faced die. The lower number wins; on a tie they roll again until there is no tie. A trial is one throw by both. The probability (rounded to 3 decimal places) that one of them wins on the third trial is _____.",
  ans=[0.021, 0.024], exp=r"$P(\text{tie}) = \frac16$. Winning on trial 3 means two ties, then no tie: $\left(\frac16\right)^2 \cdot \frac56 = \frac{5}{216} \approx 0.023$.")
q(16, "em", "NAT", 1, r"The value of $\int_0^{\pi/4} x\cos(x^2)\,dx$, correct to three decimal places (assuming $\pi = 3.14$), is _____.",
  ans=[0.27, 0.30], exp=r"Substitute $u = x^2$: the integral is $\frac12\sin(x^2)\Big|_0^{\pi/4} = \frac12\sin(0.616) \approx 0.289$.")
q(17, "em", "NAT", 1, r"Consider the matrix $A = uv^T$ where $u = \begin{pmatrix}1\\2\end{pmatrix}$ and $v = \begin{pmatrix}1\\1\end{pmatrix}$. The largest eigenvalue of A is _____.",
  ans=[3, 3], exp=r"$A$ has rank 1, so its only non-zero eigenvalue is $v^Tu = 1 + 2 = 3$ (eigenvector $u$).")
q(19, "dm", "NAT", 1, "Let G be a finite group on 84 elements. The size of a largest possible proper subgroup of G is ________.",
  ans=[42, 42], exp="A subgroup's order divides 84. The largest proper divisor is 42, and for example the cyclic group of order 84 has a subgroup of order 42.")
q(20, "pds", "NAT", 1, "The postorder traversal of a binary tree is 8,9,6,7,4,5,2,3,1, and its inorder traversal is 8,6,9,4,7,2,5,1,3. The height of a tree is the length of the longest path from the root to any leaf. The height of this binary tree is ______.",
  ans=[4, 4], exp="""Rebuild the tree:
- The root is 1, with left part 8,6,9,4,7,2,5 and right child 3.
- The left root is 2: its left part 8,6,9,4,7 has root 4, and its right child is 5.
- 4 has left child 6 (with children 8 and 9) and right child 7.

The longest path is 1→2→4→6→8, which has 4 edges.""")
q(21, "pds", "NAT", 1, """Consider the following C program:
```c
#include <stdio.h>
int counter = 0;
int calc (int a, int b) {
    int c;
    counter++;
    if (b==3) return (a*a*a);
    else {
        c = calc(a, b/3);
        return (c*c*c);
    }
}
int main (){
    calc(4, 81);
    printf ("%d", counter);
}
```
The output of this program is _____.""", ans=[4, 4], exp="b goes 81 → 27 → 9 → 3, so `calc` is called 4 times.")
q(22, "dl", "NAT", 1, "A sequential circuit has two positive edge-triggered D flip-flops in series: input `in` drives the first flip-flop's D, its Q drives the second flip-flop's D, and the second Q is `out`. Both share the clock. The number of states in the state transition diagram of this circuit that have a transition back to the same state on some value of \"in\" is _____.",
  ans=[2, 2], exp="The next state of (Q1, Q2) is (in, Q1). It equals the current state only if Q2 = Q1 = in, which happens for 00 (with in = 0) and 11 (with in = 1). So 2 states.")
q(23, "coa", "NAT", 1, r"A 32-bit wide main memory unit with a capacity of 1 GB is built using 256M × 4-bit DRAM chips. The number of rows of memory cells in each DRAM chip is $2^{14}$. One refresh operation takes 50 ns, and the refresh period is 2 ms. The percentage (rounded to the closest integer) of time available for memory read/write operations is ______.",
  ans=[59, 60], exp=r"All chips refresh in parallel, so each period refreshes $2^{14}$ rows: $16384 \times 50\text{ ns} = 0.819$ ms out of 2 ms, i.e. 41%. That leaves about **59%**.")
q(24, "os", "NAT", 1, "A system has 3 processes that share 4 instances of the same resource type. Each process can request a maximum of K instances, one at a time. The largest value of K that will always avoid deadlock is ____.",
  ans=[2, 2], exp=r"Deadlock is impossible if $3(K - 1) + 1 \le 4$, i.e. even when everyone holds $K - 1$, one instance is left to let someone finish. So $K \le 2$.")
q(25, "cn", "NAT", 1, r"A long-lived TCP session has an end-to-end bandwidth of 1 Gbps ($10^9$ bits/s) and starts with sequence number 1234. The minimum time (in seconds, rounded to the closest integer) before this sequence number can be used again is _______.",
  ans=[34, 34], exp=r"The sequence space is $2^{32}$ bytes, and the link sends $1.25 \times 10^8$ bytes/s. Wrap time $= \frac{4.29 \times 10^9}{1.25 \times 10^8} \approx 34$ s.")
q(26, "em", "MCQ", 2, r"""Consider a matrix P whose only eigenvectors are the multiples of $\begin{pmatrix}1\\4\end{pmatrix}$.
(I) P does not have an inverse
(II) P has a repeated eigenvalue
(III) P cannot be diagonalized
Which option is correct?""",
  ["Only I and III are necessarily true", "Only II is necessarily true", "Only I and II are necessarily true", "Only II and III are necessarily true"], "D",
  r"A 2×2 matrix with only one independent eigenvector must have a repeated eigenvalue and cannot be diagonalised. That eigenvalue needn't be 0: e.g. $\begin{pmatrix}1&*\\0&1\end{pmatrix}$-type matrices are invertible.")
q(27, "dm", "MCQ", 2, "Let N be the natural numbers. P: set of rational numbers; Q: set of functions from {0, 1} to N; R: set of functions from N to {0, 1}; S: set of finite subsets of N. Which of these sets are countable?",
  ["Q and S only", "P and S only", "P and R only", "P, Q and S only"], "D",
  "The rationals, pairs of naturals (Q) and finite subsets are all countable. Functions N → {0,1} correspond to all subsets of N, which is uncountable (Cantor).")
q(28, "dm", "MCQ", 2, r"Consider $\varphi \equiv \exists s\exists t\exists u\,\forall v\forall w\forall x\forall y\ \psi(s,t,u,v,w,x,y)$, where ψ is quantifier-free, uses only predicate symbols and possibly equality, and has no function symbols. Suppose φ has a model with a universe of 7 elements. Which one is necessarily true?",
  ["There exists at least one model of φ with universe of size less than or equal to 3.", "There exists no model of φ with universe of size less than or equal to 3.",
   "There exists no model of φ with universe of size greater than 7.", "Every model of φ has a universe of size equal to 7."], "A",
  "Take the 7-element model and keep only the witnesses for s, t and u. Universal statements stay true in a sub-structure (there are no functions to break closure), so φ has a model with at most 3 elements.")
q(29, "pds", "MCQ", 2, """Consider the following C program:
```c
#include<stdio.h>
void fun1(char *s1, char *s2){
    char *tmp;
    tmp = s1; s1 = s2; s2 = tmp;
}
void fun2(char **s1, char **s2){
    char *tmp;
    tmp = *s1; *s1 = *s2; *s2 = tmp;
}
int main(){
    char *str1 = "Hi", *str2 = "Bye";
    fun1(str1, str2); printf("%s %s ", str1, str2);
    fun2(&str1, &str2); printf("%s %s", str1, str2);
    return 0;
}
```
The output of the program is""", ["Hi Bye Bye Hi", "Hi Bye Hi Bye", "Bye Hi Hi Bye", "Bye Hi Bye Hi"], "A",
  "`fun1` swaps local copies of the pointers, so main sees no change: Hi Bye. `fun2` gets the addresses of the pointers and really swaps them: Bye Hi.")
q(30, "algo", "MCQ", 2, """Let G be a simple undirected graph, TD a depth first search tree of G, and TB a breadth first search tree of G.
(I) No edge of G is a cross edge with respect to TD.
(II) For every edge (u, v) of G, if u is at depth i and v at depth j in TB, then |i − j| = 1.
Which must necessarily be true?""", ["I only", "II only", "Both I and II", "Neither I nor II"], "A",
  "In an undirected DFS every non-tree edge goes to an ancestor, so there are no cross edges. In BFS, edges can join two vertices at the same depth (e.g. in a triangle), so |i − j| can be 0.")
q(31, "algo", "MCQ", 2, "Multiplying a p×q matrix by a q×r matrix takes pqr scalar multiplications. In a parenthesization, GiGi+1 is an *explicitly computed pair* if they are multiplied directly. For the chain F1F2F3F4F5 with dimensions 2×25, 25×3, 3×16, 16×1 and 1×1000, in the parenthesization that minimizes total scalar multiplications, the explicitly computed pairs is/are",
  ["F1F2 and F3F4 only", "F2F3 only", "F3F4 only", "F1F2 and F4F5 only"], "C",
  r"The best order is $(F_1(F_2(F_3F_4)))F_5$: $48 + 75 + 50 + 2000 = 2173$ multiplications. Shrinking to the width-1 dimension early keeps every product cheap. Only $F_3F_4$ are multiplied directly as a pair.")
q(32, "pds", "MCQ", 2, r"""Consider the following C code, where `unsigned long int` is 64 bits.
```c
unsigned long int fun(unsigned long int n){
    unsigned long int i, j = 0, sum = 0;
    for (i = n; i > 1; i = i/2) j++;
    for ( ; j > 1; j = j/2) sum++;
    return(sum);
}
```
The value returned when we call fun with the input $2^{40}$ is""", ["4", "5", "6", "40"], "B",
  "The first loop counts halvings: j = 40. The second loop runs while j > 1: 40, 20, 10, 5, 2. That is 5 times.")
q(33, "dl", "MCQ", 2, """Consider the unsigned 8-bit fixed point representation b7 b6 b5 b4 b3 . b2 b1 b0, with the binary point between b3 and b2. Which of these decimal numbers cannot be represented exactly?
(i) 31.500 (ii) 0.875 (iii) 12.100 (iv) 3.001""",
  ["None of (i), (ii), (iii), (iv) can be exactly represented", "Only (ii) cannot be exactly represented",
   "Only (iii) and (iv) cannot be exactly represented", "Only (i) and (ii) cannot be exactly represented"], "C",
  "There are 3 fractional bits, so only multiples of 1/8 (up to 31.875) are representable. 31.5 and 0.875 = 7/8 are fine. 12.1 and 3.001 are not multiples of 1/8.")
q(34, "coa", "MCQ", 2, r"The physical address space is $2^P$ bytes, the word length is $2^W$ bytes, the cache capacity is $2^N$ bytes, and each cache block is $2^M$ words. For a K-way set-associative cache, the length (in bits) of the tag field is",
  [r"$P - N - \log_2 K$", r"$P - N + \log_2 K$", r"$P - N - M - W - \log_2 K$", r"$P - N - M - W + \log_2 K$"], "B",
  r"Index + offset address one way of the cache: $2^N / K$ bytes, i.e. $N - \log_2 K$ bits. So tag $= P - N + \log_2 K$.")
q(35, "toc", "MCQ", 2, r"""Which of the following languages are context-free?
I. $\{a^mb^nc^pd^q \mid m + p = n + q\}$
II. $\{a^mb^nc^pd^q \mid m = n \text{ and } p = q\}$
III. $\{a^mb^nc^pd^q \mid m = n = p \text{ and } p \ne q\}$
IV. $\{a^mb^nc^pd^q \mid mn = p + q\}$
(all exponents ≥ 0)""", ["I and IV only", "I and II only", "II and III only", "II and IV only"], "B",
  r"I: a single counter goes up on a, down on b, up on c and down on d, and must end at 0, so it is CF. II: two separate matched pairs, so CF. III needs $a^nb^nc^n$, which is not CF. IV needs multiplication, which is not CF.")
q(36, "toc", "MCQ", 2, """Consider these problems:
(I) For an unrestricted grammar G and a string w, whether w ∈ L(G)
(II) Given a Turing machine M, whether L(M) is regular
(III) Given two grammars G1 and G2, whether L(G1) = L(G2)
(IV) Given an NFA N, whether there is a deterministic PDA P such that N and P accept the same language.
Which statement is correct?""", ["Only I and II are undecidable", "Only III is undecidable", "Only II and IV are undecidable", "Only I, II and III are undecidable"], "D",
  "I is TM membership, II follows from Rice's theorem, and III includes CFG equivalence. All three are undecidable. IV is always yes: every regular language is a DCFL.")
q(37, "cd", "MCQ", 2, """A lexical analyzer recognises three tokens over {a, b, c}:
T1: a?(b|c)*a
T2: b?(a|c)*b
T3: c?(b|a)*c
Here x? means 0 or 1 occurrence of x, and the analyzer outputs the token that matches the longest possible prefix. For the string `bbaacabc`, which sequence of tokens does it output?""",
  ["T1 T2 T3", "T1 T1 T3", "T2 T1 T3", "T3 T3"], "D",
  "T3 matches `bbaac` (no leading c, then (b|a)* = bbaa, then c), which is longer than any T1 or T2 match. The rest, `abc`, is again T3: ab, then c.")
q(39, "os", "MCQ", 2, """A system has resources E, F and G and processes P0–P3. Only 3 instances of E and 3 of F are available.

| | Alloc E | Alloc F | Alloc G | Max E | Max F | Max G |
|---|---|---|---|---|---|---|
| P0 | 1 | 0 | 1 | 4 | 3 | 1 |
| P1 | 1 | 1 | 2 | 2 | 1 | 4 |
| P2 | 1 | 0 | 3 | 1 | 3 | 3 |
| P3 | 2 | 0 | 0 | 5 | 4 | 1 |

From the perspective of deadlock avoidance, which one is true?""",
  ["The system is in safe state.", "The system is not in safe state, but would be safe if one more instance of E were available",
   "The system is not in safe state, but would be safe if one more instance of F were available", "The system is not in safe state, but would be safe if one more instance of G were available"], "A",
  """Need = Max − Alloc: P0 (3,3,0), P1 (1,0,2), P2 (0,3,0), P3 (3,4,1). Available is (3,3,0).
- P0 can run, giving (4,3,1). Then P2 runs, giving (5,3,4).
- Then P1 runs, giving (6,4,6), and finally P3.

A safe sequence exists.""")
q(40, "os", "MCQ", 2, """In a producer-consumer solution with buffer size N, semaphores empty, full and mutex start at 0, N and 1. *empty* counts filled slots the consumer can read, and *full* counts free slots the producer can write.
```
Producer:              Consumer:
do{                    do{
  wait(P);               wait(R);
  wait(mutex);           wait(mutex);
  //Add item             //Consume item
  signal(mutex);         signal(mutex);
  signal(Q);             signal(S);
}while(1);             }while(1);
```
Which assignment to P, Q, R and S is correct?""",
  ["P: full, Q: full, R: empty, S: empty", "P: empty, Q: empty, R: full, S: full", "P: full, Q: empty, R: empty, S: full", "P: empty, Q: full, R: full, S: empty"], "C",
  "With these (unusual) names, the producer waits for a free slot (full) and then signals an item (empty). The consumer waits for an item (empty) and signals a free slot (full).")
q(41, "db", "MCQ", 2, r"Consider relations r(A, B) and s(B, C), where s.B is a primary key and r.B is a foreign key referencing s.B. Neither has null values. Let LOJ be natural left outer join. Which query is NOT equivalent to $Q: r \bowtie (\sigma_{B<5}(s))$?",
  [r"$\sigma_{B<5}(r \bowtie s)$", r"$\sigma_{B<5}(r \text{ LOJ } s)$", r"$r \text{ LOJ } (\sigma_{B<5}(s))$", r"$\sigma_{B<5}(r) \text{ LOJ } s$"], "C",
  "In (C), r tuples with B ≥ 5 have no partner but are still kept, padded with NULLs. Q drops them. In the other options the foreign key guarantees a match, so they equal Q.")
q(42, "db", "MCQ", 2, """Which of these schemas is in 3NF but not in BCNF?
Schema I: Registration(rollno, courses), where courses is set-valued; rollno → courses
Schema II: Registration(rollno, courseid, email); rollno, courseid → email; email → rollno
Schema III: Registration(rollno, courseid, marks, grade); rollno, courseid → marks, grade; marks → grade
Schema IV: Registration(rollno, courseid, credit); rollno, courseid → credit; courseid → credit""",
  ["Schema I", "Schema II", "Schema III", "Schema IV"], "B",
  "In II, email → rollno has a non-superkey on the left, so it is not BCNF. rollno is prime (part of key {email, courseid}), so 3NF holds. I isn't even 1NF, III has a transitive dependency, and IV has a partial dependency.")
q(43, "dm", "NAT", 2, "Let G be a graph with 100! vertices, each labelled by a distinct permutation of 1, 2, …, 100. There is an edge between u and v iff u's label can be obtained by swapping two adjacent numbers in v's label. Let y be the degree of a vertex and z the number of connected components. Then y + 10z = _____.",
  ans=[109, 109], exp="Each permutation has 99 adjacent swaps, so y = 99. Adjacent swaps generate every permutation (bubble sort), so the graph is connected: z = 1. 99 + 10 = **109**.")
q(44, "em", "NAT", 2, """The temperature of Guwahati (G) and Delhi (D) is high (H), medium (M) or low (L). The table gives P(Delhi | Guwahati):

| | H_D | M_D | L_D |
|---|---|---|---|
| H_G | 0.40 | 0.48 | 0.12 |
| M_G | 0.10 | 0.65 | 0.25 |
| L_G | 0.01 | 0.50 | 0.49 |

If P(H_G) = 0.2, P(M_G) = 0.5 and P(L_G) = 0.3, the probability (to two decimal places) that Guwahati has high temperature given that Delhi has high temperature is _______.""",
  ans=[0.60, 0.62], exp=r"$P(H_D) = 0.2(0.4) + 0.5(0.1) + 0.3(0.01) = 0.133$. By Bayes, $P(H_G \mid H_D) = \frac{0.08}{0.133} \approx 0.60$.")
q(45, "pds", "NAT", 2, """Consider the following pseudo-code (x and y are integers).
```
Count(x,y) {
    if (y != 1){
        if (x != 1) {
            print("*");
            Count(x/2, y);
        }
        else {
            y = y-1;
            Count(1024, y);
        }
    }
}
```
The number of times the print statement runs for Count(1024, 1024) is _____.""", ans=[10230, 10230],
  exp="For each y from 1024 down to 2 (1023 values), x halves from 1024 to 1, printing 10 times. 1023 × 10 = **10230**.")
q(46, "pds", "NAT", 2, "The number of possible min-heaps containing each value from {1, 2, 3, 4, 5, 6, 7} exactly once is _____.",
  ans=[80, 80], exp=r"1 is the root. Choose which 3 of the remaining 6 go to the left subtree: $\binom63 = 20$. Each 3-node subtree can be a heap in 2 ways: $20 \times 2 \times 2 = 80$.")
q(48, "algo", "NAT", 2, """Items (one unit each), with a knapsack limit of 11 kg:

| Item | Weight (kg) | Value (Rs) |
|---|---|---|
| 1 | 10 | 60 |
| 2 | 7 | 28 |
| 3 | 4 | 20 |
| 4 | 2 | 24 |

V_opt is the best total value (no splitting). A greedy algorithm sorts items by value/weight in descending order and packs them in that order; its total value is V_greedy. The value of V_opt − V_greedy is ______.""",
  ans=[16, 16], exp="The optimum takes item 1 alone (60). Greedy order by ratio is 4 (12), 1 (6), 3 (5), 2 (4): it takes 4, skips 1 (12 kg > 11), takes 3, skips 2, for 24 + 20 = 44. 60 − 44 = **16**.")
q(49, "dl", "NAT", 2, r"For $F(P, Q, R, S) = \sum m(0, 2, 5, 7, 9, 11) + d(3, 8, 10, 12, 14)$, the number of essential prime implicants is ______.",
  ans=[3, 3], exp=r"""The prime implicants are $\overline{Q}\,\overline{S}$, $\overline{P}QS$, $P\overline{Q}$, $\overline{P}RS$, $\overline{Q}R$ and $P\overline{S}$. The essential ones are:
- $\overline{Q}\,\overline{S}$, the only cover for 0
- $\overline{P}QS$, the only cover for 5
- $P\overline{Q}$, the only cover for 9

That is **3**.""")
q(50, "coa", "NAT", 2, "A RISC pipeline has stages IF, ID, OF, PO and WB. IF, ID, OF and WB take 1 cycle each. For 100 instructions, in PO 40 instructions take 3 cycles, 35 take 2 cycles and 25 take 1 cycle. There are no data or control hazards. The number of clock cycles required to complete all 100 instructions is ______.",
  ans=[219, 219], exp="An ideal 5-stage pipeline needs 5 + 99 = 104 cycles. Every extra PO cycle stalls the pipeline: 40 × 2 + 35 × 1 = 115 extra. Total **219**.")
q(51, "coa", "NAT", 2, "A processor has 16 integer registers and 64 floating point registers and a 2-byte instruction format. Type-1: 4 instructions with 3 integer register operands. Type-2: 8 instructions with 2 FP register operands. Type-3: 14 instructions with one integer and one FP register operand. Type-4: N instructions with one FP register operand. The maximum value of N is ______.",
  ans=[32, 32], exp=r"""Integer registers need 4 bits and FP registers 6 bits. Out of $2^{16}$ encodings:
- Type-1 uses $4 \times 2^{12}$
- Type-2 uses $8 \times 2^{12}$
- Type-3 uses $14 \times 2^{10}$

The rest is $65536 - 63488 = 2048$. Each Type-4 instruction needs $2^6$ encodings, so $N = 32$.""")
q(53, "os", "NAT", 2, "A disk has 4 platters, 200 cylinders (0–199) and 256 sectors per track. Six requests [sector, cylinder, platter] arrive together: [120, 72, 2], [180, 134, 1], [60, 20, 0], [212, 86, 3], [56, 116, 2], [118, 16, 1]. The head is at cylinder 80 (sector 100), moving towards higher cylinders. Moving the head over 100 cylinders costs 20 mW, and each reversal of direction costs 15 mW; other costs are negligible. The total power consumption (mW) to serve all requests with SSTF is _______.",
  ans=[85, 85], exp="""SSTF order: 80 → 86 → 72 → 116 → 134 → 20 → 16.
- Movement: 6 + 14 + 44 + 18 + 114 + 4 = 200 cylinders, which costs 40 mW.
- Reversals: at 86, at 72 and at 134, which costs 3 × 15 = 45 mW.

Total **85 mW**.""")
q(54, "cn", "NAT", 2, "An IP packet of 4,500 bytes (including a 20-byte IPv4 header and a 40-byte TCP header) is forwarded to a router with MTU 600 bytes. Every fragment has a 20-byte IP header, and the first fragment's offset is 0. The fragmentation offset value stored in the third fragment is _______.",
  ans=[144, 144], exp="Each fragment can carry 580 bytes, rounded down to a multiple of 8: 576. The third fragment starts at byte 1152, and the offset is stored in 8-byte units: 1152 / 8 = **144**.")
q(55, "cn", "NAT", 2, "Nodes share a broadcast medium. A node with a packet carrier-senses for 5 time units; if idle, it transmits in the next unit; if busy, it waits until the medium is free and senses for 5 units again. Transmissions last 20 units, with no collision detection. The signal travels 10 meters per unit time. Nodes P and Q are d meters apart. P starts transmitting at t = 0; Q gets a packet at t = 0 and begins carrier-sensing. The maximum d (meters, rounded) that lets Q avoid colliding with P's transmission is _____.",
  ans=[50, 50], exp="Q senses during t = 0 to 5. To notice P, P's signal must reach Q within those 5 units: d / 10 ≤ 5, so d ≤ **50** m.")
