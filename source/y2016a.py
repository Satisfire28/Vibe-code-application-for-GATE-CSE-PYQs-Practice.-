from common import make
Q, _q = make(2016, "2016 Set 1")
# Skipped (need figures): CS Q11, Q30, Q43


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


q = _q

ga(1, "MCQ", 1, "Out of the following four sentences, select the most suitable sentence with respect to grammar and usage.",
   ["I will not leave the place until the minister does not meet me.", "I will not leave the place until the minister doesn't meet me.",
    "I will not leave the place until the minister meet me.", "I will not leave the place until the minister meets me."], "D",
   "*Until* already carries the negative sense, so no extra *not*. The singular subject *minister* takes *meets*.")
ga(2, "MCQ", 1, "A rewording of something written or spoken is a ______________.", ["paraphrase", "paradox", "paradigm", "paraffin"], "A",
   "A paraphrase restates something in other words.")
ga(3, "MCQ", 1, "Archimedes said, \"Give me a lever long enough and a fulcrum on which to place it, and I will move the world.\" The sentence above is an example of a ___________ statement.",
   ["figurative", "collateral", "literal", "figurine"], "A", "He isn't literally offering to move the earth; it is a way of describing the power of a lever. That makes it figurative.")
ga(4, "MCQ", 1, "If 'relftaga' means carefree, 'otaga' means careful and 'fertaga' means careless, which of the following could mean 'aftercare'?",
   ["zentaga", "tagafer", "tagazen", "relffer"], "C",
   "'taga' means *care*, and the code puts the suffix's word first (relf = free, o = ful, fer = less). In *aftercare*, care comes second, so the code is taga followed by a new word for *after*: **tagazen**.")
ga(5, "MCQ", 1, "A cube is built using 64 cubic blocks of side one unit. After it is built, one cubic block is removed from every corner of the cube. The resulting surface area of the body (in square units) after the removal is __________.",
   ["56", "64", "72", "96"], "D", "The original cube has surface area 6 × 16 = 96. Removing a corner block takes away 3 unit faces but exposes 3 new ones, so the area stays **96**.")
ga(6, "MCQ", 2, """A shaving set company sells 4 types of razors: Elegance at Rs. 48, Smooth at Rs. 63, Soft at Rs. 78 and Executive at Rs. 173 per piece. Units sold per quarter:

| Quarter | Elegance | Smooth | Soft | Executive |
|---|---|---|---|---|
| Q1 | 27300 | 20009 | 17602 | 9999 |
| Q2 | 25222 | 19392 | 18445 | 8942 |
| Q3 | 28976 | 22429 | 19544 | 10234 |
| Q4 | 21012 | 18229 | 16595 | 10109 |

Which product contributes the greatest fraction to the revenue of the company in that year?""",
   ["Elegance", "Executive", "Smooth", "Soft"], "B",
   "Yearly revenue (approx.): Elegance 48 × 102510 ≈ 49.2 lakh, Smooth 63 × 80059 ≈ 50.4 lakh, Soft 78 × 72186 ≈ 56.3 lakh, Executive 173 × 39284 ≈ **68.0 lakh**.")
ga(7, "MCQ", 2, "Indian currency notes show the denomination indicated in at least seventeen languages. If this is not an indication of the nation's diversity, nothing else is. Which of the following can be logically inferred from the above sentences?",
   ["India is a country of exactly seventeen languages.", "Linguistic pluralism is the only indicator of a nation's diversity.",
    "Indian currency notes have sufficient space for all the Indian languages.", "Linguistic pluralism is strong evidence of India's diversity."], "D",
   "The passage treats the many languages on the notes as very strong evidence of diversity. It says nothing about *exactly* 17 languages or *only* indicators.")
ga(8, "MCQ", 2, """Consider these statements about four poker players P, Q, R and S.
I. P always beats Q
II. R always beats S
III. S loses to P only sometimes
IV. R always loses to Q
Which can be logically inferred?
(i) P is likely to beat all the three other players
(ii) S is the absolute worst player in the set""",
   ["(i) only", "(ii) only", "(i) and (ii)", "neither (i) nor (ii)"], "D",
   "S sometimes beats P (who beats everyone else), so S isn't clearly the worst, and P isn't clearly likely to beat S. Neither inference follows.")
ga(9, "MCQ", 2, r"If $f(x) = 2x^7 + 3x - 5$, which of the following is a factor of f(x)?",
   [r"$(x^3 + 8)$", r"$(x - 1)$", r"$(2x - 5)$", r"$(x + 1)$"], "B", r"$f(1) = 2 + 3 - 5 = 0$, so $(x - 1)$ is a factor.")
ga(10, "MCQ", 2, "In a process, the number of cycles to failure decreases exponentially with an increase in load. At a load of 80 units, it takes 100 cycles for failure. When the load is halved, it takes 10000 cycles for failure. The load for which the failure will happen in 5000 cycles is ________.",
   ["40.00", "46.02", "60.01", "92.02"], "B",
   r"""Cycles $= C e^{-kL}$. From $L = 40 \to 80$ the cycles drop by 100×, so $e^{40k} = 100$.
For 5000 cycles (half of 10000), $e^{k(L - 40)} = 2$, so $L = 40 + 40\cdot\frac{\ln 2}{\ln 100} \approx 46.02$.""")

q(1, "dm", "NAT", 1, r"""Let p, q, r, s be the propositions:
p: $x \in \{8, 9, 10, 11, 12\}$; q: x is a composite number; r: x is a perfect square; s: x is a prime number.
The integer $x \ge 2$ which satisfies $\lnot((p \Rightarrow q) \wedge (\lnot r \vee \lnot s))$ is ______.""",
  ans=[11, 11], exp=r"The formula equals $(p \wedge \lnot q) \vee (r \wedge s)$. No number is both a perfect square and prime, so we need $x \in \{8..12\}$ that is not composite: **11**.")
q(2, "dm", "MCQ", 1, r"Let $a_n$ be the number of n-bit strings that do NOT contain two consecutive 1s. Which one of the following is the recurrence relation for $a_n$?",
  [r"$a_n = a_{n-1} + 2a_{n-2}$", r"$a_n = a_{n-1} + a_{n-2}$", r"$a_n = 2a_{n-1} + a_{n-2}$", r"$a_n = 2a_{n-1} + 2a_{n-2}$"], "B",
  r"A valid string ends in 0 (any valid string of length $n-1$, then 0) or in 01 (any valid string of length $n-2$, then 01).")
q(3, "em", "NAT", 1, r"$\displaystyle\lim_{x \to 4} \frac{\sin(x - 4)}{x - 4} = $ ______.", ans=[1, 1], exp=r"Let $t = x - 4 \to 0$. Then $\frac{\sin t}{t} \to 1$.")
q(4, "em", "NAT", 1, r"A probability density function on the interval $[a, 1]$ is given by $1/x^2$, and outside this interval the function is zero. The value of a is ______.",
  ans=[0.5, 0.5], exp=r"$\int_a^1 x^{-2}\,dx = \frac1a - 1$ must equal 1, so $a = 0.5$.")
q(5, "em", "NAT", 1, r"Two eigenvalues of a 3 × 3 real matrix P are $(2 + \sqrt{-1})$ and 3. The determinant of P is ______.",
  ans=[15, 15], exp=r"For a real matrix, complex eigenvalues come in conjugate pairs, so $2 - i$ is the third. $\det = (2+i)(2-i)(3) = 5 \times 3 = 15$.")
q(6, "dl", "MCQ", 1, r"Consider the Boolean operator # with the properties $x \# 0 = x$, $x \# 1 = \bar x$, $x \# x = 0$ and $x \# \bar x = 1$. Then $x \# y$ is equivalent to",
  [r"$x\bar y + \bar x y$", r"$x\bar y + \bar x\bar y$", r"$\bar x y + xy$", r"$xy + \bar x\bar y$"], "A", "Those four properties are exactly the XOR truth table, which is $x\\bar y + \\bar x y$.")
q(7, "dl", "NAT", 1, "The 16-bit 2's complement representation of an integer is 1111 1111 1111 0101; its decimal representation is ______.",
  ans=[-11, -11], exp="It is negative. Inverting gives 0000 0000 0000 1010, and adding 1 gives 1011 = 11. So the value is **−11**.")
q(8, "dl", "NAT", 1, "We want to design a synchronous counter that counts the sequence 0-1-0-2-0-3 and then repeats. The minimum number of J-K flip-flops required is ______.",
  ans=[3, 3], exp=r"The three 0's lead to different next values, so they must be different states. That makes 6 states in total, which need $\lceil \log_2 6 \rceil = 3$ flip-flops.")
q(9, "coa", "NAT", 1, "A processor can support a maximum memory of 4 GB, where the memory is word-addressable (a word is two bytes). The size of the address bus of the processor is at least ______ bits.",
  ans=[31, 31], exp=r"$4\text{ GB} / 2\text{ B} = 2^{31}$ words, so 31 address bits.")
q(10, "pds", "MCQ", 1, "A queue is implemented using an array such that ENQUEUE and DEQUEUE operations are performed efficiently. Which one of the following statements is CORRECT (n is the number of items in the queue)?",
  ["Both operations can be performed in O(1) time", "At most one operation can be performed in O(1) time but the worst case time for the other operation will be Ω(n)",
   "The worst case time complexity for both operations will be Ω(n)", "Worst case time complexity for both operations will be Ω(log n)"], "A",
  "With a circular array and front/rear indices, both operations just move an index: O(1).")
q(12, "pds", "MCQ", 1, """Consider the following C program.
```c
void f(int, short);
void main()
{
    int i = 100;
    short s = 12;
    short *p = &s;
    __________ ; // call to f()
}
```
Which expression, placed in the blank, will NOT result in a type checking error?""", ["f(s,*s)", "i = f(i,s)", "f(i,*s)", "f(i,*p)"], "D",
  "`*s` dereferences a non-pointer, which is an error. `f` returns void, so it can't be assigned. `f(i, *p)` passes an int and a short, as declared.")
q(13, "algo", "MCQ", 1, "The worst case running times of Insertion sort, Merge sort and Quick sort, respectively, are:",
  [r"$\Theta(n\log n), \Theta(n\log n), \Theta(n^2)$", r"$\Theta(n^2), \Theta(n^2), \Theta(n\log n)$", r"$\Theta(n^2), \Theta(n\log n), \Theta(n\log n)$", r"$\Theta(n^2), \Theta(n\log n), \Theta(n^2)$"], "D",
  "Insertion sort is quadratic on reversed input, merge sort is always n log n, and quicksort is quadratic with bad pivots.")
q(14, "algo", "MCQ", 1, """Let G be a weighted connected undirected graph with distinct positive edge weights. If every edge weight is increased by the same value, which statements are TRUE?
P: Minimum spanning tree of G does not change
Q: Shortest path between any pair of vertices does not change""", ["P only", "Q only", "Neither P nor Q", "Both P and Q"], "A",
  "Every spanning tree has n − 1 edges, so all trees grow by the same amount and the MST stays the same. Paths with more edges grow more, so shortest paths can change.")
q(15, "pds", "NAT", 1, """Consider the following C program.
```c
#include<stdio.h>
void mystery(int *ptra, int *ptrb) {
    int *temp;
    temp = ptrb;
    ptrb = ptra;
    ptra = temp;
}
int main() {
    int a=2016, b=0, c=4, d=42;
    mystery(&a, &b);
    if (a < c)
        mystery(&c, &a);
    mystery(&a, &d);
    printf("%d\\n", a);
}
```
The output of the program is ______.""", ans=[2016, 2016], exp="`mystery` only swaps its local pointer copies and never changes the integers they point to. So a stays **2016**.")
q(16, "toc", "MCQ", 1, r"Which language is generated by the grammar $S \to aS \mid bS \mid \varepsilon$?",
  [r"$\{a^nb^m \mid n, m \ge 0\}$", r"$\{w \in \{a,b\}^* \mid w$ has equal number of a's and b's$\}$", r"$\{a^n\} \cup \{b^n\} \cup \{a^nb^n\}$", r"$\{a, b\}^*$"], "D",
  "Each step appends a or b in any order until stopping, so it generates every string over {a, b}.")
q(17, "toc", "MCQ", 1, """Which of the following decision problems are undecidable?
I. Given NFAs N1 and N2, is L(N1) ∩ L(N2) = Φ?
II. Given a CFG G and a string x, does x ∈ L(G)?
III. Given CFGs G1 and G2, is L(G1) = L(G2)?
IV. Given a TM M, is L(M) = Φ?""", ["I and IV only", "II and III only", "III and IV only", "II and IV only"], "C",
  "Regular intersection emptiness (I) and CFG membership via CYK (II) are decidable. CFG equivalence (III) and TM emptiness (IV) are undecidable.")
q(18, "toc", "MCQ", 1, "Which regular expression represents the set of all binary strings having two consecutive 0s and two consecutive 1s?",
  [r"$(0+1)^*0011(0+1)^* + (0+1)^*1100(0+1)^*$", r"$(0+1)^*(00(0+1)^*11 + 11(0+1)^*00)(0+1)^*$", r"$(0+1)^*00(0+1)^* + (0+1)^*11(0+1)^*$", r"$00(0+1)^*11 + 11(0+1)^*00$"], "B",
  "We need an 00 and an 11 anywhere, in either order, with anything in between and around them. (A) forces them to be adjacent, (C) needs only one of them, and (D) forces them to the ends.")
q(19, "cd", "NAT", 1, """Consider the following code segment.
```
x = u - t;
y = x * v;
x = y + w;
y = t - z;
y = x * y;
```
The minimum number of total variables required to convert this code segment to static single assignment form is ______.""",
  ans=[10, 10], exp="In SSA every assignment gets a fresh name: x1, y1, x2, y2, y3. Together with the 5 inputs (u, t, v, w, z), that is **10**.")
q(20, "os", "MCQ", 1, "Consider CPU-bound processes with unequal CPU burst lengths submitted at the same time. Which scheduling algorithm minimizes the average waiting time in the ready queue?",
  ["Shortest remaining time first", "Round-robin with time quantum less than the shortest CPU burst", "Uniform random", "Highest priority first with priority proportional to CPU burst length"], "A",
  "Running the shortest jobs first is provably optimal for average waiting time. With equal arrival times, SRTF behaves exactly like SJF.")
q(21, "db", "MCQ", 1, "Which of the following is NOT a superkey in a relational schema with attributes V, W, X, Y, Z and primary key VY?",
  ["VXYZ", "VWXZ", "VWXY", "VWXYZ"], "B", "A superkey must contain the key VY. VWXZ is missing Y.")
q(22, "db", "MCQ", 1, "Which one of the following is NOT a part of the ACID properties of database transactions?",
  ["Atomicity", "Consistency", "Isolation", "Deadlock-freedom"], "D", "ACID stands for Atomicity, Consistency, Isolation and Durability.")
q(23, "db", "MCQ", 1, """A journal database uses the schema (VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, YEAR, PRICE), with primary key (VOLUME, NUMBER, STARTPAGE, ENDPAGE) and FDs:
(VOLUME, NUMBER, STARTPAGE, ENDPAGE) → TITLE
(VOLUME, NUMBER) → YEAR
(VOLUME, NUMBER, STARTPAGE, ENDPAGE) → PRICE
It is redesigned as (VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, PRICE) and (VOLUME, NUMBER, YEAR).
Which is the weakest normal form that the new database satisfies, but the old one does not?""",
  ["1NF", "2NF", "3NF", "BCNF"], "B",
  "The old schema has a partial dependency (part of the key → YEAR), so it is not in 2NF. The redesign removes it, so 2NF is the weakest form gained.")
q(24, "cn", "MCQ", 1, "Which one of the following protocols is NOT used to resolve one form of address to another one?",
  ["DNS", "ARP", "DHCP", "RARP"], "C", "DNS maps names to IPs, ARP maps IP to MAC, and RARP maps MAC to IP. DHCP assigns addresses and configuration rather than translating one to another.")
q(25, "cn", "MCQ", 1, "Which of the following is/are example(s) of stateful application layer protocols? (i) HTTP (ii) FTP (iii) TCP (iv) POP3",
  ["(i) and (ii) only", "(ii) and (iii) only", "(ii) and (iv) only", "(iv) only"], "C",
  "FTP keeps session state (current directory, login) and POP3 keeps a session (authorisation and mailbox state). HTTP is stateless, and TCP is not an application protocol.")
q(26, "dm", "NAT", 2, r"The coefficient of $x^{12}$ in $(x^3 + x^4 + x^5 + x^6 + \cdots)^3$ is ______.",
  ans=[10, 10], exp=r"The expression is $x^9(1-x)^{-3}$, so we need the coefficient of $x^3$ in $(1-x)^{-3}$: $\binom{3+2}{2} = 10$.")
q(27, "dm", "NAT", 2, r"Consider the recurrence $a_1 = 8$, $a_n = 6n^2 + 2n + a_{n-1}$. Let $a_{99} = K \times 10^4$. The value of K is ______.",
  ans=[197.9, 198.1], exp=r"""$a_1 = 8 = 6 + 2$ fits the same pattern, so $a_n = \sum_{k=1}^{n}(6k^2 + 2k) = n(n+1)(2n+1) + n(n+1) = 2n(n+1)^2$.
$a_{99} = 2 \cdot 99 \cdot 100^2 = 198 \times 10^4$, so $K = 198$.""")
q(28, "dm", "NAT", 2, r"A function $f: \mathbb{N}^+ \to \mathbb{N}^+$ satisfies $f(n) = f(n/2)$ if n is even and $f(n) = f(n + 5)$ if n is odd. Let $R = \{i \mid \exists j: f(j) = i\}$. The maximum possible size of R is ______.",
  ans=[2, 2], exp="Neither halving an even number nor adding 5 to an odd number changes whether 5 divides it, and every number is linked to all others in its group. So f can take at most 2 values: one for multiples of 5 and one for the rest.")
q(29, "em", "NAT", 2, """Consider the experiment:
Step 1. Flip a fair coin twice.
Step 2. If the outcomes are (TAILS, HEADS), output Y and stop.
Step 3. If the outcomes are (HEADS, HEADS) or (HEADS, TAILS), output N and stop.
Step 4. If the outcomes are (TAILS, TAILS), go to Step 1.
The probability that the output is Y (to two decimal places) is ______.""",
  ans=[0.33, 0.34], exp=r"Only stopping outcomes matter: TH (Y) out of {TH, HH, HT}, all equally likely. $P(Y) = \frac{1/4}{3/4} = \frac13$.")
q(31, "coa", "NAT", 2, "The data count register of a DMA controller is 16 bits. The processor needs to transfer a file of 29,154 kilobytes from disk to main memory, and memory is byte addressable. The minimum number of times the DMA controller needs to get control of the system bus is ______.",
  ans=[456, 456], exp=r"One DMA grant moves at most $2^{16}$ bytes = 64 KB. $29154 / 64 = 455.5$, rounded up to **456**.")
q(32, "coa", "NAT", 2, "The stage delays in a 4-stage pipeline are 800, 500, 400 and 300 picoseconds. The first stage is replaced by two stages with delays 600 and 350 picoseconds. The throughput increase of the pipeline is ______ percent.",
  ans=[33, 34], exp=r"The clock goes from 800 ps (slowest stage) to 600 ps. Throughput rises by $\frac{800}{600} - 1 \approx 33.3\%$.")
q(33, "dl", "MCQ", 2, "Consider a carry lookahead adder for adding two n-bit integers, built using gates of fan-in at most two. The time to perform addition using this adder is",
  [r"$\Theta(1)$", r"$\Theta(\log n)$", r"$\Theta(\sqrt n)$", r"$\Theta(n)$"], "B",
  "With fan-in 2, the carry-lookahead terms form a tree of depth Θ(log n).")
q(34, "pds", "MCQ", 2, """The following function computes the maximum value in an integer array p[] of size n (n >= 1).
```c
int max(int *p, int n) {
    int a=0, b=n-1;
    while (__________) {
        if (p[a] <= p[b]) { a = a+1; }
        else { b = b-1; }
    }
    return p[a];
}
```
The missing loop condition is""", ["a != n", "b != 0", "b > (a + 1)", "b != a"], "D",
  "Each step discards the smaller of p[a] and p[b], which can't be the maximum. When a and b meet, p[a] is the maximum. `b > a+1` would stop one step too early.")
q(35, "pds", "MCQ", 2, """What will be the output of the following C program?
```c
void count(int n){
    static int d=1;
    printf("%d ", n);
    printf("%d ", d);
    d++;
    if(n>1) count(n-1);
    printf("%d ", d);
}
void main(){
    count(3);
}
```""", ["3 1 2 2 1 3 4 4 4", "3 1 2 1 1 1 2 2 2", "3 1 2 2 1 3 4", "3 1 2 1 1 1 2"], "A",
  "Going down, the calls print (3, 1), (2, 2), (1, 3), and d ends at 4. Each of the three calls then prints d on the way back: 4 4 4.")
q(36, "cd", "MCQ", 2, """What will be the output of the following pseudo-code when parameters are passed by reference and dynamic scoping is assumed?
```
a=3;
void n(x) {x = x * a; print(x);}
void m(y) {a = 1; a = y - a; n(a); print(a);}
void main() {m(a);}
```""", ["6, 2", "6, 6", "4, 2", "4, 4"], "D",
  """In the intended reading, m has its own `a`, and y refers to the global a (3).
- In m: a = 1, then a = 3 − 1 = 2.
- n receives m's a by reference, and under dynamic scoping `a` inside n is also m's a. So x = 2 × 2 = 4, and it prints 4.
- Back in m, a is now 4, so it prints 4.""")
q(37, "pds", "MCQ", 2, "An operator delete(i) for a binary heap deletes the item at the i-th node (array index i). If the heap has depth d, what is the time complexity to re-fix the heap efficiently after the removal?",
  ["O(1)", "O(d) but not O(1)", r"$O(2^d)$ but not O(d)", r"$O(d\,2^d)$ but not $O(2^d)$"], "B",
  "Move the last element into position i, then sift it up or down. Either way it travels at most one root-to-leaf path: O(d).")
q(38, "algo", "NAT", 2, r"""Consider the weighted undirected graph with 4 vertices, where the weight of edge {i, j} is the entry $W_{ij}$:
$W = \begin{pmatrix}0&2&8&5\\2&0&5&8\\8&5&0&x\\5&8&x&0\end{pmatrix}$
The largest possible integer value of x for which at least one shortest path between some pair of vertices contains the edge with weight x is ______.""",
  ans=[12, 12], exp="Without the x edge, the shortest path from 3 to 4 is 3–2–1–4 = 5 + 2 + 5 = 12. The edge is on some shortest path only if x ≤ 12.")
q(39, "algo", "NAT", 2, "Let G be a complete undirected graph on 4 vertices, with 6 edges of weights 1, 2, 3, 4, 5 and 6. The maximum possible weight that a minimum weight spanning tree of G can have is ______.",
  ans=[7, 7], exp="The MST always takes edges 1 and 2. To make it heavy, place 1, 2 and 3 in a triangle, so 3 is rejected and the third edge is 4: 1 + 2 + 4 = **7**.")
q(40, "algo", "MCQ", 2, """G = (V, E) is an undirected simple graph with distinct edge weights, and e is a particular edge. Which statements about the MSTs of G are TRUE?
I. If e is the lightest edge of some cycle in G, then every MST of G includes e
II. If e is the heaviest edge of some cycle in G, then every MST of G excludes e""",
  ["I only", "II only", "both I and II", "neither I nor II"], "B",
  "II is the cycle property. I is false: being the lightest on one cycle doesn't make e the lightest across some cut, e.g. if it is the heaviest edge of another cycle.")
q(41, "pds", "NAT", 2, """Q is a queue containing sixteen numbers and S is an empty stack. Head(Q) returns the head of Q without removing it, and Top(S) returns the top of S without removing it. Consider:
```
while Q is not Empty do
    if S is Empty OR Top(S) ≤ Head(Q) then
        x := Dequeue(Q);
        Push(S, x);
    else
        x := Pop(S);
        Enqueue(Q, x);
    end
end
```
The maximum possible number of iterations of the while loop is ______.""",
  ans=[256, 256], exp=r"The loop sorts the numbers into the stack. In the worst case (e.g. increasing order in the queue) elements cycle back and forth, and the iteration count reaches $n^2 = 16^2 = 256$.")
q(42, "toc", "MCQ", 2, r"""Consider the grammars:
$G_1$: $S \to aS \mid B$, $B \to b \mid bB$
$G_2$: $S \to aA \mid bB$, $A \to aA \mid B \mid \varepsilon$, $B \to bB \mid \varepsilon$
Which pair of languages is generated by $G_1$ and $G_2$, respectively?""",
  [r"$\{a^mb^n \mid m > 0 \text{ or } n > 0\}$ and $\{a^mb^n \mid m > 0 \text{ and } n > 0\}$", r"$\{a^mb^n \mid m > 0 \text{ and } n > 0\}$ and $\{a^mb^n \mid m > 0 \text{ or } n \ge 0\}$",
   r"$\{a^mb^n \mid m \ge 0 \text{ or } n > 0\}$ and $\{a^mb^n \mid m > 0 \text{ and } n > 0\}$", r"$\{a^mb^n \mid m \ge 0 \text{ and } n > 0\}$ and $\{a^mb^n \mid m > 0 \text{ or } n > 0\}$"], "D",
  r"$G_1$ gives any number of a's followed by at least one b. $G_2$ must start with a or b, then give $a^*b^*$, so it produces any $a^mb^n$ except the empty string.")
q(44, "toc", "MCQ", 2, "Let X be a recursive language and Y be recursively enumerable but not recursive. W and Z are languages such that Y reduces to W, and Z reduces to X (many-one reductions). Which one of the following statements is TRUE?",
  ["W can be recursively enumerable and Z is recursive.", "W can be recursive and Z is recursively enumerable.",
   "W is not recursively enumerable and Z is recursive.", "W is not recursively enumerable and Z is not recursive."], "C", alt=["A"],
  exp="Z reduces to a recursive language, so Z is recursive. The official key says (C), that W is not RE. Strictly, Y ≤ W only proves W is not recursive, and W could still be RE (e.g. W = Y), which makes (A) defensible. This question is widely disputed, so both are accepted here.")
q(45, "pds", "NAT", 2, """Three operators in some language have these attributes:

| Operator | Precedence | Associativity | Arity |
|---|---|---|---|
| + | High | Left | Binary |
| − | Medium | Right | Binary |
| ∗ | Low | Left | Binary |

The value of the expression 2 − 5 + 1 − 7 ∗ 3 in this language is ______.""",
  ans=[9, 9], exp="Group + first: 2 − (5 + 1) − 7 ∗ 3. − is right-associative: 2 − (6 − 7) = 3. Then ∗ last: 3 ∗ 3 = **9**.")
q(46, "cd", "MCQ", 2, r"""Consider the SDTS with non-terminals {S, A} and terminals {a, b}:
$S \to aA$ { print 1 }
$S \to a$ { print 2 }
$A \to Sb$ { print 3 }
Using this SDTS, the output printed by a bottom-up parser for the input `aab` is:""",
  ["1 3 2", "2 2 3", "2 3 1", "syntax error"], "C",
  r"The reductions happen in this order: $S \to a$ (2), then $A \to Sb$ (3), then $S \to aA$ (1). Output: 2 3 1.")
q(47, "os", "NAT", 2, "A computer has 40-bit virtual addressing and a page size of sixteen kilobytes. With a one-level page table per process and 48 bits per page table entry, the size of the per-process page table is ______ megabytes.",
  ans=[384, 384], exp=r"Pages $= 2^{40}/2^{14} = 2^{26}$, and each entry is 6 bytes. $2^{26} \times 6 = 384$ MB.")
q(48, "os", "NAT", 2, "A disk queue has requests for cylinders 47, 38, 121, 191, 87, 11, 92, 10. C-LOOK scheduling is used, and the head is at cylinder 63, moving towards larger cylinder numbers. Cylinders are numbered 0–199. The total head movement (in cylinders) is ______.",
  ans=[346, 346], exp="Moving up: 63 → 87 → 92 → 121 → 191 (128). Jump back to the lowest request, 10 (181). Then 10 → 11 → 38 → 47 (37). Total **346**.")
q(49, "os", "NAT", 2, r"A system has ten physical page frames and the access sequence $a_1, a_2, \dots, a_{20}, a_1, a_2, \dots, a_{20}$, where each $a_i$ is a distinct page. The difference in the number of page faults between last-in-first-out replacement and optimal replacement is ______.",
  ans=[1, 1], exp="""- **LIFO:** a1–a9 stay put, and the last frame keeps being replaced. First pass: 20 faults. Second pass: a1–a9 hit, then a10–a20 fault (11). Total 31.
- **Optimal:** 20 faults in the first pass, and 10 in the second (it can keep 10 useful pages). Total 30.

Difference **1**.""")
q(50, "os", "MCQ", 2, """Consider this solution for the critical section problem with n processes P0 … Pn−1. pmax returns an integer not smaller than any of its arguments, and every t[i] starts at 0.
```
do {
  c[i]=1; t[i] = pmax(t[0],...,t[n-1])+1; c[i]=0;
  for every j != i in {0,...,n-1} {
     while (c[j]);
     while (t[j] != 0 && t[j] <= t[i]);
  }
  Critical Section;
  t[i]=0;
  Remainder Section;
} while (true);
```
Which one of the following is TRUE?""",
  ["At most one process can be in the critical section at any time", "The bounded wait condition is satisfied", "The progress condition is satisfied", "It cannot cause a deadlock"], "A",
  "This is like the bakery algorithm, but ties aren't broken by process id: with `<=`, two processes holding equal tickets wait for each other forever. Mutual exclusion still holds, but deadlock is possible, so progress and bounded waiting fail.")
q(51, "db", "MCQ", 2, """Consider this two phase locking protocol. A transaction T accesses objects {O1, …, Ok} as follows:
Step 1. T acquires exclusive locks on O1, …, Ok in increasing order of their addresses.
Step 2. The required operations are performed.
Step 3. All locks are released.
This protocol will""",
  ["guarantee serializability and deadlock-freedom", "guarantee neither serializability nor deadlock-freedom", "guarantee serializability but not deadlock-freedom", "guarantee deadlock-freedom but not serializability"], "A",
  "All locks are taken before any are released (2PL), which gives serializability. Taking locks in a fixed global order prevents circular wait, so there is no deadlock.")
q(52, "cn", "MCQ", 2, r"B wants to send a digitally signed message m to A. Let $K_x^-$ and $K_x^+$ be the private and public keys of x (x = A, B), $K_x(m)$ the encryption of m with key $K_x$, and $H(m)$ the message digest. Which is the CORRECT way of sending m with the digital signature to A?",
  [r"$\{m, K_B^+(H(m))\}$", r"$\{m, K_B^-(H(m))\}$", r"$\{m, K_A^-(H(m))\}$", r"$\{m, K_A^+(m)\}$"], "B",
  "The signer encrypts the digest with their own private key. A then verifies it with B's public key.")
q(53, "cn", "NAT", 2, "An IP datagram of size 1000 bytes arrives at a router, which must forward it on a link with MTU 100 bytes. The IP header is 20 bytes. The number of fragments the datagram will be divided into is ______.",
  ans=[13, 13], exp="The data is 980 bytes. Each fragment carries at most 80 bytes (≤ 100 − 20 and a multiple of 8). 980 / 80 = 12.25, so **13** fragments.")
q(54, "cn", "NAT", 2, "A host uses the token bucket algorithm. The bucket has a capacity of 1 megabyte and the maximum output rate is 20 MB/s. Tokens arrive at a rate that sustains 10 MB/s. The bucket is currently full and the machine needs to send 12 MB. The minimum time required to transmit the data is ______ seconds.",
  ans=[1.1, 1.1], exp="A burst at 20 MB/s lasts until the bucket empties: 1 + 10t = 20t gives t = 0.1 s, sending 2 MB. The other 10 MB go at 10 MB/s, taking 1 s. Total **1.1 s**.")
q(55, "cn", "NAT", 2, "A sender uses Stop-and-Wait ARQ. Frames are 1000 bytes and the sender's transmission rate is 80 Kbps. ACKs are 100 bytes and the receiver's transmission rate is 8 Kbps. The one-way propagation delay is 100 ms. Assuming no frame is lost, the sender throughput is ______ bytes/second.",
  ans=[2500, 2500], exp="Frame: 8000 / 80000 = 0.1 s. ACK: 800 / 8000 = 0.1 s. Propagation both ways: 0.2 s. The cycle is 0.4 s per 1000 bytes, which is **2500 B/s**.")
