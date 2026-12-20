from common import make
Q, _q = make(2020)
# GA numbered separately. Skipped: GA Q5 (network figure), CS Q7 (marks to all)


def ga(n, *a, **k):
    _q(f"GA{n}", "ga", *a, **k)


q = _q

ga(1, "MCQ", 1, "Raman is confident of speaking English _____ six months as he has been practising regularly _____ the last three weeks.",
   ["during, for", "for, since", "for, in", "within, for"], "D",
   "*Within six months* gives a time limit, and *for the last three weeks* gives a duration.")

ga(2, "MCQ", 1, "His knowledge of the subject was excellent but his classroom performance was _____.",
   ["extremely poor", "good", "desirable", "praiseworthy"], "A",
   "*But* signals a contrast with *excellent*, so the blank needs a negative word.")

ga(3, "MCQ", 1, "Select the word that fits the analogy:\n\nCook : Cook :: Fly : _____",
   ["Flyer", "Flying", "Flew", "Flighter"], "A",
   "The verb *cook* also names the person who cooks. For *fly*, the person who flies is a *flyer*.")

ga(4, "MCQ", 1, "The dawn of the 21st century witnessed the melting glaciers oscillating between giving too much and too little to billions of people who depend on them for fresh water. The UN climate report estimates that without deep cuts to man-made emissions, at least 30% of the northern hemisphere's surface permafrost could melt by the end of the century. Given this situation of imminent global exodus of billions of people displaced by rising seas, nation-states need to rethink their carbon footprint for political concerns, if not for environmental ones.\n\nWhich one of the following statements can be inferred from the given passage?",
   ["Nation-states do not have environmental concerns.", "Nation-states are responsible for providing fresh water to billions of people.",
    "Billions of people are responsible for man-made emissions.", "Billions of people are affected by melting glaciers."], "D",
   "The passage says billions depend on glaciers for water and could be displaced. None of the other options is stated.")

ga(6, "MCQ", 2, "Goods and Services Tax (GST) is an indirect tax introduced in India in 2017 that is imposed on the supply of goods and services, and it subsumes all indirect taxes except few. It is a destination-based tax imposed on goods and services used, and it is not imposed at the point of origin from where goods come. GST also has a few components specific to state governments, central government and Union Territories (UTs).\n\nWhich one of the following statements can be inferred from the given passage?",
   ["GST is imposed on the production of goods and services.", "GST includes all indirect taxes.",
    "GST does not have a component specific to UT.", "GST is imposed at the point of usage of goods and services."], "D",
   "*Destination-based, imposed on goods and services used* means it is charged where they are consumed. (A) contradicts *not at the point of origin*, (B) ignores *except few*, and (C) contradicts the UT component.")

ga(7, "MCQ", 2, "If P = 3, R = 27, T = 243, then Q + S = _____.",
   ["40", "80", "90", "110"], "C",
   r"Successive letters are successive powers of 3: P = $3^1$, Q = $3^2$, R = $3^3$, S = $3^4$, T = $3^5$. So Q + S = 9 + 81 = **90**.")

ga(8, "MCQ", 2, "An annular ring has outer radius b and inner radius a. The annular space is painted with blue circles that touch both the outer and inner peripheries. If a maximum of n such circles can be painted, the unpainted area available in the annular space is _____.",
   [r"$\pi\left[(b^2 - a^2) - \frac{n}{4}(b-a)^2\right]$", r"$\pi\left[(b^2 - a^2) - n(b-a)^2\right]$",
    r"$\pi\left[(b^2 - a^2) + \frac{n}{4}(b-a)^2\right]$", r"$\pi\left[(b^2 - a^2) + n(b-a)^2\right]$"], "A",
   r"Each circle spans the gap, so its diameter is $b - a$ and its area is $\frac{\pi}{4}(b - a)^2$. Unpainted $= \pi(b^2 - a^2) - n\cdot\frac{\pi}{4}(b-a)^2$.")

ga(9, "MCQ", 2, r"Two straight lines are drawn perpendicular to each other in the X-Y plane. If $\alpha$ and $\beta$ are the acute angles the straight lines make with the X-axis, then $\alpha + \beta$ is _____.",
   [r"$60°$", r"$90°$", r"$120°$", r"$180°$"], "B",
   r"The lines and the X-axis form a triangle with one right angle (where the lines meet). The other two angles are $\alpha$ and $\beta$, so they add to $90°$.")

ga(10, "MCQ", 2, "A company's total revenue (in million rupees) was 500 in 2014, 700 in 2015, 800 in 2016, 600 in 2017 and 400 in 2018. If the total expenditure of the company in each year is 500 million rupees, then the aggregate profit or loss (in percentage) on the total expenditure during 2014–2018 is ____.",
   ["16.67 % profit", "16.67 % loss", "20 % profit", "20 % loss"], "C",
   r"Revenue $= 500 + 700 + 800 + 600 + 400 = 3000$. Expenditure $= 5 \times 500 = 2500$. Profit $= 500$, which is $\frac{500}{2500} = 20\%$.")

q(1, "em", "MCQ", 1, r"""Consider the functions
I. $e^{-x}$
II. $x^2 - \sin x$
III. $\sqrt{x^3 + 1}$
Which of the above functions is/are increasing everywhere in [0, 1]?""",
  ["III only", "II only", "II and III only", "I and III only"], "A",
  r"""- I: derivative $-e^{-x} < 0$, so it is decreasing.
- II: derivative $2x - \cos x$ is $-1$ at $x = 0$, so it decreases near 0.
- III: derivative $\frac{3x^2}{2\sqrt{x^3+1}} \ge 0$, so it is increasing.""")

q(2, "algo", "MCQ", 1, r"For parameters $a$ and $b$, both of which are $\omega(1)$, $T(n) = T(n^{1/a}) + 1$ and $T(b) = 1$. Then $T(n)$ is",
  [r"$\Theta(\log_a \log_b n)$", r"$\Theta(\log_{ab} n)$", r"$\Theta(\log_b \log_a n)$", r"$\Theta(\log_2 \log_2 n)$"], "A",
  r"After $k$ steps the argument is $n^{1/a^k}$. We stop when $n^{1/a^k} = b$, i.e. $a^k = \log_b n$, so $k = \log_a \log_b n$.")

q(3, "coa", "MCQ", 1, """Consider the following statements.
I. Daisy chaining is used to assign priorities in attending interrupts.
II. When a device raises a vectored interrupt, the CPU does polling to identify the source of interrupt.
III. In polling, the CPU periodically checks the status bits to know if any device needs its attention.
IV. During DMA, both the CPU and DMA controller can be bus masters at the same time.
Which of the above statements is/are TRUE?""",
  ["I and II only", "I and IV only", "I and III only", "III only"], "C",
  "With a vectored interrupt, the device supplies its own vector, so no polling is needed (II false). Only one bus master can drive the bus at a time (IV false). I and III are standard facts.")

q(4, "coa", "MCQ", 1, """A single-bus CPU has registers MAR, MDR, IR, PC, R0–R7, TEMP1 and TEMP2 on a common bus. The ALU takes one operand from TEMP1 and the other from the bus, and writes its result into TEMP2. Consider the instruction R0 ← R1 + R2. The following steps are used to execute it (subscripts r and w mean read and write; PC is incremented appropriately):
1. R2r, TEMP1r, ALUadd, TEMP2w
2. R1r, TEMP1w
3. PCr, MARw, MEMr
4. TEMP2r, R0w
5. MDRr, IRw

Which one of the following is the correct order of execution of the above steps?""",
  ["2, 1, 4, 5, 3", "1, 2, 4, 3, 5", "3, 5, 2, 1, 4", "3, 5, 1, 2, 4"], "C",
  "First fetch the instruction: put the PC into MAR and read memory (3), then move MDR into IR (5). Then execute: load R1 into TEMP1 (2), add R2 from the bus into TEMP2 (1), and write TEMP2 to R0 (4).")

q(5, "pds", "MCQ", 1, "The preorder traversal of a binary search tree is 15, 10, 12, 11, 20, 18, 16, 19. Which one of the following is the postorder traversal of the tree?",
  ["10, 11, 12, 15, 16, 18, 19, 20", "11, 12, 10, 16, 19, 18, 20, 15", "20, 19, 18, 16, 15, 12, 11, 10", "19, 16, 18, 20, 11, 12, 10, 15"], "B",
  """The root is 15. Its left subtree is 10 → right 12 → left 11, and its right subtree is 20 → left 18 (children 16 and 19).
- Postorder of the left subtree: 11, 12, 10
- Postorder of the right subtree: 16, 19, 18, 20
- Then the root: 15""")

q(6, "pds", "MCQ", 1, r"What is the worst case time complexity of inserting $n^2$ elements into an AVL-tree with $n$ elements initially?",
  [r"$\Theta(n^4)$", r"$\Theta(n^2)$", r"$\Theta(n^2 \log n)$", r"$\Theta(n^3)$"], "C",
  r"Each insertion costs $O(\log(\text{size}))$ with size at most $n + n^2$, and $\log(n^2) = 2\log n$. So the total is $n^2 \cdot \Theta(\log n)$.")

q(8, "toc", "MCQ", 1, r"""Consider the following statements.
I. If $L_1 \cup L_2$ is regular, then both $L_1$ and $L_2$ must be regular.
II. The class of regular languages is closed under infinite union.
Which of the above statements is/are TRUE?""",
  ["I only", "II only", "Both I and II", "Neither I nor II"], "D",
  r"I: $L \cup \overline{L} = \Sigma^*$ is regular even when $L$ is not. II: $\{a^nb^n\}$ is an infinite union of single-string (regular) languages, but it is not regular.")

q(9, "cd", "MCQ", 1, """Consider the following statements.
I. Symbol table is accessed only during lexical analysis and syntax analysis.
II. Compilers for programming languages that support recursion necessarily need heap storage for memory allocation in the run-time environment.
III. Errors violating the condition 'any variable must be declared before its use' are detected during syntax analysis.
Which of the above statements is/are TRUE?""",
  ["I only", "I and III only", "II only", "None of I, II, and III"], "D",
  "The symbol table is used in many phases, including semantic analysis and code generation. Recursion needs a stack, not a heap. Declare-before-use is a semantic check, not syntax. So all three are false.")

q(10, "toc", "MCQ", 1, r"""Consider the language $L = \{a^n \mid n \ge 0\} \cup \{a^nb^n \mid n \ge 0\}$ and the following statements.
I. L is deterministic context-free.
II. L is context-free but not deterministic context-free.
III. L is not LL(k) for any k.
Which of the above statements is/are TRUE?""",
  ["I only", "II only", "I and III only", "III only"], "C",
  "A DPDA pushes the a's and pops on b's, and it can accept with no b's at all. So L is a DCFL. An LL(k) parser must decide at the start whether b's will follow, but the first b can be arbitrarily far away, so no fixed k works.")

q(11, "os", "MCQ", 1, "Consider allocation of memory to a new process. Assume that none of the existing holes in the memory will exactly fit the process's memory requirement. Hence, a new hole of smaller size will be created if allocation is made in any of the existing holes. Which one of the following statements is TRUE?",
  ["The hole created by first fit is always larger than the hole created by next fit.", "The hole created by worst fit is always larger than the hole created by first fit.",
   "The hole created by best fit is never larger than the hole created by first fit.", "The hole created by next fit is never larger than the hole created by best fit."], "C",
  "Best fit picks the smallest hole that fits, so the leftover is the smallest possible. First fit may pick the same hole or a bigger one, never a smaller one. Worst fit can tie with first fit, so (B) is not *always* true.")

q(12, "os", "MCQ", 1, """Consider the following statements about process state transitions for a system using preemptive scheduling.
I. A running process can move to ready state.
II. A ready process can move to running state.
III. A blocked process can move to running state.
IV. A blocked process can move to ready state.
Which of the above statements are TRUE?""",
  ["I, II, and III only", "II and III only", "I, II, and IV only", "I, II, III, and IV"], "C",
  "Preemption moves running to ready, and dispatch moves ready to running. A blocked process goes to ready when its I/O finishes. It cannot jump straight to running.")

q(13, "db", "MCQ", 1, """Consider a relational database with these tables (primary keys underlined):

Catalogue(<u>sno</u>, <u>pno</u>, cost): (S1, P1, 150), (S1, P2, 50), (S1, P3, 100), (S2, P4, 200), (S2, P5, 250), (S3, P1, 250), (S3, P2, 150), (S3, P5, 300), (S3, P4, 250)

Suppliers(<u>sno</u>, sname, location): (S1, M/s Royal furniture, Delhi), (S2, M/s Balaji furniture, Bangalore), (S3, M/s Premium furniture, Chennai)

Parts(<u>pno</u>, pname, part_spec): (P1, Table, Wood), (P2, Chair, Wood), (P3, Table, Steel), (P4, Almirah, Steel), (P5, Almirah, Wood)

```sql
SELECT s.sno, s.sname
FROM   Suppliers s, Catalogue c
WHERE  s.sno = c.sno AND
       cost > (SELECT AVG (cost)
               FROM Catalogue
               WHERE pno = 'P4'
               GROUP BY pno);
```
The number of rows returned by the above SQL query is""",
  ["4", "5", "0", "2"], "A",
  "The average cost of P4 is (200 + 250) / 2 = 225. The Catalogue rows with cost > 225 are (S2, P5, 250), (S3, P1, 250), (S3, P5, 300) and (S3, P4, 250). The query has no DISTINCT, so each matching row appears: **4** rows.")

q(14, "db", "MCQ", 1, "Which one of the following is used to represent the supporting many-one relationships of a weak entity set in an entity-relationship diagram?",
  ["Diamonds with double/bold border", "Rectangles with double/bold border", "Ovals with double/bold border", "Ovals that contain underlined identifiers"], "A",
  "The identifying relationship of a weak entity is drawn as a double diamond. A double rectangle is the weak entity itself, and a double oval is a multivalued attribute.")

q(15, "cn", "MCQ", 1, """Consider the following statements about the functionality of an IP based router.
I. A router does not modify the IP packets during forwarding.
II. It is not necessary for a router to implement any routing protocol.
III. A router should reassemble IP fragments if the MTU of the outgoing link is larger than the size of the incoming IP packet.
Which of the above statements is/are TRUE?""",
  ["I and II only", "I only", "II and III only", "II only"], "D",
  "A router decrements the TTL and updates the checksum, so I is false. Reassembly happens only at the destination, so III is false. A router can work with static routes only, so II is true.")

q(16, "pds", "MCQ", 1, "What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?",
  [r"$\Theta(n)$", r"$\Theta(n \log n)$", r"$\Theta(n^2)$", r"$\Theta(1)$"], "C",
  r"The $i$-th insertion may scan $i$ nodes to find its place (a linked list has no binary search). $1 + 2 + \dots + n = \Theta(n^2)$.")

q(17, "dm", "NAT", 1, r"Let $\mathcal{R}$ be the set of all binary relations on the set {1, 2, 3}. Suppose a relation is chosen from $\mathcal{R}$ at random. The probability that the chosen relation is reflexive (round off to 3 decimal places) is ______.",
  ans=[0.125, 0.125], exp=r"There are $2^9$ relations. A reflexive one must contain the 3 diagonal pairs, and the other 6 pairs are free: $2^6$. Probability $= 2^6/2^9 = 1/8 = 0.125$.")

q(18, "dm", "NAT", 1, "Let G be a group of 35 elements. Then the largest possible size of a subgroup of G other than G itself is ______.",
  ans=[7, 7], exp="By Lagrange's theorem, a subgroup's size divides 35, so it is 1, 5, 7 or 35. The largest proper one is **7**, and by Sylow's theorem it exists.")

q(19, "dl", "NAT", 1, "A multiplexer is placed between a group of 32 registers and an accumulator to regulate data movement such that at any given point in time the content of only one register will move to the accumulator. The minimum number of select lines needed for the multiplexer is ______.",
  ans=[5, 5], exp=r"Choosing one of 32 inputs needs $\log_2 32 = 5$ select lines.")

q(20, "dl", "NAT", 1, "If there are m input lines and n output lines for a decoder that is used to uniquely address a byte addressable 1 KB RAM, then the minimum value of m + n is ______.",
  ans=[1034, 1034], exp=r"1 KB means $2^{10}$ bytes, so the decoder needs $m = 10$ inputs and $n = 1024$ outputs: $m + n = 1034$.")

q(21, "coa", "NAT", 1, "A direct mapped cache memory of 1 MB has a block size of 256 bytes. The cache has an access time of 3 ns and a hit rate of 94%. During a cache miss, it takes 20 ns to bring the first word of a block from the main memory, while each subsequent word takes 5 ns. The word size is 64 bits. The average memory access time in ns (round off to 1 decimal place) is ______.",
  ans=[[13.3, 13.3], [13.5, 13.5]], exp=r"""A block has $256/8 = 32$ words, so the miss penalty is $20 + 31 \times 5 = 175$ ns.
- $0.94 \times 3 + 0.06 \times 175 = 13.32 \approx 13.3$ (cache not accessed on a miss), or
- $3 + 0.06 \times 175 = 13.5$ (cache accessed first every time).

The official key accepts both.""")

q(22, "pds", "NAT", 1, """Consider the following C program.
```c
#include <stdio.h>
int main() {
    int a[4][5] = {{1, 2, 3, 4, 5},
                   {6, 7, 8, 9, 10},
                   {11, 12, 13, 14, 15},
                   {16, 17, 18, 19, 20}};
    printf("%d\\n", *(*(a+**a+2)+3));
    return(0);
}
```
The output of the program is ______.""", ans=[19, 19],
  exp="`**a` is `a[0][0]` = 1, so `a + 1 + 2` points to row 3. Then `*(row 3) + 3` points to `a[3][3]`, which is **19**.")

q(23, "algo", "NAT", 1, r"Consider a double hashing scheme in which the primary hash function is $h_1(k) = k \bmod 23$, and the secondary hash function is $h_2(k) = 1 + (k \bmod 19)$. Assume the table size is 23. The address returned by probe 1 in the probe sequence (probe 0 is the first) for key value $k = 90$ is ______.",
  ans=[13, 13], exp=r"""$h_1(90) = 90 \bmod 23 = 21$ and $h_2(90) = 1 + (90 \bmod 19) = 1 + 14 = 15$.
Probe $i$ is $(h_1 + i \cdot h_2) \bmod 23$, so probe 1 is $(21 + 15) \bmod 23 = 13$.""")

q(24, "cd", "NAT", 1, r"""Consider the following grammar:
$S \to aSB \mid d$
$B \to b$
The number of reduction steps taken by a bottom-up parser while accepting the string `aaadbbb` is ______.""",
  ans=[7, 7], exp=r"The parse uses $S \to d$ once, $B \to b$ three times and $S \to aSB$ three times. Each production use is one reduction, so there are **7**.")

q(25, "cn", "NAT", 1, "You request a web page through your browser. Initially the browser cache is empty. The browser is configured to send HTTP requests in non-persistent mode. The web page contains text and five very small images. The minimum number of TCP connections required to display the web page completely in your browser is ______.",
  ans=[6, 6], exp="Non-persistent HTTP opens a new TCP connection for every object: 1 for the base HTML plus 5 for the images, so **6**.")

q(26, "toc", "MCQ", 2, r"""Which of the following languages are undecidable? Note that $\langle M \rangle$ indicates the encoding of Turing machine M.
$L_1 = \{\langle M \rangle \mid L(M) = \emptyset\}$
$L_2 = \{\langle M, w, q \rangle \mid M$ on input $w$ reaches state $q$ in exactly 100 steps$\}$
$L_3 = \{\langle M \rangle \mid L(M)$ is not recursive$\}$
$L_4 = \{\langle M \rangle \mid L(M)$ contains at least 21 members$\}$""",
  [r"$L_1$, $L_3$, and $L_4$ only", r"$L_1$ and $L_3$ only", r"$L_2$ and $L_3$ only", r"$L_2$, $L_3$, and $L_4$ only"], "A",
  r"$L_1$, $L_3$ and $L_4$ are non-trivial properties of $L(M)$, so they are undecidable by Rice's theorem. $L_2$ is decidable: just simulate M on $w$ for 100 steps.")

q(27, "em", "MCQ", 2, r"""Let A and B be two $n \times n$ matrices over real numbers. Consider the following statements.
I. $\text{rank}(AB) = \text{rank}(A)\,\text{rank}(B)$
II. $\det(AB) = \det(A)\det(B)$
III. $\text{rank}(A + B) \le \text{rank}(A) + \text{rank}(B)$
IV. $\det(A + B) \le \det(A) + \det(B)$
Which of the above statements are TRUE?""",
  ["I and II only", "I and IV only", "II and III only", "III and IV only"], "C",
  r"""II is the product rule for determinants, and III is the subadditivity of rank.
- I fails: with $A = B = I_2$, $\text{rank}(AB) = 2 \ne 4$.
- IV fails: with $A = B = I_2$, $\det(2I) = 4 > 1 + 1$.""")

q(28, "dl", "MCQ", 2, r"A circuit computes $z(a, b, c)$ as follows: b goes through a NOT gate, the result is ANDed with c, and that is ORed with a. That is, $z = a + \overline{b}c$. Which one of the following minterm lists represents the circuit?",
  [r"$z = \Sigma(0, 1, 3, 7)$", r"$z = \Sigma(1, 4, 5, 6, 7)$", r"$z = \Sigma(2, 4, 5, 6, 7)$", r"$z = \Sigma(2, 3, 5)$"], "B",
  r"With $abc$ as a 3-bit number: $a = 1$ gives minterms 4, 5, 6, 7, and $\overline{b}c$ gives 001 = 1 and 101 = 5. Together: $\Sigma(1, 4, 5, 6, 7)$.")

q(29, "coa", "MCQ", 2, r"Registers R1, R2 and R3 store numbers in IEEE-754 single precision format. R1 and R2 contain (in hex) 0x42200000 and 0xC1200000. If $R3 = \frac{R1}{R2}$, what is stored in R3?",
  ["0x40800000", "0xC0800000", "0x83400000", "0xC8500000"], "B",
  r"""- R1: exponent 132, mantissa 1.25, so $1.25 \times 2^5 = 40$.
- R2: $-1.25 \times 2^3 = -10$.
- $40 / -10 = -4 = -1.0 \times 2^2$: sign 1, exponent 129 (`10000001`), mantissa 0, which is **0xC0800000**.""")

q(30, "coa", "MCQ", 2, "A computer with a 32-bit word length has a 16 MB byte-addressable main memory and a 64 KB, 4-way set associative cache with a block size of 256 bytes. Consider the physical addresses (hex): A1 = 0x42C8A4, A2 = 0x546888, A3 = 0x6A289C, A4 = 0x5E4880. Which one of the following is TRUE?",
  ["A1 and A4 are mapped to different cache sets.", "A2 and A3 are mapped to the same cache set.",
   "A3 and A4 are mapped to the same cache set.", "A1 and A3 are mapped to the same cache set."], "B",
  r"""Sets $= \frac{64\text{K}}{4 \times 256} = 64$, so there are 8 offset bits and the next 6 bits are the set index. Drop the last two hex digits and take the remaining value mod 64:
- A1: 0x42C8 → set 8
- A2: 0x5468 → set 40
- A3: 0x6A28 → set 40
- A4: 0x5E48 → set 8

A2 and A3 share set 40.""")

q(31, "algo", "MCQ", 2, r"Let $G = (V, E)$ be a weighted undirected graph and let T be a Minimum Spanning Tree (MST) of G maintained using adjacency lists. Suppose a new weighted edge $(u, v) \in V \times V$ is added to G. The worst case time complexity of determining if T is still an MST of the resultant graph is",
  [r"$\Theta(|E| + |V|)$", r"$\Theta(|E||V|)$", r"$\Theta(|E| \log |V|)$", r"$\Theta(|V|)$"], "D",
  r"T stays an MST unless the new edge is lighter than the heaviest edge on the tree path from u to v. Finding that path in T (which has $|V| - 1$ edges) with DFS takes $\Theta(|V|)$.")

q(32, "toc", "MCQ", 2, r"""Consider the following languages.
$L_1 = \{wxyx \mid w, x, y \in (0+1)^+\}$
$L_2 = \{xy \mid x, y \in (a+b)^*,\ |x| = |y|,\ x \ne y\}$
Which one of the following is TRUE?""",
  [r"$L_1$ is regular and $L_2$ is context-free.", r"$L_1$ is context-free but not regular and $L_2$ is context-free.",
   r"Neither $L_1$ nor $L_2$ is context-free.", r"$L_1$ is context-free but not regular and $L_2$ is not context-free."], "A",
  r"""- $L_1$: you can always choose $x$ to be a single symbol, so $L_1$ is the strings of length ≥ 4 whose last symbol appears earlier (but not in the first position). That is regular.
- $L_2$: a PDA can guess one position where $x$ and $y$ differ and check it with a counter, so it is context-free.""")

q(33, "cd", "MCQ", 2, """Consider the productions A → PQ and A → XY. Each of the five non-terminals A, P, Q, X and Y has two attributes: s is a synthesized attribute, and i is an inherited attribute. Consider the following rules.
Rule 1: P.i = A.i + 2, Q.i = P.i + A.i, and A.s = P.s + Q.s
Rule 2: X.i = A.i + Y.s and Y.i = X.s + A.i
Which one of the following is TRUE?""",
  ["Both Rule 1 and Rule 2 are L-attributed.", "Only Rule 1 is L-attributed.", "Only Rule 2 is L-attributed.", "Neither Rule 1 nor Rule 2 is L-attributed."], "B",
  "In an L-attributed definition, an inherited attribute may only use the parent's inherited attributes and attributes of siblings to its **left**. Rule 2 sets X.i using Y.s, and Y is to X's right, so Rule 2 is not L-attributed. Rule 1 follows the rule.")

q(34, "os", "MCQ", 2, """Each of a set of n processes executes the following code using two semaphores a and b initialized to 1 and 0, respectively. Assume that count is a shared variable initialized to 0 and not used in CODE SECTION P.
```
CODE SECTION P

wait(a); count=count+1;
if (count==n) signal(b);
signal(a); wait(b); signal(b);

CODE SECTION Q
```
What does the code achieve?""",
  ["It ensures that no process executes CODE SECTION Q before every process has finished CODE SECTION P.", "It ensures that at most two processes are in CODE SECTION Q at any time.",
   "It ensures that all processes execute CODE SECTION P mutually exclusively.", "It ensures that at most n−1 processes are in CODE SECTION P at any time."], "A",
  "This is a barrier. Each process counts itself in (protected by a) and then waits on b. Only the n-th arrival signals b, and each released process signals b again to wake the next. So nobody reaches Q until all n have finished P.")

q(35, "os", "MCQ", 2, "Five disk requests (request id, cylinder) are in the scheduler queue: (P, 155), (Q, 85), (R, 110), (S, 30), (T, 115). The head is at cylinder 100 and the scheduler follows Shortest Seek Time First. Which one of the following statements is FALSE?",
  ["T is serviced before P.", "Q is serviced after S, but before T.", "The head reverses its direction of movement between servicing of Q and P.", "R is serviced before P."], "B",
  "SSTF from 100: R (110), T (115), Q (85), S (30), P (155). Q is serviced **before** S and after T, so (B) is false. The head turns around after S to go to P, so (C) is true.")

q(36, "db", "MCQ", 2, "Consider a relational table R that is in 3NF, but not in BCNF. Which one of the following statements is TRUE?",
  ["R has a nontrivial functional dependency X → A, where X is not a superkey and A is a prime attribute.",
   "R has a nontrivial functional dependency X → A, where X is not a superkey and A is a non-prime attribute and X is not a proper subset of any key.",
   "R has a nontrivial functional dependency X → A, where X is not a superkey and A is a non-prime attribute and X is a proper subset of some key.",
   "A cell in R holds a set instead of an atomic value."], "A",
  "Not BCNF means some FD X → A has X that is not a superkey. 3NF still allows this only when A is prime. Options B and C would violate 3NF or 2NF.")

q(37, "db", "MCQ", 2, """Consider this schedule of transactions T1 and T2 (RX = Read(X), WX = Write(X)), in time order:

T1: RA → T2: RB → T2: WB → T1: RC → T2: RD → T1: WD → T2: WC → T1: WB → T1: Commit → T2: Commit

Which one of the following schedules is conflict equivalent to the above schedule?""",
  ["T2: RB, WB, RD → T1: RA, RC, WD, WB → T2: WC → T1: Commit → T2: Commit",
   "T1: RA, RC, WD, WB → T2: RB, WB, RD, WC → T1: Commit → T2: Commit",
   "T1: RA, RC, WD → T2: RB, WB, RD → T1: WB → T2: WC → T1: Commit → T2: Commit",
   "T2: RB, WB, RD, WC → T1: RA, RC, WD, WB, Commit → T2: Commit"], "A",
  """The conflicting pairs in the original, in order:
- T2's RB and WB come before T1's WB.
- T2's RD comes before T1's WD.
- T1's RC comes before T2's WC.

Only option A keeps all three orders. B and C put T1's WB or WD too early, and D puts WC before RC.""")

q(38, "cn", "MCQ", 2, """An organization requires a range of IP addresses to assign one to each of its 1500 computers. The ISP uses CIDR and serves requests from the available IP address space 202.61.0.0/17. The ISP wants to assign an address space that minimizes the number of routing entries in its router using route aggregation. Which of the following address spaces are potential candidates from which the ISP can allot any one to the organization?
I. 202.61.84.0/21
II. 202.61.104.0/21
III. 202.61.64.0/21
IV. 202.61.144.0/21""",
  ["I and II only", "II and III only", "III and IV only", "I and IV only"], "B",
  "1500 hosts need $2^{11} = 2048$ addresses, i.e. a /21 block. A /21 must start at a third octet that is a multiple of 8 and lie inside 202.61.0.0/17 (third octet 0–127). 104 and 64 qualify. 84 isn't a multiple of 8, and 144 is outside the /17.")

q(39, "dm", "MCQ", 2, "Which one of the following predicate formulae is NOT logically valid? Note that W is a predicate formula without any free occurrence of x.",
  [r"$\forall x(p(x) \vee W) \equiv \forall x\, p(x) \vee W$", r"$\exists x(p(x) \wedge W) \equiv \exists x\, p(x) \wedge W$",
   r"$\forall x(p(x) \to W) \equiv \forall x\, p(x) \to W$", r"$\exists x(p(x) \to W) \equiv \forall x\, p(x) \to W$"], "C",
  r"$\forall x(p(x) \to W)$ means \"if any $x$ has $p$, then $W$\", which is $\exists x\, p(x) \to W$, not $\forall x\, p(x) \to W$. The other three are standard valid equivalences.")

q(40, "algo", "MCQ", 2, r"""Let $G = (V, E)$ be a directed, weighted graph with weight function $w: E \to \mathbb{R}$. For some function $f: V \to \mathbb{R}$, for each edge $(u, v) \in E$, define $w'(u, v) = w(u, v) + f(u) - f(v)$.
Which one of the options completes this sentence so that it is TRUE? "The shortest paths in G under w are shortest paths under w′ too, _________".""",
  [r"for every $f: V \to \mathbb{R}$", r"if and only if $\forall u \in V$, $f(u)$ is positive", r"if and only if $\forall u \in V$, $f(u)$ is negative",
   "if and only if f(u) is the distance from s to u in the graph obtained by adding a new vertex s to G and edges of zero weight from s to every vertex of G"], "A",
  r"Along any path from $s$ to $t$, the $f$ terms telescope: $w'(\text{path}) = w(\text{path}) + f(s) - f(t)$. Every $s$–$t$ path shifts by the same constant, so the shortest paths stay shortest for any $f$. (This is the idea behind Johnson's algorithm.)")

q(41, "pds", "MCQ", 2, "In a balanced binary search tree with n elements, what is the worst case time complexity of reporting all elements in range [a, b]? Assume that the number of reported elements is k.",
  [r"$\Theta(\log n)$", r"$\Theta(\log n + k)$", r"$\Theta(k \log n)$", r"$\Theta(n \log k)$"], "B",
  r"Search for $a$ in $\Theta(\log n)$, then walk the tree in order, outputting the $k$ elements until passing $b$. That walk costs $O(k + \log n)$.")

q(42, "dm", "NAT", 2, "The number of permutations of the characters in LILAC so that no character appears in its original position, if the two L's are indistinguishable, is ______.",
  ans=[12, 12], exp="""The positions are 1 = L, 2 = I, 3 = L, 4 = A, 5 = C. The two L's can't use positions 1 or 3, so they take 2 of positions {2, 4, 5}:
- L's at {2, 4}: I, A, C fill {1, 3, 5} with C not at 5, giving 4 ways.
- L's at {2, 5}: they fill {1, 3, 4} with A not at 4, giving 4 ways.
- L's at {4, 5}: they fill {1, 2, 3} with I not at 2, giving 4 ways.

Total **12**.""")

q(43, "coa", "NAT", 2, "A non-pipelined processor operates at 2.5 GHz and takes 5 clock cycles to complete an instruction. It is converted into a 5-stage pipeline, which due to overheads runs at 2 GHz. In a given program, 30% are memory instructions, 60% are ALU instructions and the rest are branch instructions. 5% of the memory instructions cause stalls of 50 clock cycles each due to cache misses, and 50% of the branch instructions cause stalls of 2 cycles each. ALU instructions have no stalls. The speedup of the pipelined processor over the non-pipelined processor (round off to 2 decimal places) is ______.",
  ans=[2.15, 2.18], exp=r"""- Non-pipelined: $5 \times 0.4 = 2$ ns per instruction.
- Pipelined CPI $= 1 + 0.3 \times 0.05 \times 50 + 0.1 \times 0.5 \times 2 = 1 + 0.75 + 0.1 = 1.85$, so $1.85 \times 0.5 = 0.925$ ns.
- Speedup $= 2 / 0.925 \approx 2.16$.""")

q(44, "coa", "NAT", 2, "A processor has 64 registers and uses a 16-bit instruction format. It has two types of instructions: I-type and R-type. Each I-type instruction contains an opcode, a register name, and a 4-bit immediate value. Each R-type instruction contains an opcode and two register names. If there are 8 distinct I-type opcodes, then the maximum number of distinct R-type opcodes is ______.",
  ans=[14, 14], exp=r"""A register name takes 6 bits.
- I-type has 6 opcode bits, and each I-type opcode uses $2^{10}$ of the $2^{16}$ encodings: $8 \times 2^{10} = 2^{13}$.
- R-type leaves 4 opcode bits, and each R-type opcode uses $2^{12}$ encodings.
- Remaining: $(2^{16} - 2^{13}) / 2^{12} = 16 - 2 = 14$.""")

q(45, "em", "NAT", 2, r"For $n > 2$, let $a \in \{0,1\}^n$ be a non-zero vector. Suppose that $x$ is chosen uniformly at random from $\{0,1\}^n$. Then, the probability that $\sum_{i=1}^{n} a_i x_i$ is an odd number is ______.",
  ans=[0.5, 0.5], exp=r"Pick any $j$ with $a_j = 1$. Flipping $x_j$ flips the parity of the sum, which pairs up every odd-sum $x$ with an even-sum $x$. So exactly half are odd: **0.5**.")

q(46, "pds", "NAT", 2, """Consider the following C functions.
```c
int fun1(int n) {               int fun2(int n) {
  static int i = 0;               static int i = 0;
  if (n > 0) {                    if (n > 0) {
    ++i;                            i = i + fun1(n);
    fun1(n-1);                      fun2(n-1);
  }                               }
  return(i);                      return(i);
}                               }
```
The return value of fun2(5) is ______.""", ans=[55, 55],
  exp="""`fun1(n)` adds n to its static counter and returns the running total.
- fun2(5): fun1(5) returns 5, so i = 5.
- fun2(4): fun1 returns 9, so i = 14.
- fun2(3): fun1 returns 12, so i = 26.
- fun2(2): fun1 returns 14, so i = 40.
- fun2(1): fun1 returns 15, so i = 55.

Every call returns the shared static i, which is **55**.""")

q(47, "pds", "NAT", 2, "Consider the array representation of a binary min-heap containing 1023 elements. The minimum number of comparisons required to find the maximum in the heap is ______.",
  ans=[511, 511], exp="In a min-heap the maximum must be a leaf. 1023 nodes form a full tree with 512 leaves, and finding the largest of 512 values takes **511** comparisons.")

q(48, "pds", "NAT", 2, """Consider the following C functions.
```c
int tob(int b, int* arr) {        int pp(int a, int b) {
  int i;                            int arr[20];
  for (i=0; b>0; i++) {             int i, tot = 1, ex, len;
    if (b%2) arr[i]=1;              ex = a;
    else     arr[i]=0;              len = tob(b, arr);
    b = b/2;                        for (i=0; i<len; i++) {
  }                                   if (arr[i]==1)
  return(i);                            tot = tot * ex;
}                                     ex = ex * ex;
                                    }
                                    return(tot);
                                  }
```
The value returned by pp(3, 4) is ______.""", ans=[81, 81],
  exp=r"""`pp` computes $a^b$ by repeated squaring.
`tob(4)` stores the bits of 4, least significant first: [0, 0, 1], length 3.
`ex` goes 3 → 9 → 81, and only the third bit is 1, so `tot` $= 81 = 3^4$.""")

q(49, "algo", "NAT", 2, r"Consider a graph $G = (V, E)$, where $V = \{v_1, v_2, \dots, v_{100}\}$, $E = \{(v_i, v_j) \mid 1 \le i < j \le 100\}$, and the weight of edge $(v_i, v_j)$ is $|i - j|$. The weight of the minimum spanning tree of G is ______.",
  ans=[99, 99], exp=r"Every edge has weight at least 1, and the 99 edges $(v_i, v_{i+1})$ of weight 1 already form a spanning path. So the MST weight is **99**.")

q(50, "os", "NAT", 2, """Consider the following processes, all arriving at time 0, with CPU scheduling algorithms SJF and Round Robin (RR). For RR, assume the processes are scheduled in the order P1, P2, P3, P4.

| Process | P1 | P2 | P3 | P4 |
|---|---|---|---|---|
| Burst time (ms) | 8 | 7 | 2 | 4 |

If the time quantum for RR is 4 ms, the absolute value of the difference between the average turnaround times (in ms) of SJF and RR (round off to 2 decimal places) is ______.""", ans=[5.25, 5.25],
  exp=r"""- **SJF:** P3, P4, P2, P1 complete at 2, 6, 13, 21, so the average is $42/4 = 10.5$.
- **RR (q = 4):** P1 0–4, P2 4–8, P3 8–10, P4 10–14, P1 14–18, P2 18–21. Completions are P1 = 18, P2 = 21, P3 = 10, P4 = 14, so the average is $63/4 = 15.75$.

Difference $= 5.25$.""")

q(51, "toc", "NAT", 2, r"Consider the language $L = \{x \in \{a, b\}^* \mid$ number of a's in $x$ is divisible by 2 but not divisible by 3$\}$. The minimum number of states in a DFA that accepts L is ______.",
  ans=[6, 6], exp=r"Track the number of a's mod 6. Accept when the count mod 6 is 2 or 4 (even, not a multiple of 3). All 6 remainders are distinguishable, so **6** states.")

q(52, "dm", "NAT", 2, r"Graph G is obtained by adding vertex s to $K_{3,4}$ and making s adjacent to every vertex of $K_{3,4}$. The minimum number of colours required to edge-colour G is ______.",
  ans=[7, 7], exp="Vertex s has degree 7, so at least 7 colours are needed, since all its edges meet at s. 7 colours are also enough for this graph, so the answer is **7**.")

q(53, "os", "NAT", 2, "A paging system uses a 1-level page table residing in main memory and a TLB for address translation. Each main memory access takes 100 ns and TLB lookup takes 20 ns. Each page transfer to/from the disk takes 5000 ns. Assume that the TLB hit ratio is 95% and the page fault rate is 10%. For 20% of the total page faults, a dirty page has to be written back to disk before the required page is read in from disk. TLB update time is negligible. The average memory access time in ns (round off to 1 decimal place) is ______.",
  ans=[154.5, 155.5], exp=r"""- **TLB hit (95%):** 20 + 100.
- **TLB miss (5%):** 20 + 100 for the page table, then:
  - no page fault (90%): +100 for the data
  - page fault (10%): $5000 + 0.2 \times 5000 + 100 = 6100$

EMAT $= 20 + 0.95 \times 100 + 0.05 \times (100 + 0.9 \times 100 + 0.1 \times 6100) = 115 + 0.05 \times 800 = 155$ ns.""")

q(54, "db", "NAT", 2, "A database uses a B+ tree for file indexing, on a disk with block size 4 KB. The search key is 12 bytes and a tree/disk pointer is 8 bytes. The database has one million records, no part of the B+ tree or records is initially in main memory, and each record fits into one disk block. The minimum number of disk accesses required to retrieve any record in the database is ______.",
  ans=[4, 4], exp=r"""Node order $p$: $8p + 12(p - 1) \le 4096$, so $p = 205$.
$205^2 = 42025 < 10^6 \le 205^3$, so the tree needs 3 levels. Reading 3 index blocks plus 1 data block gives **4** accesses.""")

q(55, "cn", "NAT", 2, "Consider a TCP connection between a client and a server where the round trip time is 6 ms, the receiver advertised window is 50 KB, the slow-start threshold at the client is 32 KB, and the maximum segment size is 2 KB. The connection is established at time t = 0, and there are no timeouts or errors. The size of the congestion window (in KB) at time t + 60 ms after all acknowledgements are processed is ______.",
  ans=[44, 44], exp="""60 ms is 10 RTTs.
- **Slow start** doubles each RTT: 2, 4, 8, 16, 32 KB (reaching the threshold at 24 ms).
- **Congestion avoidance** then adds 1 MSS (2 KB) per RTT: 34, 36, 38, 40, 42, 44.

At 60 ms the window is **44 KB**, which is still under the 50 KB receiver window.""")
