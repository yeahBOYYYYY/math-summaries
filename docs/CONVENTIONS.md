# Conventions

The rules for writing line-by-line (lbl) math summaries. They exist so that every line, in every course, reads
as if it came from the same hand. Whether you are a person or an AI agent, **follow them literally**: when a rule
and your instinct disagree, the rule wins.

---

## 1. Philosophy

1. **Straight to the point.** Each line states one fact: a definition, a notation or a true statement.
   **No proofs, no examples, no motivation, no prose, no intuition.**
2. **One statement = one line (one paragraph).** A line may continue into a bullet list when the statement has
   several parts (axioms, equivalent conditions, cases). It never continues into a second paragraph.
3. **Uniform grammar.** Every statement uses the same skeleton (§3). The reader should be able to scan by
   pattern alone.
4. **Math in math, words in words.** Symbols go in math mode, and the words connecting them stay words. Inside
   set-builder conditions the formula already *is* math, so `\forall` and `\land` are fine there.
5. **One wording per idea.** Each connective, quantifier and term has exactly one form. Never vary the wording for
   style.

---

## 2. Anatomy of a line

```
<Title>: <statement>.
```

* **Title.** Follows the mandatory grammar of §2.1. Bold, in the current section color (§8), followed by a colon.
  The colon itself is *not* bold.
* **Statement.** Starts with a capital letter right after `: ` and ends with a period. If it continues into a
  bullet list, it ends **without** punctuation.
* **Bullets.** Each bullet starts with a capital letter and ends with a period. A bullet that names a property is
  written `<Property name>: <condition>.`, with a lowercase word after the colon:
  `Associativity: for all a,b,c∈G we have …`.

### 2.1 Title grammar (mandatory)

Every title has exactly this shape:

```
<Type> (<Name>[, <ABBR>]) [<Authors> <year>, <Authors> <year>, …]
```

* **`<Type>`** is required and comes from the closed list in §2.2.
* **`(<Name>)`** is written when the item has a name (§2.3), and otherwise left out.
* **`[<Attribution>]`** is written when the item is attributed to people (§2.4), and otherwise left out.
* The **whole title is bold** and in the section color.

| Valid title | |
|---|---|
| `Lemma` | type only |
| `Definition (Binary operations)` | name |
| `Definition (Finitely generated group, f.g.)` | name and abbreviation |
| `Claim [Ore 1951]` | attribution without a name |
| `Theorem [Lagrange 1771]` | eponymous, so the name is dropped (§2.3) |
| `Theorem (Sylow's first theorem) [Sylow 1872]` | eponymous, but the name says more |
| `Theorem [Jordan 1869, Hölder 1889]` | separate contributions |
| `Theorem (Central limit theorem, CLT) [De Moivre 1733, Laplace 1812]` | everything |

| Invalid title | Why |
|---|---|
| `Binary operations`, `Group`, `Lagrange's theorem` | no type |
| `Claim (Ore)` | a person is not a name: `Claim [Ore 1951]` |
| `Definition (f.g.)` | an abbreviation alone is not a name |

### 2.2 Type vocabulary (closed list)

| Type | Used for |
|---|---|
| **Definition** | Anything being defined |
| **Notation** | Introducing a symbol or abbreviation for something already defined |
| **Axiom** | An axiom |
| **Claim** | A general true statement, including a named law, formula, identity, inequality, principle, rule or paradox: `Claim (Inclusion-exclusion formula)` |
| **Lemma** | A lemma |
| **Corollary** | A corollary |
| **Theorem** | A theorem |
| **Conjecture** | A conjecture or hypothesis, open or independent |
| **Remark** | Meta-information, such as a convention in force from here on |
| **Algorithm** | A concrete algorithm |
| **Protocol** | A concrete, named protocol |
| **Problem** | A concrete computational or decision problem |

* **Never** use *Proposition*, *Fact*, *Observation*, *Note*, *Property*, *Hypothesis* or *Example* as a type.
* **Concept vs. concrete.** A line that defines a general notion ("approximation algorithm", "promise problem",
  "communication protocol", "initial value problem") is a **Definition**. Only a concrete algorithm, protocol or
  problem takes the matching type.
* **Generalizations.** A generalization of an earlier item takes that item's type, and its name says so:
  `Theorem (Generalization of the law of total probability)`. Never reuse the plain name of the original.

### 2.3 The name

* **Conventional.** Use the name under which the item would appear in an index. Keep the word *theorem*, *lemma*,
  *problem* and so on when it belongs to the name, even if it repeats the type:
  `Theorem (Second isomorphism theorem) [Noether 1927]`, `Problem (Maximum flow problem)`,
  `Axiom (Axiom of choice, AC)`.
* **Eponymous names.** If the name is **exactly** "<people>'s <type>" or "<people> <type>", and that type word
  **equals the title's type**, drop the parentheses: `Theorem [Lagrange 1771]`, `Lemma [Burnside 1897]`. The name
  **stays** in two cases:
  * It says anything more: `Theorem (Euler's rotation theorem) [Euler 1776]`.
  * Its type word differs from the title's type: `Corollary (Wilson's theorem) [Wilson 1770]`.
* **Sentence case.** Capitalize only the first word and proper nouns: `Definition (Normal subgroup)`,
  `Definition (Cayley graph)`.
* **No leading article.** `Definition (Dihedral group)`, not *(The dihedral group)*.
* **Synonyms** are separated by `/`, without spaces: `Definition (Abelian/commutative group)`. A synonym that is
  purely eponymous is dropped, since the brackets already say it.
* **Abbreviation.** After the name, separated by `, ` inside the same parentheses: `(Continuum hypothesis, CH)`.
* **Algorithms.** The name says what the algorithm does:
  `Algorithm (Prim's algorithm for finding a minimum spanning tree) [Prim 1957]`. An unnamed algorithm keeps the
  word: `Algorithm (Algorithm for finding an Euler cycle)`. A standard short name is enough: `Algorithm (BFS)`.
* **Formulas** are allowed in a name, and may be the whole name: `Definition ($p$-group)`,
  `Definition ($\text{Transducer}$)`.

### 2.4 The attribution `[…]`

* **Required for:**
  * a **result** (Theorem, Lemma, Claim, Corollary, Conjecture, Axiom, Algorithm or Protocol) **named after people**;
  * a **well-known named result with an established attribution**, even if its name has no person in it:
    `Theorem (Second isomorphism theorem) [Noether 1927]`.
* **Not used for:**
  * definitions and notations of eponymous objects (Cayley graph, Klein group, Schläfli symbol), where the person
    is part of the object's name;
  * results without an established originator (the class equation, orbit-stabilizer). **Never invent an
    attribution.**
* **Names.** Surnames only, in their standard spelling with diacritics: Hölder, Erdős, Schläfli. A name may be a
  formula if a macro defines it.
* **Co-authors** of one work are joined by hyphens, without spaces: `[Erdős-Turán 1968]`.
* **Separate contributions** (independent or later) are separated by `, `, in chronological order:
  `[Jordan 1869, Hölder 1889]`.
* **Year.** One space after the names, then the year of first publication. Nothing else goes inside the brackets.
* **Uncertain year.** Give the best estimate and show the uncertainty in the year itself: unknown digits as `?`
  (`[Gauss 18??]`, `[Cantor 187?]`) or a range (`[Gauss 1799-1801]`).
* **Before the common era.** Add ` BC`: `[Archimedes 2?? BC]`.

---

## 3. The sentence skeleton

Every statement is **hypotheses, then conclusion**:

```
Let <obj₁> be <kind₁>, let <obj₂> be <kind₂> and let <obj₃> be <kind₃>, then <conclusion>.
```

### 3.1 Hypotheses

| Form | Use |
|---|---|
| `Let x be a/an <kind>` | one object |
| `Let x,y be <kinds>` | several objects of one kind |
| `Let x∈A` | membership (**no** "be") |
| `let x` | an object without a kind |
| `and let …` | the last clause |
| `define X by Y` / `and define X by Y` | an auxiliary object among the hypotheses |
| `Define X by Y` | the same, when it opens the statement |
| `denote by X the Y` | a local symbol |
| `assume that P` / `Assume that P` | an assumption / one that opens the statement |

* The first clause starts with a capital **Let**, and every following clause with a lowercase **let**.
* Clauses are separated by **commas**. The last one is joined by **and let**, with **no** comma before it:
  `Let G be a group, let H≤G and let g∈G, then …`
* An adjective follows its object: `let H≤G be normal`, `let n,m∈ℕ be coprime`.

### 3.2 The conclusion

| Form | Use |
|---|---|
| `…, then <conclusion>` | the default; the comma is mandatory |
| `…, we have <conclusion>` | a conclusion stated directly, after a quantified hypothesis |
| `…, the following are equivalent` | equivalent conditions, followed by bullets |
| `exactly one of the following holds` | exclusive cases, followed by bullets |
| `one of the following holds` | cases, followed by bullets |

* Never use *so*, *hence*, *therefore* or *we get*, and never leave the conclusion unmarked.
* **Definitions under hypotheses.** The defined object follows **then** directly, with no "is" or "we define":
  * `Definition (Binary operations): Let A be a set, then A×A→A.`
  * `Definition (Right coset): Let G be a group, let H≤G and let g∈G, then H*g.`
  * `Definition (Isomorphism): Let G,H be groups, then an invertible homomorphism φ:G→H.`
* **Definitions without hypotheses** start with a capital indefinite article:
  `Definition (Simple group): A group G such that for all H⊴G we have H∈{{e},G}.`

### 3.3 Restrictions and relative clauses

| Phrase | Use |
|---|---|
| **such that** | the condition that selects the object |
| **satisfying** | a property or list of properties of the object |
| **satisfying that** | the same, followed by a full clause |
| **where** | an extra hypothesis attached to an object already introduced |
| **defined by** | the formula of a function or relation |
| **acting on `X`** | group actions |
| **equipped with** | added structure |
| **with** (as a predicate: **has**) | possession: `a polygon with n vertices`, `G has a composition series` |
| **of order `p`**, **of index `p`** | numeric attributes |

These are not interchangeable. Never write *s.t.* or *for which*.

### 3.4 Quantifiers and connectives

| Phrase | Use |
|---|---|
| **for all `x` we have `P`** | `P` is a formula |
| **for all `x` we have that `P`** | `P` is a clause with a verb |
| **`P` for all `x`** | postfix quantifier |
| **and for all `y`** | a second quantifier |
| **for every** *noun* / *adjective* `x` | quantifying over a noun (`for every group H`), or over a variable preceded by an adjective (`for every compact K⊆G`) |
| **there exists** / **there exist** | one / several; a further one is joined by **and there exists** |
| **there exists a unique** / **there exist unique** | unique existence |
| **there does not exist** / **there do not exist** | non-existence |
| **it does not hold that `P`** | negating a clause |
| **and**, **or**, **but**, **but rather** | connectives |
| **if `P`, then `Q`** | implication in prose |
| **is** / **is not** | always written, never implied |

* Before a bare variable write **for all**, never *for every*, *for each* or a `∀` in prose.
* Assert with **we have**, never *it is true that* or *one has*. *Holds* appears only in the fixed phrases above.
* Three or more stacked quantifiers are separated like "let" clauses:
  `For all μ,λ∈ℝ, for all x∈X and for all y,z∈Y we have …`

### 3.5 Equivalences and implications

Each side is parenthesized, with prose inside the parentheses:

```
then (φ is a homomorphism)⟺(for all a,b∈G we have φ(ab⁻¹)=φ(a)φ(b)⁻¹).
```

* The parentheses are text, the arrow is a separate formula, and there are no spaces around it.
* An equivalence between two formulas may be written as one formula.

### 3.6 Predicates

A predicate always has its verb: `then G is abelian`, `then A_n is simple and not abelian`. Plural subjects take
**are**: `(H,G are abelian)`.

---

## 4. Words inside formulas (`\text{…}`)

Words in a set-builder condition form a full predicate with **is** or **is a(n)**. Index conditions stay terse.

| Place | Example |
|---|---|
| Set-builder | `\left\{ f:X\to X\mid f\text{ is invertible}\right\}` |
| Set-builder | `\left\{ H\le G\mid H\text{ is a Sylow }p\text{-subgroup of }G\right\}` |
| Index | `\substack{M\le G\\ M\text{ maximal}}` |
| Case | `\text{else}` |

---

## 5. Abbreviations

* Write terms out in full: *linearly independent*, *vector space*, *the following are equivalent*,
  *without loss of generality*.
* An abbreviation may be used only **after a title introduces it**: `Definition (Finitely generated group, f.g.)`,
  and from there on `G is f.g.`
* In prose, *iff* is allowed. Between formulas or parenthesized statements, use ⟺ (§3.5).

---

## 6. Punctuation and typography

* Every statement ends with **one** period. If it ends with an abbreviation (`f.g.`), don't add a second one.
* Punctuation goes **outside** the formula: `…, then $G\le G$.`
* Commas go between "let" clauses, between three or more stacked quantifiers and before the conclusion. Never put a
  comma before *such that*, *where*, *satisfying*, or a single *for all*.
* Indexed ranges are written `G_{0}\ldots G_{n}`, not `G_0,\dots,G_n`.
* American spelling: *normalizer*, *centralizer*, *color*.
* Hyphenate compound modifiers the standard way: *torsion-free*, *non-abelian*, *orientation-preserving*,
  *$p$-group*, *self-loop*.
* People joined in one name take a plain hyphen, never an en-dash: *Erdős-Turán*, *Jordan-Hölder*.

---

## 7. Mathematics

* Use the shared macros of `src/macros.lyx` (`\bbn`, `\bbf`, `\gl`, `\ord`, …). Don't redefine them.
* Delimiters are written `\left( … \right)`.

---

## 8. LyX layout

* One `Standard` paragraph per statement. Lists use `Itemize`, or `Enumerate` when the numbers matter.
* A title is written as:
  ```
  \series bold
  \color <section color>
  <Title>
  \series default
  \color inherit
  :
  ```
* **Colors** (black, blue, red, green, magenta, purple, brown, orange, teal) rotate **by section**, not by type.
  Every title in a section uses that section's color.
* A grayed-out comment (§11) is a `Note Greyedout` inset holding one `Plain Layout` paragraph:
  ```
  . 
  \begin_inset Note Greyedout
  status open

  \begin_layout Plain Layout
  open conjecture
  \end_layout

  \end_inset
  ```
* Document settings: `\language english`, the default (Latin Modern) roman font, XeTeX export (`pdf4`), and the
  macros included as `../../macros.lyx`.

---

## 9. Worked examples

```
Claim: Let L∈ℝ and let a be a sequence satisfying lim aₙ=L, then a is bounded.

Theorem [Lagrange 1771]: Let G be a finite group and let H≤G, then ord(H)|ord(G).

Conjecture: P≠NP. open conjecture            ← "open conjecture" is a grayed-out comment

Definition (Group): Let G be a set and let * be a binary operation, then (G,*) such that there exists e∈G satisfying
  • Associativity: for all a,b,c∈G we have a*(b*c)=(a*b)*c.
  • Identity element: for all a∈G we have a*e=e*a=a.
  • Inverse element: for all a∈G there exists b∈G such that a*b=e=b*a.

Definition (Bounded set): A set A⊆ℝ such that A is bounded above and A is bounded below.

Corollary: Let p∈ℙ and let G be a finite group where ord(G)=p, then G is cyclic.

Claim: Let G be a group and let H≤G, the following are equivalent
  • For all g∈G we have gH=Hg.
  • For all g∈G we have gHg⁻¹=H.

Definition (Product group): Let G,H be groups, define (g,h)·(g',h')=(gg',hh') for all g,g'∈G and for all h,h'∈H, then (G×H,·).
```

---

## 10. Terminology

* Use the standard English term, and use the **same** term in every course.
* Never introduce a synonym for a term that is already in use.
* Every name must be the **correct, standard English name** of the thing it names.

---

## 11. Grayed-out comments

A line may end with a short **comment in gray**: the status of the statement, not part of it.

* **Mechanism.** Always a `Note Greyedout` inset (§8). Never colored text, never parentheses.
* **Position.** At the very end of the line or bullet, after the final period and one space. Nothing follows it.
* **Form.** Lowercase first letter, **no** final period. Several comments on one line are joined by `, `.
* **Wording.** Only these phrases. Add a new one here before using it:

| Phrase | Meaning |
|---|---|
| open conjecture | neither proved nor disproved |
| open question | the answer is unknown |
| not proved in the course | true, stated without proof |
| requires `X` | depends on the axiom or assumption `X` |
| this is not a claim | looks like a claim, but isn't one |
| satisfies `X` / does not satisfy `X` | whether the object has the property `X` |
| intuitively `X` | an informal reading of the line |
