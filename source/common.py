"""Helpers for writing official GATE CSE PYQs into the app's format."""
L = "ABCD"
SUBJ = {
    "ga": "General Aptitude", "pds": "Programming & DS", "algo": "Algorithms",
    "toc": "Theory of Computation", "cd": "Compiler Design", "os": "Operating Systems",
    "db": "Databases", "cn": "Computer Networks", "coa": "Computer Organization",
    "dl": "Digital Logic", "dm": "Discrete Mathematics", "em": "Engineering Mathematics",
}


def make(year, tag=None):
    out = []
    tag = tag or str(year)

    def q(n, subj, typ, marks, text, opts=None, ans=None, exp="", alt=None):
        d = dict(id=f"{tag.replace(' ', '').lower()}-q{n}", year=tag, qno=n,
                 subject=SUBJ[subj], type=typ, marks=marks, q=text.strip(), exp=exp.strip())
        if typ == "NAT":
            if isinstance(ans[0], (list, tuple)):
                d["answer"] = [list(r) for r in ans]
            else:
                d["answer"] = list(ans)
        else:
            assert opts and len(opts) == 4, (tag, n)
            d["options"] = opts
            idx = [L.index(c.strip()) for c in ans.split(",")]
            d["answer"] = idx if typ == "MSQ" else idx[0]
            if alt:
                d["alt"] = [[L.index(c.strip()) for c in a.split(",")] for a in alt]
        out.append(d)
    return out, q
