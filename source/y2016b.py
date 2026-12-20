from common import make
Q, _q = make(2016, "2016 Set 2")
# Skipped (need figures): GA Q10, CS Q39, Q50


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


q = _q

ga(1, "MCQ", 1, "The man who is now Municipal Commissioner worked as ____________________.",
   ["the security guard at a university", "a security guard at the university", "a security guard at university", "the security guard at the university"], "B",
   "He was one of several guards (*a* security guard) at a particular university (*the* university).")
ga(2, "MCQ", 1, "Nobody knows how the Indian cricket team is going to *cope with* the difficult and seamer-friendly wickets in Australia. Choose the option closest in meaning to *cope with*.",
   ["put up with", "put in with", "put down to", "put up against"], "A", "*Cope with* means to manage or tolerate something difficult, which is *put up with*.")
ga(3, "MCQ", 1, "Find the odd one in the following group of words: mock, deride, praise, jeer",
   ["mock", "deride", "praise", "jeer"], "C", "All the others mean to ridicule. *Praise* is the opposite.")
ga(4, "MCQ", 1, "Pick the odd one from the following options.", ["CADBE", "JHKIL", "XVYWZ", "ONPMQ"], "D",
   "In A, B and C the letter positions follow −2, +3, −2, +3 (e.g. C, A, D, B, E). ONPMQ goes −1, +2, −3, +4.")
ga(5, "MCQ", 1, r"In a quadratic function, the product of the roots (α, β) is 4. Find the value of $\dfrac{\alpha^n + \beta^n}{\alpha^{-n} + \beta^{-n}}$.",
   [r"$n^4$", r"$4^n$", r"$2^{2n-1}$", r"$4^{n-1}$"], "B",
   r"$\alpha^{-n} + \beta^{-n} = \frac{\alpha^n + \beta^n}{(\alpha\beta)^n}$, so the ratio is $(\alpha\beta)^n = 4^n$.")
ga(6, "MCQ", 2, "Among 150 faculty members in an institute, 55 are connected with each other through Facebook and 85 through WhatsApp. 30 faculty members have neither account. The number of faculty members connected only through Facebook is ______________.",
   ["35", "45", "65", "90"], "A", "120 people have at least one account, so both = 55 + 85 − 120 = 20. Facebook only = 55 − 20 = **35**.")
ga(7, "MCQ", 2, "Computers were invented for performing only high-end useful computations. However, it is no understatement that they have taken over our world today. The internet, for example, is ubiquitous. Many believe that the internet itself is an unintended consequence of the original invention. With the advent of mobile computing on our phones, a whole new dimension is now enabled. One is left wondering if all these developments are good or, more importantly, required.\n\nWhich statement(s) can be logically inferred?\n(i) The author believes that computers are not good for us.\n(ii) Mobile computers and the internet are both intended inventions",
   ["(i) only", "(ii) only", "both (i) and (ii)", "neither (i) nor (ii)"], "D",
   "The author only wonders whether these developments are good; no verdict is given. And the passage calls the internet *unintended*, which contradicts (ii).")
ga(8, "MCQ", 2, "All hill-stations have a lake. Ooty has two lakes. Which statement(s) can be logically inferred?\n(i) Ooty is not a hill-station.\n(ii) No hill-station can have more than one lake.",
   ["(i) only", "(ii) only", "both (i) and (ii)", "neither (i) nor (ii)"], "D", "*Have a lake* means at least one, so two lakes is consistent with being a hill-station. Neither inference follows.")
ga(9, "MCQ", 2, "In a 2 × 4 rectangular grid (2 rows, 4 columns of rectangular cells), how many rectangles can be observed?",
   ["21", "27", "30", "36"], "C", r"A rectangle is fixed by choosing 2 of the 3 horizontal lines and 2 of the 5 vertical lines: $\binom32\binom52 = 3 \times 10 = 30$.")

q(1, "dm", "NAT", 1, r"""Consider the expressions: (i) false (ii) Q (iii) true (iv) $P \vee Q$ (v) $\lnot Q \vee P$.
The number of these expressions that are logically implied by $P \wedge (P \Rightarrow Q)$ is ______.""",
  ans=[4, 4], exp=r"$P \wedge (P \Rightarrow Q)$ means both P and Q are true. Then Q, true, $P \vee Q$ and $\lnot Q \vee P$ all hold. Only *false* doesn't: **4**.")
q(2, "em", "NAT", 1, r"Let f(x) be a polynomial and g(x) = f′(x) its derivative. If the degree of $f(x) + f(-x)$ is 10, then the degree of $g(x) - g(-x)$ is ______.",
  ans=[9, 9], exp=r"Differentiate: $\frac{d}{dx}[f(x) + f(-x)] = g(x) - g(-x)$. Differentiating a degree-10 polynomial gives degree **9**.")
q(3, "dm", "NAT", 1, "The minimum number of colours that is sufficient to vertex-colour any planar graph is ______.",
  ans=[4, 4], exp="By the Four Colour Theorem, 4 colours always suffice, and $K_4$ (which is planar) needs all 4.")
q(4, "em", "MCQ", 1, """Consider systems of m linear equations in n variables.
I. If m < n, then all such systems have a solution
II. If m > n, then none of these systems has a solution
III. If m = n, then there exists a system which has a solution
Which one is CORRECT?""", ["I, II and III are true", "Only II and III are true", "Only III is true", "None of them is true"], "C",
  "Fewer equations can still be inconsistent (x + y = 1, x + y = 2), so I is false. Extra equations can be consistent, so II is false. III is true: the all-zero system always has a solution.")
q(5, "em", "NAT", 1, "A shop has an equal number of LED bulbs of two types. The probability of a bulb lasting more than 100 hours is 0.7 if it is Type 1 and 0.4 if it is Type 2. The probability that a bulb chosen uniformly at random lasts more than 100 hours is ______.",
  ans=[0.55, 0.55], exp="0.5 × 0.7 + 0.5 × 0.4 = **0.55**.")
q(6, "em", "NAT", 1, r"Suppose the eigenvalues of matrix A are 1, 2, 4. The determinant of $(A^{-1})^T$ is ______.",
  ans=[0.124, 0.126], exp=r"$\det A = 8$, so $\det((A^{-1})^T) = \det(A^{-1}) = \frac18 = 0.125$.")
q(7, "dl", "NAT", 1, "Consider an eight-bit ripple-carry adder computing A + B, where A and B are in 2's complement form. If A is one, the decimal value of B that leads to the longest latency for the sum to stabilize is ______.",
  ans=[-1, -1], exp="The carry must ripple through all 8 bits. 1 + 11111111 generates a carry at bit 0 that propagates all the way, so B = **−1**.")
q(8, "dl", "MCQ", 1, r"Let $x_1 \oplus x_2 \oplus x_3 \oplus x_4 = 0$, where the $x_i$ are Boolean and $\oplus$ is XOR. Which one must always be TRUE?",
  [r"$x_1x_2x_3x_4 = 0$", r"$x_1x_3 + x_2 = 0$", r"$\bar x_1 \oplus \bar x_3 = \bar x_2 \oplus \bar x_4$", r"$x_1 + x_2 + x_3 + x_4 = 0$"], "C",
  r"From the condition, $x_1 \oplus x_3 = x_2 \oplus x_4$. Complementing both inputs of an XOR doesn't change it, so C follows. All-ones satisfies the condition, which breaks A, B and D.")
q(9, "dl", "NAT", 1, "Let X be the number of distinct 16-bit integers in 2's complement representation, and Y the number in sign magnitude representation. Then X − Y is ______.",
  ans=[1, 1], exp=r"2's complement has $2^{16}$ distinct values. Sign-magnitude has two encodings of zero, so it has $2^{16} - 1$. Difference **1**.")
q(10, "coa", "NAT", 1, "A processor has 40 distinct instructions and 24 general purpose registers. A 32-bit instruction word has an opcode, two register operands and an immediate operand. The number of bits available for the immediate operand field is ______.",
  ans=[16, 16], exp="Opcode: ⌈log₂40⌉ = 6 bits. Each register: ⌈log₂24⌉ = 5 bits. 32 − 6 − 10 = **16**.")
q(11, "algo", "NAT", 1, "BFS is started on a binary tree from the root vertex. A vertex t is at distance four from the root. If t is the n-th vertex in this BFS traversal, the maximum possible value of n is ______.",
  ans=[31, 31], exp="At most 1 + 2 + 4 + 8 = 15 vertices come before level 4, and level 4 can hold 16. If t is the last of those, n = 15 + 16 = **31**.")
q(12, "pds", "NAT", 1, """The value printed by the following program is ______.
```c
void f(int* p, int m){
    m = m + 5;
    *p = *p + m;
    return;
}
void main(){
    int i=5, j=10;
    f(&i, j);
    printf("%d", i+j);
}
```""", ans=[30, 30], exp="m is a copy: 10 + 5 = 15. Then i becomes 5 + 15 = 20, and j is still 10. 20 + 10 = **30**.")
q(13, "algo", "MCQ", 1, """The algorithms sort in ascending order. If the input is already in ascending order, which are TRUE?
I. Quicksort runs in Θ(n²) time
II. Bubblesort runs in Θ(n²) time
III. Mergesort runs in Θ(n) time
IV. Insertion sort runs in Θ(n) time""", ["I and II only", "I and III only", "II and IV only", "I and IV only"], "D",
  "Quicksort with an end pivot hits its worst case on sorted input. Insertion sort makes one comparison per element. Bubble sort with an early-exit check is Θ(n), and merge sort is always Θ(n log n).")
q(14, "algo", "MCQ", 1, "The Floyd-Warshall algorithm for all-pair shortest paths computation is based on",
  ["Greedy paradigm.", "Divide-and-Conquer paradigm.", "Dynamic Programming paradigm.", "neither Greedy nor Divide-and-Conquer nor Dynamic Programming paradigm."], "C",
  r"It fills a table $d_k[i][j]$ using shortest paths through vertices $1..k$, reusing $d_{k-1}$. That is dynamic programming.")
q(15, "pds", "MCQ", 1, "N items are stored in a sorted doubly linked list. For delete and decrease-key, a pointer to the record is provided. An algorithm performs Θ(N) delete, O(log N) insert, O(log N) find and Θ(N) decrease-key operations. What is the time complexity of all these operations put together?",
  [r"$O(\log^2 N)$", r"$O(N)$", r"$O(N^2)$", r"$\Theta(N^2\log N)$"], "C",
  "Delete with a pointer is O(1), so N deletes cost O(N). Decrease-key must move the node to keep the list sorted, up to O(N) each, giving O(N²). Insert and find each cost O(N) per operation, done O(log N) times. Total O(N²).")
q(16, "toc", "NAT", 1, r"The number of states in the minimum sized DFA that accepts the language of $(0 + 1)^*(0 + 1)(0 + 1)^*$ is ______.",
  ans=[2, 2], exp="The expression means non-empty strings. One start (reject) state and one accept state that loops on everything: **2**.")
q(17, "toc", "MCQ", 1, r"""$L_1$ is defined by $S_1 \to aS_1b \mid \varepsilon$ and $L_2$ by $S_2 \to abS_2 \mid \varepsilon$.
P: $L_1$ is regular. Q: $L_2$ is regular.
Which one is TRUE?""", ["Both P and Q are true", "P is true and Q is false", "P is false and Q is true", "Both P and Q are false"], "C",
  r"$L_1 = \{a^nb^n\}$ is not regular. $L_2 = (ab)^*$ is regular.")
q(18, "toc", "MCQ", 1, """L1: Regular, L2: Context-free, L3: Recursive, L4: Recursively enumerable. Which are TRUE?
I. L3 ∪ L4 is recursively enumerable
II. L2 ∪ L3 is recursive
III. L1* ∩ L2 is context-free
IV. L1 ∪ L2 is context-free""", ["I only", "I and III only", "I and IV only", "I, II and III only"], "D",
  "I: recursive ⊆ RE, and RE is closed under union. II: CFL ⊆ recursive, and recursive is closed under union. III: regular ∩ CFL is CF. (IV is also true, since a union of CFLs is CF, but no option lists all four, so the official key gives D.)")
q(19, "cd", "MCQ", 1, """Match the following:
(P) Lexical analysis (Q) Top down parsing (R) Semantic analysis (S) Runtime environments
(i) Leftmost derivation (ii) Type checking (iii) Regular expressions (iv) Activation records""",
  ["P↔i, Q↔ii, R↔iv, S↔iii", "P↔iii, Q↔i, R↔ii, S↔iv", "P↔ii, Q↔iii, R↔i, S↔iv", "P↔iv, Q↔i, R↔ii, S↔iii"], "B",
  "Lexing uses regular expressions, top-down parsing builds leftmost derivations, semantic analysis does type checking, and runtime environments use activation records.")
q(20, "os", "MCQ", 1, "In which page replacement algorithm is it possible for the page fault rate to increase even when the number of allocated frames increases?",
  ["LRU (Least Recently Used)", "OPT (Optimal Page Replacement)", "MRU (Most Recently Used)", "FIFO (First In First Out)"], "D",
  "This is Belady's anomaly, which FIFO can show. LRU and OPT are stack algorithms, so they can't.")
q(21, "db", "MCQ", 1, "B+ Trees are considered BALANCED because",
  ["the lengths of the paths from the root to all leaf nodes are all equal.", "the lengths of the paths from the root to all leaf nodes differ from each other by at most 1.",
   "the number of children of any two non-leaf sibling nodes differ by at most 1.", "the number of records in any two leaf nodes differ by at most 1."], "A",
  "In a B+ tree every leaf is at the same depth.")
q(22, "db", "MCQ", 1, "A schedule S involves transactions T1, …, Tn. Its precedence graph has transactions as vertices and conflicts as edges. If S is serializable, which ordering of the vertices is guaranteed to yield an equivalent serial schedule?",
  ["Topological order", "Depth-first order", "Breadth-first order", "Ascending order of transaction indices"], "A",
  "The graph is acyclic, and a topological order respects every conflict edge.")
q(23, "cn", "MCQ", 1, "Anarkali digitally signs a message and sends it to Salim. Verification of the signature by Salim requires",
  ["Anarkali's public key.", "Salim's public key.", "Salim's private key.", "Anarkali's private key."], "A",
  "She signs with her private key, so anyone, including Salim, checks it with her public key.")
q(24, "cn", "MCQ", 1, "In an Ethernet local area network, which one of the following statements is TRUE?",
  ["A station stops to sense the channel once it starts transmitting a frame.", "The purpose of the jamming signal is to pad the frames that are smaller than the minimum frame size.",
   "A station continues to transmit the packet even after the collision is detected.", "The exponential backoff mechanism reduces the probability of collision on retransmissions."], "D",
  "Random backoff from a growing range spreads retransmissions out. Stations keep sensing while sending, stop on collision, and send a jam signal to announce the collision (not for padding).")
q(25, "cn", "MCQ", 1, "Identify the correct sequence in which these packets are sent by a host when a browser requests a webpage from a remote server, assuming the host has just been restarted.",
  ["HTTP GET request, DNS query, TCP SYN", "DNS query, HTTP GET request, TCP SYN", "DNS query, TCP SYN, HTTP GET request", "TCP SYN, DNS query, HTTP GET request"], "C",
  "First resolve the name (DNS), then open a TCP connection (SYN), then send the HTTP request.")
q(26, "dm", "MCQ", 2, "A binary relation R on N × N is defined by (a, b) R (c, d) if a ≤ c or b ≤ d. P: R is reflexive. Q: R is transitive. Which statement is TRUE?",
  ["Both P and Q are true.", "P is true and Q is false.", "P is false and Q is true.", "Both P and Q are false."], "B",
  "Reflexive: a ≤ a. Not transitive: (5,5) R (1,6) since 5 ≤ 6, and (1,6) R (2,1) since 1 ≤ 2, but (5,5) is not related to (2,1).")
q(27, "dm", "MCQ", 2, "Which one of the following well-formed formulae in predicate calculus is NOT valid?",
  [r"$(\forall x\,p(x) \Rightarrow \forall x\,q(x)) \Rightarrow (\exists x\,\lnot p(x) \vee \forall x\,q(x))$", r"$(\exists x\,p(x) \vee \exists x\,q(x)) \Rightarrow \exists x\,(p(x) \vee q(x))$",
   r"$\exists x\,(p(x) \wedge q(x)) \Rightarrow (\exists x\,p(x) \wedge \exists x\,q(x))$", r"$\forall x\,(p(x) \vee q(x)) \Rightarrow (\forall x\,p(x) \vee \forall x\,q(x))$"], "D",
  "Let p = even and q = odd over the integers. Every number is even or odd, but neither \"all even\" nor \"all odd\" holds.")
q(28, "dm", "MCQ", 2, """U is a set of 23 compounds. A subset S of 9 compounds each react with exactly 3 compounds of U. Which statement is ALWAYS TRUE?
I. Each compound in U \\ S reacts with an odd number of compounds.
II. At least one compound in U \\ S reacts with an odd number of compounds.
III. Each compound in U \\ S reacts with an even number of compounds.""", ["Only I", "Only II", "Only III", "None"], "B",
  "Treat reactions as edges. The degrees must sum to an even number. S contributes 9 × 3 = 27, which is odd, so the rest must also sum to an odd number. That forces at least one odd degree in U \\ S.")
q(29, "dm", "NAT", 2, r"The value of $13^{99} \bmod 17$, in the range 0 to 16, is ______.",
  ans=[4, 4], exp=r"$13 \equiv -4$ and $(-4)^2 = 16 \equiv -1$, so $(-4)^4 \equiv 1$. $99 = 4 \cdot 24 + 3$, so the result is $(-4)^3 = -64 \equiv 4$.")
q(30, "coa", "NAT", 2, r"Functions F and G take 5 ns and 3 ns on units $U_F$ and $U_G$. There are two instances of each unit. Computing $F(G(X_i))$ for $1 \le i \le 10$, ignoring all other delays, takes a minimum of ______ nanoseconds.",
  ans=[28, 28], exp="F is the bottleneck: 10 items on 2 F-units take 5 rounds × 5 ns = 25 ns. F can't start until the first G finishes at 3 ns, and G (3 ns per pair) always stays ahead. Total 3 + 25 = **28** ns.")
q(31, "coa", "NAT", 2, "A processor has 64 registers and 12 instructions. Each instruction has an opcode, two source register fields, one destination register field and a twelve-bit immediate value, and must be stored byte-aligned. A program of 100 instructions consumes ______ bytes of memory for its text.",
  ans=[500, 500], exp="4 (opcode) + 3 × 6 (registers) + 12 (immediate) = 34 bits, rounded up to 5 bytes. 100 × 5 = **500**.")
q(32, "coa", "NAT", 2, "The physical address on a machine is 40 bits wide. The width of the tag field in a 512 KB 8-way set associative cache is ______ bits.",
  ans=[24, 24], exp=r"Index + offset address one way: $512\text{ KB}/8 = 64\text{ KB} = 2^{16}$. Tag $= 40 - 16 = 24$.")
q(33, "coa", "NAT", 2, r"A 3 GHz processor has a three-stage pipeline with stage latencies $\tau_1 = \frac{3\tau_2}{4} = 2\tau_3$. If the longest stage is split into two stages of equal latency, the new frequency is ______ GHz (ignoring pipeline register delays).",
  ans=[4, 4], exp=r"Let $\tau_1 = 6$. Then $\tau_2 = 8$ (the longest, which sets 3 GHz) and $\tau_3 = 3$. Splitting $\tau_2$ into 4 + 4 makes $\tau_1 = 6$ the longest. Frequency $= 3 \times \frac86 = 4$ GHz.")
q(34, "pds", "NAT", 2, "A complete binary min-heap contains each integer in [1, 1023] exactly once. The root is at depth 0. The maximum depth at which integer 9 can appear is ______.",
  ans=[8, 8], exp="Every ancestor of 9 must be smaller than 9, and only 1–8 are. A chain 1 → 2 → … → 8 → 9 puts 9 at depth **8**.")
q(35, "pds", "MCQ", 2, """The following function computes $X^Y$ for positive integers X and Y.
```c
int exp(int X, int Y) {
    int res = 1, a = X, b = Y;
    while ( b != 0 ){
        if ( b%2 == 0) { a = a*a; b = b/2; }
        else { res = res*a; b = b-1; }
    }
    return res;
}
```
Which condition is TRUE before every iteration of the loop?""",
  [r"$X^Y = a^b$", r"$(res \cdot a)^Y = (res \cdot X)^b$", r"$X^Y = res \cdot a^b$", r"$X^Y = (res \cdot a)^b$"], "C",
  r"At the start, $res = 1$ and $a^b = X^Y$. Squaring a while halving b keeps $a^b$ the same, and moving one factor of a into res keeps $res \cdot a^b$ the same. When b = 0, res holds $X^Y$.")
q(36, "pds", "MCQ", 2, "New-order traversal: visit the root, then the right subtree in New-order, then the left subtree in New-order. The New-order traversal of the expression tree for the reverse polish expression `3 4 * 5 - 2 ^ 6 7 * 1 + -` is:",
  ["+ - 1 6 7 * 2 ^ 5 - 3 4 *", "- + 1 * 6 7 ^ 2 - 5 * 3 4", "- + 1 * 7 6 ^ 2 - 5 * 4 3", "1 7 6 * + 2 5 4 3 * - ^ -"], "C",
  "The tree is (((3*4) − 5) ^ 2) − ((6*7) + 1). Root, then right, then left gives: −, then + 1 * 7 6, then ^ 2 − 5 * 4 3.")
q(37, "pds", "NAT", 2, """Consider the following program (max(x, y) returns the larger value):
```c
int f(int *p, int n)
{
    if (n <= 1) return 0;
    else return max(f(p+1,n-1), p[0]-p[1]);
}
int main()
{
    int a[] = {3,5,2,6,4};
    printf("%d", f(a,5));
}
```
The value printed is ______.""", ans=[3, 3], exp="f is the largest drop between neighbours (and at least 0): 3−5 = −2, 5−2 = 3, 2−6 = −4, 6−4 = 2. The maximum is **3**.")
q(38, "algo", "NAT", 2, "Matrices A1, A2, A3 and A4 have dimensions 10 × 5, 5 × 20, 20 × 10 and 10 × 5. The minimum number of scalar multiplications to compute A1A2A3A4 is ______.",
  ans=[1500, 1500], exp="Best order A1((A2A3)A4): A2A3 costs 5·20·10 = 1000, then ×A4 costs 5·10·5 = 250, then A1× costs 10·5·5 = 250. Total **1500**.")
q(40, "pds", "NAT", 2, "The number of ways in which 1, 2, 3, 4, 5, 6, 7 can be inserted into an empty binary search tree so that the resulting tree has height 6 (a single node has height 0) is ______.",
  ans=[64, 64], exp=r"Height 6 with 7 nodes means a chain. Each insertion must take the current minimum or maximum of the remaining values (2 choices), except the last: $2^6 = 64$.")
q(41, "algo", "MCQ", 2, "In an adjacency list representation of an undirected simple graph G = (V, E), each edge (u, v) has two entries: [v] in u's list and [u] in v's list, called twins. A twin pointer points from an entry to its twin. If |E| = m and |V| = n, and memory is not a constraint, what is the time complexity of the most efficient algorithm to set every twin pointer?",
  [r"$\Theta(n^2)$", r"$\Theta(n + m)$", r"$\Theta(m^2)$", r"$\Theta(n^4)$"], "B",
  "Use an n × n table (memory is free) or a hash map: walk all entries once to record where each (u, v) entry is, then walk again to link twins. That is linear in the size of the lists.")
q(42, "toc", "MCQ", 2, """Consider the statements:
I. If all states of an NFA are accepting states then the language accepted by the NFA is Σ*.
II. There exists a regular language A such that for all languages B, A ∩ B is regular.
Which one is CORRECT?""", ["Only I is true", "Only II is true", "Both I and II are true", "Both I and II are false"], "B",
  exp="II is true: take A = ∅, since ∅ ∩ B = ∅ is regular. I is false: an NFA can get stuck when a state has no transition on a symbol, so some strings are rejected even if every state is accepting.")
q(43, "toc", "MCQ", 2, r"""Consider $L_1 = \{a^nb^mc^{n+m} : m, n \ge 1\}$ and $L_2 = \{a^nb^nc^{2n} : n \ge 1\}$. Which one is TRUE?""",
  [r"Both $L_1$ and $L_2$ are context-free.", r"$L_1$ is context-free while $L_2$ is not context-free.", r"$L_2$ is context-free while $L_1$ is not context-free.", r"Neither $L_1$ nor $L_2$ is context-free."], "B",
  r"$L_1$: push for each a and b, pop for each c. $L_2$ needs a = b and c = 2a at the same time, which is like $a^nb^nc^n$, so it is not CF.")
q(44, "toc", "MCQ", 2, r"""Consider $L_1$ = {⟨M⟩ | M takes at least 2016 steps on some input}, $L_2$ = {⟨M⟩ | M takes at least 2016 steps on all inputs}, and $L_3$ = {⟨M⟩ | M accepts ε}. Which one is TRUE?""",
  [r"$L_1$ is recursive and $L_2, L_3$ are not recursive", r"$L_2$ is recursive and $L_1, L_3$ are not recursive", r"$L_1, L_2$ are recursive and $L_3$ is not recursive", r"$L_1, L_2, L_3$ are recursive"], "C",
  r"For $L_1$ and $L_2$, only inputs up to length 2016 matter (2016 steps can't read further), so simulate 2016 steps on each of those finitely many inputs. That makes both recursive. \"M accepts ε\" is undecidable by Rice's theorem.")
q(45, "cd", "MCQ", 2, "Which one of the following grammars is free from left recursion?",
  [r"$S \to AB$; $A \to Aa \mid b$; $B \to c$", r"$S \to Ab \mid Bb \mid c$; $A \to Bd \mid \varepsilon$; $B \to e$",
   r"$S \to Aa \mid B$; $A \to Bb \mid Sc \mid \varepsilon$; $B \to d$", r"$S \to Aa \mid Bb \mid c$; $A \to Bd \mid \varepsilon$; $B \to Ae \mid \varepsilon$"], "B",
  r"A has immediate left recursion ($A \to Aa$). C has $S \Rightarrow Aa \Rightarrow Sca$. D has $A \Rightarrow Bd \Rightarrow Aed$. B has no such cycle.")
q(46, "cd", "MCQ", 2, """Two grammars try to generate a single C-like array declaration with at least one dimension, e.g. `int a[10][3];`. Start symbol D; terminals int ; id [ ] num.
G1: D → int L; L → id [E; E → num]; E → num] [E
G2: D → int L; L → id E; E → E[num]; E → [num]
Which grammars generate the declarations correctly?""", ["Both G1 and G2", "Only G1", "Only G2", "Neither G1 nor G2"], "A",
  "G1 builds `[num]` blocks left to right: id [ num ] [ num ] … . G2 builds them by left recursion: E → E[num]. Both give id followed by one or more [num].")
q(47, "os", "NAT", 2, """Processes are scheduled with preemptive shortest remaining-time first:

| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 10 |
| P2 | 3 | 6 |
| P3 | 7 | 1 |
| P4 | 8 | 3 |

The average turnaround time is ______ ms.""", ans=[8.2, 8.3],
  exp="Timeline: P1 0–3, P2 3–7, P3 7–8, P2 8–10, P4 10–13, P1 13–20. Turnarounds: P1 20, P2 7, P3 1, P4 5. Average 33 / 4 = **8.25**.")
q(48, "os", "MCQ", 2, """Consider the two-process synchronization solution (turn initialized to 0):
```
Process 0                     Process 1
Entry: loop while (turn == 1);   Entry: loop while (turn == 0);
(critical section)            (critical section)
Exit: turn = 1;               Exit: turn = 0;
```
Which one is TRUE?""", ["This is a correct two-process synchronization solution.", "This solution violates mutual exclusion requirement.", "This solution violates progress requirement.", "This solution violates bounded wait requirement."], "C",
  "The processes must strictly alternate. If P0 wants to enter twice while P1 doesn't want to enter at all, P0 is blocked anyway, which violates progress.")
q(49, "os", "NAT", 2, "A non-negative counting semaphore S has P(S) decrementing and V(S) incrementing it. During an execution, 20 P(S) and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is ______.",
  ans=[7, 7], exp="If S₀ + 12 ≥ 20, every P can eventually succeed. So some P stays blocked when S₀ + 12 < 20, i.e. S₀ ≤ **7**.")
q(51, "db", "MCQ", 2, "Consider the schedule S = r2(X); r1(X); r2(Y); w1(X); r1(Y); w2(X); a1; a2, where ri/wi are reads/writes by Ti and ai is an abort by Ti. Which statement is TRUE?",
  ["S is non-recoverable", "S is recoverable, but has a cascading abort", "S does not have a cascading abort", "S is strict"], "C",
  "No transaction reads a value written by another (both read X before any write, and Y is never written). So there is no cascading abort. It isn't strict, because T2 overwrites X while T1, which wrote it, is still uncommitted.")
q(52, "db", "NAT", 2, """Consider the table water_schemes(scheme_no, district_name, capacity) with rows:
(1, Ajmer, 20), (1, Bikaner, 10), (2, Bikaner, 10), (3, Bikaner, 20), (1, Churu, 10), (2, Churu, 20), (1, Dungargarh, 10)

```sql
with total(name, capacity) as
  select district_name, sum(capacity)
  from water_schemes
  group by district_name
with total_avg(capacity) as
  select avg(capacity)
  from total
select name
from total, total_avg
where total.capacity >= total_avg.capacity
```
The number of tuples returned is ______.""", ans=[2, 2],
  exp="District totals: Ajmer 20, Bikaner 40, Churu 30, Dungargarh 10. Their average is 25. Bikaner and Churu are ≥ 25, so **2**.")
q(53, "cn", "NAT", 2, r"A network has bandwidth $20 \times 10^6$ bits/s and uses CSMA/CD. The maximum signal propagation time between two nodes is 40 microseconds. The minimum frame size is ______ bytes.",
  ans=[200, 200], exp=r"The frame must last at least the round trip: $2 \times 40\,\mu s \times 20 \times 10^6 = 1600$ bits $= 200$ bytes.")
q(54, "cn", "MCQ", 2, """For the IEEE 802.11 MAC protocol, which statements are TRUE?
I. At least three non-overlapping channels are available for transmissions.
II. The RTS-CTS mechanism is used for collision detection.
III. Unicast frames are ACKed.""", ["All I, II, and III", "I and III only", "II and III only", "II only"], "B",
  "2.4 GHz has 3 non-overlapping channels (1, 6, 11), and unicast frames are acknowledged. RTS-CTS is for collision *avoidance*, not detection.")
q(55, "cn", "NAT", 2, r"A $128 \times 10^3$ bits/s satellite link has a one-way propagation delay of 150 ms. Selective repeat is used with 1 KB frames, and ACK transmission time is negligible. The minimum number of bits required for the sequence number field to achieve 100% utilization is ______.",
  ans=[4, 4], exp=r"""Frame time $= 8192/128000 = 64$ ms, and one cycle $= 64 + 300 = 364$ ms. The window must be $\ge 364/64 \approx 5.7$, i.e. 6 frames.
Selective repeat needs window $\le 2^{k-1}$, so $2^{k-1} \ge 6$ and $k = 4$.""")
