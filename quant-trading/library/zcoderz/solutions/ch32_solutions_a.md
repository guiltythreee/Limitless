# Chapter 32: Advanced Numerical Infrastructure - Solutions
**📋 [← Back to Chapter 32](../chapters/ch32_advanced_numerical_infrastructure.md) | [Desk Solutions (11–20) →](ch32_solutions_b.md) | [Deep Dive Solutions (15–20) →](ch32_solutions_c.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

<a id="exercise-32-1"></a>
## Exercise 32.1: Thomas Algorithm Stability Analysis

### Setup and Context

**Senior Quant:** Alright, grab some coffee—we need to talk about Thomas algorithm. I know, I know, you're thinking "why are we discussing linear algebra when I want to price exotics?" But trust me, this is the foundation that separates quants who write toy models from those who build production systems.

**Junior Quant:** Is this really that important? Can't I just use `np.linalg.solve()`?

**Senior Quant:** *[laughs]* Sure, you *could*. And your PDE pricer will take 100× longer than it should. Look, when you're pricing options using the Crank-Nicolson method, every time step requires solving a tridiagonal system. If you've got 100 space points and 1000 time steps, that's 1000 linear solves. The Thomas algorithm does this in O(n) operations—that's 100 operations per solve. A generic LU decomposition? That's O(n³)—1,000,000 operations. You do the math.

**Junior Quant:** Oh. So it's about speed?

**Senior Quant:** Speed, yes, but also stability. And that's what we're going to dig into. The Thomas algorithm is just a specialized LU decomposition that exploits the tridiagonal structure. But it can blow up spectacularly if your matrix isn't well-conditioned. Let me show you how to avoid those landmines.

<a id="exercise-32-1-a"></a>
### Part (a): Diagonal Dominance Condition

**Senior Quant:** Let's start with the fundamental stability condition. Imagine our tridiagonal matrix looks like this:

```
Row 1:  b₁   c₁    ·    ·    ·
Row 2:  a₂   b₂   c₂    ·    ·
Row 3:   ·   a₃   b₃   c₃    ·
Row 4:   ·    ·   a₄   b₄   c₄
Row 5:   ·    ·    ·   a₅   b₅
```

Legend: `b_i` = main diagonal, `c_i` = upper diagonal (above `b_i`), `a_i` = lower diagonal (below `b_i`); `·` = zero entry.

**Junior Quant:** So we have three diagonals: lower a_i, main b_i, and upper c_i.

**Senior Quant:** Exactly. A useful sufficient condition for numerically stable elimination is **strict diagonal dominance** (it is not necessary):

$$
|b_i| \gt |a_i| + |c_i|   \text{for all } i
$$

Think of it this way: the main diagonal has to be "stronger" than its neighbors. If the diagonal element is wimpy compared to the off-diagonals, rounding errors can amplify during the forward elimination. In practice for Crank–Nicolson (unconditionally stable for linear parabolic PDEs), you mainly need to avoid tiny pivots (near-zero modified diagonals) rather than enforce strict dominance everywhere.

**Junior Quant:** How does this relate to Black-Scholes?

**Senior Quant:** Great question! When you discretize Black-Scholes using Crank-Nicolson, you get:

$$
(I - \tfrac{1}{2}\Delta t \mathcal{L}) V^{n+1} = (I + \tfrac{1}{2}\Delta t \mathcal{L}) V^n
$$

where $\mathcal{L}$ is the Black-Scholes operator (with continuous dividend yield q). Let me break down what $\mathcal{L}$ actually looks like:

$$
\mathcal{L}V = \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + (r-q)S \frac{\partial V}{\partial S} - rV
$$

That's your diffusion (second derivative), convection (first derivative), and discount rate terms.

**Senior Quant:** Now let me show you where the tridiagonal structure comes from. When we discretize on a grid with spacing Δ S, we approximate derivatives using finite differences:

**Step 1: Second derivative (diffusion term)**

$$
\frac{\partial^2 V}{\partial S^2}\bigg|_{S_i} \approx \frac{V_{i+1} - 2V_i + V_{i-1}}{(\Delta S)^2}
$$

This couples node i to its neighbors i-1 and i+1. That's why we get a tridiagonal matrix!

**Step 2: First derivative (convection term)**  
Using central differencing:

$$
\frac{\partial V}{\partial S}\bigg|_{S_i} \approx \frac{V_{i+1} - V_{i-1}}{2\Delta S}
$$

**Step 3: Plug these into the Crank-Nicolson scheme**

For the implicit side $A = I - \frac{1}{2}\Delta t \mathcal{L}$, the matrix entries become:

$$
\boxed{a_i = -\frac{\Delta t}{4}\left(\frac{\sigma^2 S_i^2}{(\Delta S)^2} - \frac{(r-q)S_i}{\Delta S}\right)}
$$

$$
\boxed{b_i = 1 + \frac{\Delta t}{2}\left(\frac{\sigma^2 S_i^2}{(\Delta S)^2} + r\right)}
$$

$$
\boxed{c_i = -\frac{\Delta t}{4}\left(\frac{\sigma^2 S_i^2}{(\Delta S)^2} + \frac{(r-q)S_i}{\Delta S}\right)}
$$

**Junior Quant:** Whoa, that's a lot of terms. How do I know if diagonal dominance holds?

**Senior Quant:** Look at b_i. See that "1" at the front? That's your friend—it came from the identity matrix I. As long as your time step Δ t is reasonable, that 1 dominates everything else. Note: Crank–Nicolson is unconditionally stable for linear parabolic PDEs; the checks below are practical heuristics to maintain diagonal dominance, conditioning, and accuracy.

**Diagonal Dominance Checklist:**

1. **Small time steps win**: Keep Δ t small enough that $1 + \frac{\Delta t}{2}r$ stays bigger than the diffusion and convection terms. 

2. **Watch the Péclet number**: This measures convection vs diffusion (scheme-dependent):
	   $\mathrm{Pe}_ i = \frac{2  |(r-q)| \Delta S}{\sigma^2 S_ i}$ (uniform-$S$ grid; for log-$S$ use $\Delta x$).
	   
	   For central differencing, a rough guideline is $\mathrm{Pe}_ i \lesssim 2$. If convection dominates (high drift, low vol), refine the grid or use upwind differencing.

3. **Conditioning/accuracy heuristic** (conservative):
	   $\Delta t \lesssim \frac{(\Delta S)^2}{\sigma^2 S_ {\max}^2}$

**Practical Example:**
- $\sigma = 0.25$, r = 0.03, Δ t = 0.01 year (≈ 2.5 trading days)
- S_max = 200, n = 100 grid points → Δ S = 2
- Check: $\Delta t / (\Delta S)^2 \cdot \sigma^2 S_{\max}^2 = 0.01 / 4 \cdot 0.0625 \cdot 40000 = 6.25$ ✗ (should be ≲ 1)

**Junior Quant:** Wait, that's still quite large! What went wrong?

**Senior Quant:** *[grins]* You just learned why vanilla grids fail. Use a log-grid instead: $\Delta x = \Delta \log S$ makes the coefficients uniform. But that's a story for another day. For now, with typical parameters and n = 100, you're usually fine.

<a id="exercise-32-1-b"></a>
### Part (b): Modified Diagonal Drops to 10^-8

**Junior Quant:** *[runs code]* Uh oh... I'm getting weird option prices. Some are negative!

**Senior Quant:** Let me guess—you didn't monitor the pivots during forward elimination. Pull up your diagnostic output. What's the minimum modified diagonal?

**Junior Quant:** Says here... $b'_{50} = 1.2 \times 10^{-8}$. Is that bad?

**Senior Quant:** *Bad?* That's catastrophic. Let me explain what's happening inside Thomas algorithm.

**The Thomas Algorithm Breakdown:**

Remember, Thomas algorithm has two phases:

**Phase 1: Forward Elimination**
```python
# Start with original diagonals: a_i (lower), b_i (main), c_i (upper)
b_prime = np.zeros(n)
b_prime[0] = b[0]
c_prime = np.zeros(n-1)
c_prime[0] = c[0] / b[0]

for i in range(1, n):
    # Modified diagonal = original diagonal - (interaction from previous row)
    b_prime[i] = b[i] - a[i] * c_prime[i-1]
    #                    ^^^^^^^^^^^^^^^^^
    #                    Elimination step using c_prime for consistency
    if i < n-1:
        c_prime[i] = c[i] / b_prime[i]
```

**Phase 2: Back Substitution**
```python
# After the forward sweep computed c_prime and d_prime:
x[-1] = d_prime[-1]
for i in range(n-2, -1, -1):
    x[i] = d_prime[i] - c_prime[i] * x[i+1]
```

**Junior Quant:** Oh no! If b'_50 = 10^-8, then I'm dividing by 10^-8...

**Senior Quant:** Exactly. That amplifies rounding errors by a factor of 10^8. Your solution is 99% noise. This happens when diagonal dominance breaks down—your matrix is nearly singular at node 50.

**The Two Most Common Causes:**

**1. Discretization Parameters (60% of cases I've seen):**

```python
# Bad: Time step too large
dt = 0.1  # 1/10 of a year for volatile stock
# The implicit term (I - 0.5*dt*L) gets too far from identity matrix

# Fix: Cut time step
dt = 0.01  # 1/100 of a year - much more stable
```

The heuristic is:

$$
\Delta t \leq \frac{(\Delta S)^2}{2\sigma^2 S_{\max}^2}
$$

**2. Boundary Conditions (40% of cases—the silent killer):**

```python
# Bad: Sloppy boundary at S_max
def apply_boundary_bad(V, S_max, K, r, t):
    # Linear extrapolation - seems innocent!
    V[-1] = 2*V[-2] - V[-3]  
    # But this can inject non-physical values that poison the interior

# Good: Exact analytical boundary
def apply_boundary_good(V, S_max, K, r, t):
    # For a call: V(S_max, t) ≈ S_max - K*exp(-r*(T-t))
    V[-1] = S_max - K * np.exp(-r * (T - t))
    # For a put: V(0, t) = K*exp(-r*(T-t))
    V[0] = K * np.exp(-r * (T - t))
```

**Junior Quant:** So what should I actually do when I see b'_50 = 10^-8?

**Senior Quant:** Follow this debug protocol:

```python
import numpy as np

def thomas_solve_with_diagnostics(a, b, c, d):
    """
    Solves tridiagonal system Ax = d with stability monitoring.
    
    Parameters:
    -----------
    a : lower diagonal (n-1 elements, a[0] unused)
    b : main diagonal (n elements)
    c : upper diagonal (n-1 elements, c[n-1] unused)
    d : right-hand side (n elements)
    
    Returns:
    --------
    x : solution vector
    diagnostics : dict with stability metrics
    """
    n = len(b)
    c_prime = np.zeros(n-1)
    d_prime = np.zeros(n)
    x = np.zeros(n)
    
    # Forward sweep with monitoring
    c_prime[0] = c[0] / b[0]
    d_prime[0] = d[0] / b[0]
    b_prime = np.zeros(n)
    b_prime[0] = b[0]
    # Guard the first pivot as well
    if abs(b_prime[0]) < 1e-10:
        raise ValueError(
            f"Near-singular pivot at i=0: b'[0] = {b_prime[0]:.2e}\n"
            f"Suggestions:\n"
            f"  1. Reduce time step Δt\n"
            f"  2. Check boundary conditions\n"
            f"  3. Verify diagonal dominance: |b_i| > |a_i| + |c_i|"
        )
    
    for i in range(1, n):
        # Compute modified diagonal
        b_prime[i] = b[i] - a[i] * c_prime[i-1]
        
        # CRITICAL: Check for near-singularity
        if abs(b_prime[i]) < 1e-10:
            raise ValueError(
                f"Near-singular pivot at i={i}: b'[{i}] = {b_prime[i]:.2e}\n"
                f"Suggestions:\n"
                f"  1. Reduce time step Δt\n"
                f"  2. Check boundary conditions\n"
                f"  3. Verify diagonal dominance: |b_i| > |a_i| + |c_i|"
            )
        
        if i < n-1:
            c_prime[i] = c[i] / b_prime[i]
        d_prime[i] = (d[i] - a[i] * d_prime[i-1]) / b_prime[i]
    
    # Back substitution
    x[-1] = d_prime[-1]
    for i in range(n-2, -1, -1):
        x[i] = d_prime[i] - c_prime[i] * x[i+1]
    
    # Compute diagnostics
    diagnostics = {
        'min_pivot': np.min(np.abs(b_prime)),
        'pivot_index': np.argmin(np.abs(b_prime)),
        'condition_estimate': np.max(np.abs(b_prime)) / np.min(np.abs(b_prime))
    }
    
    return x, diagnostics
```

**Junior Quant:** That's really helpful! So I should always monitor pivots?

**Senior Quant:** In production, *always*. I've seen desks lose money because someone's PDE pricer silently failed when vol spiked to 60%. The prices looked plausible but were garbage. Don't be that guy.

<a id="exercise-32-1-c"></a>
### Part (c): Thomas vs General LU and 2D Extensions

**Junior Quant:** Okay, I get that Thomas is fast for 1D. But how much faster are we talking?

**Senior Quant:** Let me show you the operation count. Imagine n = 100 grid points.

**Generic LU Decomposition (what `np.linalg.solve` does):**

```python
# For an n×n dense matrix:
# - LU decomposition: ~(2/3)n³ operations
# - Forward substitution: ~n²/2 operations  
# - Back substitution: ~n²/2 operations
# Total: O(n³)

n = 100
ops_LU = (2/3) * n**3  # ≈ 666,667 operations
```

**Thomas Algorithm (exploiting tridiagonal structure):**

```python
# Only 3 non-zeros per row!
# - Forward sweep: 5 operations × n rows
# - Back substitution: 2 operations × n rows
# Total: O(n)

ops_Thomas = 7 * n  # ≈ 700 operations
speedup = ops_LU / ops_Thomas  # ≈ 950× faster!
```

**Junior Quant:** Holy... that's almost 1000× faster!

**Senior Quant:** And it gets better. The memory footprint: Thomas uses 3n storage (three diagonals), while LU uses n^2 storage. For n = 1000, that's 24 KB vs 8 MB.

**Junior Quant:** So we should always use Thomas, right?

**Senior Quant:** *[holds up hand]* Not so fast. Thomas only works for tridiagonal systems. Let me show you where it breaks down.

**The 2D Problem: Basket Options**

Imagine you're pricing a basket option on two stocks S_1 and S_2. The PDE is:

$$
\frac{\partial V}{\partial t} + \frac{1}{2}\sigma_1^2 S_1^2 \frac{\partial^2 V}{\partial S_1^2} + \frac{1}{2}\sigma_2^2 S_2^2 \frac{\partial^2 V}{\partial S_2^2} + \rho \sigma_1 \sigma_2 S_1 S_2 \frac{\partial^2 V}{\partial S_1 \partial S_2} + \cdots = 0
$$

That cross-derivative term $\frac{\partial^2 V}{\partial S_1 \partial S_2}$ is the killer—it couples points that aren't neighbors in a 1D sense.

**Visualize the 2D grid:**
```
(i-1,j+1) ·  (i,j+1)  ·  (i+1,j+1)
              |
(i-1,j) -- (i,j) -- (i+1,j)
              |
(i-1,j-1) ·  (i,j-1)  ·  (i+1,j-1)
```

Cardinal neighbors `(i±1, j)`, `(i, j±1)` are coupled by the 5-point Laplacian (solid bars). With a cross-derivative $\partial^2/\partial S_1\partial S_2$, the four diagonal neighbors `(i±1, j±1)` (shown with `·`) also appear in the stencil — that's the 8-neighbor count for the full 9-point stencil. If you flatten this to a vector:

$$
\vec{V} = [V_{0,0}, V_{1,0}, \ldots, V_{n_1,0}, V_{0,1}, V_{1,1}, \ldots]
$$

The matrix is **sparse** but not tridiagonal! It's **block tridiagonal**:

```
[B  C                 ]
[A  B  C              ]
[   A  B  C           ]
[      A  B  C        ]
[         ...         ]
```

where each block A, B, C is itself $n_1 \times n_1$. Thomas algorithm can't handle this directly.

**Solutions for 2D:**

**Option 1: ADI (Alternating Direction Implicit)** ← Most common

```python
def adi_step(V, dt, sigma1, sigma2, rho):
    """
    ADI splits 2D problem into two 1D sweeps.
    Each sweep IS tridiagonal → use Thomas!
    """
    # Sweep 1: Implicit in S1, explicit in S2
    # For each j (fixed S2), solve tridiagonal system in i (S1 direction)
    for j in range(n2):
        a, b, c, rhs = build_tridiagonal_S1(V[:,j], j, dt/2)
        V[:,j] = thomas_solve(a, b, c, rhs)
    
    # Sweep 2: Implicit in S2, explicit in S1  
    # For each i (fixed S1), solve tridiagonal system in j (S2 direction)
    for i in range(n1):
        a, b, c, rhs = build_tridiagonal_S2(V[i,:], i, dt/2)
        V[i,:] = thomas_solve(a, b, c, rhs)
    
    return V
```

**Junior Quant:** So we get to use Thomas algorithm after all!

**Senior Quant:** Exactly. ADI is clever: it splits the 2D operator into two 1D operators that you solve alternately. Each 1D solve is tridiagonal. You do n_1 + n_2 Thomas solves per time step instead of one big $(n_1 \cdot n_2) \times (n_1 \cdot n_2)$ system.

**Complexity:**
- ADI with Thomas: two 1D sweeps per time step (n_2 tridiagonal solves of size n_1, then n_1 of size n_2) $\Rightarrow O(n_1 n_2)$ per step.
- Avoid forming a single monolithic 2D system; sparse direct solves are far costlier and unnecessary here.

**Option 2: Iterative Solvers (BiCGSTAB/GMRES)**

For complex geometries or high dimensions, use iterative methods:

```python
from scipy.sparse.linalg import spsolve, bicgstab
from scipy.sparse import csr_matrix

# Build sparse matrix (only store non-zeros)
A = build_sparse_2d_matrix(n1, n2, sigma1, sigma2, rho)  # ~5n² non-zeros
rhs = build_rhs(V_old)

# Solve iteratively
V_new, info = bicgstab(A, rhs, tol=1e-10, maxiter=1000)
```

**Option 3: Multigrid** ← For experts

Optimal $O(n \log n)$ but requires substantial implementation effort.

---
## Quick Navigation

Jump to exercise:
- [Exercise 32.1: Thomas Algorithm Stability Analysis](#exercise-32-1)
- [Exercise a: Diagonal Dominance Condition](#exercise-32-1-a)
- [Exercise b: Modified Diagonal Drops to 10^-8](#exercise-32-1-b)
- [Exercise c: Thomas vs General LU and 2D Extensions](#exercise-32-1-c)
- [Exercise 32.2: Preconditioning Choice for PDE Systems](#exercise-32-2)
- [Exercise a: Memory Overhead Estimates](#exercise-32-2-a)
- [Exercise b: Was Preconditioning Worth It?](#exercise-32-2-b)
- [Exercise c: Non-Symmetric System → Solver Choice](#exercise-32-2-c)
- [Exercise 32.3: Floating-Point Stability in Greeks Computation](#exercise-32-3)
- [Exercise a: Catastrophic Cancellation in d_1](#exercise-32-3-a)
- [Exercise b: Stable Reformulation](#exercise-32-3-b)
- [Exercise c: Kahan Summation for Monte Carlo](#exercise-32-3-c)
- [Exercise 32.4: Discrete Dynamic Programming Policy Extraction](#exercise-32-4)
- [Exercise a: Bellman Recursion at Period 2](#exercise-32-4-a)
- [Exercise b: Period 1 with Q_1 = 10](#exercise-32-4-b)
- [Exercise c: Economic Intuition for Cost Structure](#exercise-32-4-c)
- [Exercise 32.5: GEV vs GPD Modeling Choice](#exercise-32-5)
- [Exercise a: GEV vs GPD—Conceptual Differences](#exercise-32-5-a)
- [Exercise b: Parameter Estimate and Tail Heaviness](#exercise-32-5-b)
- [Exercise c: Threshold Selection—Bias vs Variance](#exercise-32-5-c)
- [Exercise 32.6: Almgren–Chriss Urgency Parameter Calibration](#exercise-32-6)
- [Exercise a: Computing κ and Half-Life](#exercise-32-6-a)
- [Exercise b: Volatility Spike—Recomputing κ](#exercise-32-6-b)
- [Exercise c: Risk Aversion Intuition—Correcting the Misconception](#exercise-32-6-c)
- [Exercise 32.7: HJB Equation and Verification Theorem](#exercise-32-7)
- [Exercise a: Writing the HJB Equation](#exercise-32-7-a)
- [Exercise b: Verification of the Candidate Solution](#exercise-32-7-b)
- [Exercise c: Sharpe Ratio Effect and Limiting Behavior](#exercise-32-7-c)
- [Exercise 32.8: Tail Dependence vs Linear Correlation](#exercise-32-8)
- [Exercise a: Gaussian Copula Tail Dependence](#exercise-32-8-a)
- [Exercise b: t-Copula Tail Dependence](#exercise-32-8-b)
- [Exercise c: Non-Technical Memo to Risk Manager](#exercise-32-8-c)
- [Exercise 32.9: Carr–Madan Damping Parameter Selection](#exercise-32-9)
- [Exercise a: Convergence Condition for α > 0](#exercise-32-9-a)
- [Exercise b: Damping Error Amplification](#exercise-32-9-b)
- [Exercise c: Damping Sign Flip for Puts](#exercise-32-9-c)
- [Exercise 32.10: COS Method Truncation Range](#exercise-32-10)
- [Exercise a: Truncation Range Selection](#exercise-32-10-a)
- [Exercise b: Error Reduction from Doubling N](#exercise-32-10-b)
- [Exercise c: COS vs FFT Efficiency](#exercise-32-10-c)

---



**Key Takeaways for Your Trading Desk:**

| Dimension | Method | Complexity | Use Case |
|-----------|--------|-----------|----------|
| 1D | Thomas | O(n) | Vanilla options, single underlying |
| 2D | ADI | per step O(n_1 n_2) | Basket, correlation products |
| 2D | BiCGSTAB | O(kn^2) | Complex boundaries, irregular grids |
| 3D+ | Multigrid / Monte Carlo | varies | High-dim problems → usually switch to MC |

**Production wisdom:**
1. **Always validate**: Compute residual $\\|Ax - b\\|/\\|b\\|$ after solving. Should be < 10^-8.
2. **Monitor pivots**: Flag any |b'_i| < 10^-10.
3. **Know when to switch**: Above 3-4 dimensions, PDE methods become impractical. Use Monte Carlo.
4. **Profile your code**: Measure wall-clock time, not just operation counts. Cache efficiency matters.

---

<a id="exercise-32-2"></a>
## Exercise 32.2: Preconditioning Choice for PDE Systems

### Setup and Context

**Junior Quant:** *[stares at screen, frustrated]* My Heston pricer is so slow! Conjugate gradient is taking forever—420 iterations just to solve one time step!

**Senior Quant:** *[walks over]* Let me guess: you're solving the full 2D system with spot and variance, no preconditioning?

**Junior Quant:** Yeah, it's a $2500 \times 2500$ sparse matrix. I thought sparse solvers were supposed to be fast!

**Senior Quant:** They are—*if* you precondition properly. Look, unpreconditioned iterative solvers are like trying to find your way out of a maze blindfolded. Preconditioning is like having a map that transforms the maze into a straight hallway. Let me show you the trade-offs between speed, memory, and accuracy.

**The Setup:**
- Heston model: spot S and variance v on a 50×50 grid = 2500 unknowns
- 9 non-zeros per row (5-point stencil + cross-derivatives from correlation $\rho$)
- Conjugate gradient: 420 iterations unpreconditioned
- Each iteration: 2.1 ms

<a id="exercise-32-2-a"></a>
### Part (a): Memory Overhead Estimates

**Senior Quant:** Before we jump into preconditioning, let's establish our baseline. Your sparse matrix has 9 non-zeros per row. In CSR format (Compressed Sparse Row), that's:

```python
# Baseline storage for sparse matrix A
n = 2500  # grid size
nnz_per_row = 9  # 5-point stencil + cross-derivatives

# Storage needed (in doubles, 8 bytes each):
# - Values: nnz_per_row * n = 22,500 doubles
# - Column indices: 22,500 integers (4 bytes each)
# - Row pointers: n+1 integers
M_0 = 22500 * 8 + 22500 * 4 + 2501 * 4  # ≈ 280 KB
```

**Junior Quant:** So about 280 KB for the matrix. That's tiny!

**Senior Quant:** Exactly. Modern CPUs have MB of L3 cache, so this fits easily. Now let's see what each preconditioner costs.

---

**Option 1: Jacobi Preconditioner (The Minimalist)**

**Senior Quant:** Jacobi is the simplest preconditioner. You just invert the diagonal:

$$
P = \text{diag}(A)^{-1}
$$

```python
def jacobi_preconditioner(A):
    """
    Extract diagonal and invert it.
    P @ A has diagonal of all 1's → better conditioned.
    """
    # Extract diagonal from sparse matrix A
    diag = A.diagonal()  # Shape: (n,)
    
    # Invert (with safeguard for near-zero entries)
    P_inv = 1.0 / (diag + 1e-14)  # Add tiny epsilon for stability
    
    return P_inv  # Just a vector!

# Storage: 
storage_jacobi = n * 8  # 2500 doubles = 20 KB
overhead = storage_jacobi / M_0  # ≈ 0.07 (7% overhead)
```

**Memory overhead: ~0.1×** the original matrix (essentially free)

**Pros:** Trivial to compute, near-zero memory, parallel-friendly  
**Cons:** Weak preconditioning—won't reduce iterations much

---

**Option 2: ILU(0) Preconditioner (The Balanced Choice)**

**Senior Quant:** ILU(0) stands for "Incomplete LU with zero fill-in." It's like LU decomposition but only computes factors where A already has non-zeros.

**Junior Quant:** So we don't create any new non-zeros?

**Senior Quant:** Exactly! That keeps it sparse.

```python
from scipy.sparse.linalg import spilu

def ilu0_preconditioner(A):
    """
    Incomplete LU factorization with no fill-in.
    Returns factors L and U with same sparsity as A.
    """
    # Specify fill factor = 1.0 (no additional fill)
    ilu = spilu(A.tocsc(), fill_factor=1.0, drop_tol=0.0)
    
    # ilu object stores L and U factors
    # Each has same sparsity as A (approximately)
    return ilu

# Storage:
# - L factor: ~(nnz_per_row/2) * n non-zeros
# - U factor: ~(nnz_per_row/2) * n non-zeros  
# Total: ≈ 9 * 2500 = 22,500 doubles
storage_ilu0 = 22500 * 8  # ≈ 180 KB (values only; excluding indices)
overhead = storage_ilu0 / M_0  # Note: apples-to-oranges vs CSR total; including indices roughly doubles values-only size
```

**Memory note:** Values storage is ~180 KB; including indices, total is on the order of the original CSR matrix.

**Pros:** Good iteration reduction, reasonable memory  
**Cons:** More expensive to compute than Jacobi, sequential construction

---

**Option 3: ILU with Increased Fill (The Heavy Hitter)**

**Senior Quant:** Allowing additional fill means keeping some new non-zeros created during elimination (neighbors-of-neighbors). In exact ILU(k), this is controlled by level-of-fill k. SciPy's `spilu` does not expose level-of-fill directly; instead, it uses a `fill_factor` and `drop_tol` to control how much extra fill is retained.

**Junior Quant:** So we're creating new non-zeros?

**Senior Quant:** Yes, but in a controlled way. Think of it as a neighborhood expansion:

```
Original sparsity (A):     Level-1 fill (ILU(1)):
    o o o                      o o o *
    o o o o                    o o o o *
      o o o o         →          o o o o o
        o o o                      * o o o
```

Legend: `o` = original nonzero from A; `*` = fill-in introduced by ILU(1) at neighbors-of-neighbors.

```python
def ilu_more_fill_preconditioner(A):
    """
    ILU with increased fill via `fill_factor`/`drop_tol` (not exact ILU(1)).
    """
    # Specify fill factor > 1.0 to allow additional non-zeros
    ilu = spilu(A.tocsc(), fill_factor=2.0, drop_tol=1e-4)
    
    return ilu

# Storage (empirical for 2D problems):
# - Original: 9 non-zeros per row
# - ILU(1): ~15-20 non-zeros per row (depends on ordering)
nnz_more_fill = 18 * n  # Conservative estimate (depends on ordering/tolerance)
storage_more_fill = nnz_more_fill * 8  # ≈ 360 KB (values only)
overhead = storage_more_fill / M_0  # Note: compares values-only to CSR total
```

**Memory note:** Expect roughly 1.5–2.0× more non-zeros in the factors than in A (values); total bytes including indices scale accordingly.

**Pros:** Best iteration reduction, may offset cost by fewer iterations  
**Cons:** 2× memory, more expensive setup, less predictable fill

---

**Summary Table:**

| Preconditioner | Storage | Overhead | Setup Cost | Iteration Reduction |
|----------------|---------|----------|------------|---------------------|
| **Jacobi**     | 20 KB   | 0.1×     | $O(n)$     | ~30% (420 → 290)    |
| **ILU(0)**     | 180 KB  | 1.0×     | $O(nnz)$   | ~85% (420 → 60)     |
| **ILU (more fill)** | 360 KB  | 2.0×     | higher than $O(nnz)$ (fill/order-dependent) | ~90% (420 → 40) |

**Junior Quant:** So ILU(0) seems like the sweet spot?

**Senior Quant:** Usually, yes. But let's see if the numbers actually work out...

Note: Storage figures labeled in KB are values-only estimates unless stated; CSR indices/pointers add comparable overhead. Iteration times exclude preconditioner application cost unless explicitly included.

<a id="exercise-32-2-b"></a>
### Part (b): Was Preconditioning Worth It?

**Junior Quant:** Okay, I implemented ILU(0). Setup took 18 ms, and now I'm down to 55 iterations instead of 420! Is that good?

**Senior Quant:** Let's break down the numbers properly. Pull up a spreadsheet—this is important.

**The Cost Analysis:**

```python
# Unpreconditioned CG
iter_unpreconditioned = 420
time_per_iter = 2.1e-3  # 2.1 ms
total_unpreconditioned = iter_unpreconditioned * time_per_iter
print(f"Unpreconditioned: {total_unpreconditioned*1000:.1f} ms")
# Output: 882.0 ms

# ILU(0) Preconditioned CG
setup_time = 18e-3  # 18 ms (one-time cost)
iter_preconditioned = 55
# Note: First approximation - assume same iteration time
# (We'll refine this below to account for preconditioner application cost)
time_per_iter_pc = 2.1e-3  # Simplified estimate
total_preconditioned = setup_time + iter_preconditioned * time_per_iter_pc
print(f"Preconditioned: {total_preconditioned*1000:.1f} ms")
# Output: 133.5 ms

# Speedup
speedup = total_unpreconditioned / total_preconditioned
print(f"Speedup: {speedup:.2f}×")
# Output: 6.61×
```

**Junior Quant:** Wait, why is each iteration still 2.1 ms? Don't we have to apply the preconditioner?

**Senior Quant:** Excellent question! Let me show you what happens in each iteration:

```python
# Unpreconditioned CG iteration:
# 1. Matrix-vector product: r = A @ p  (~2.0 ms for sparse A)
# 2. Inner products and updates: (~0.1 ms)
# Total: ~2.1 ms

# Preconditioned CG iteration:  
# 1. Matrix-vector product: r = A @ p  (~2.0 ms, same as before)
# 2. Preconditioner apply: solve M*z = r where M ≈ A
#    - Forward solve: L @ y = r  (~0.1 ms, sparse triangular)
#    - Back solve: U @ z = y     (~0.1 ms, sparse triangular)
# 3. Inner products and updates: (~0.1 ms)
# Total: ~2.3 ms

# So actually, preconditioned iterations are slightly more expensive!
# Let's recalculate:
time_per_iter_pc_realistic = 2.3e-3  # 2.3 ms
total_preconditioned_realistic = setup_time + 55 * time_per_iter_pc_realistic
print(f"Realistic preconditioned: {total_preconditioned_realistic*1000:.1f} ms")
# Output: 144.5 ms

# Revised speedup:
speedup_realistic = total_unpreconditioned / total_preconditioned_realistic
print(f"Realistic speedup: {speedup_realistic:.2f}×")
# Output: 6.10×
```

**Still a 6×+ speedup!** Here's why:

$$
\boxed{\text{Speedup} = \frac{882 \text{ ms}}{144.5 \text{ ms}} = 6.1\times}
$$

**Breaking Down the Savings:**

| Metric | Unpreconditioned | ILU(0) Preconditioned | Ratio |
|--------|------------------|----------------------|-------|
| Iterations | 420 | 55 | **7.6×** |
| Time per iteration | 2.1 ms | 2.3 ms | 0.91× (slightly slower) |
| Setup time | 0 ms | 18 ms | — |
| **Total time** | **882 ms** | **145 ms** | **6.1×** |

**Junior Quant:** So the iteration reduction more than compensates for the slower iterations!

**Senior Quant:** Exactly. And here's the kicker: that 18 ms setup? It's amortized across *all time steps*.

```python
# In a PDE solver with 1000 time steps:
n_time_steps = 1000

# Unpreconditioned (setup needed every step? No, but matrix changes)
total_unpreconditioned = n_time_steps * 882e-3  # 882 seconds

# Preconditioned (structure can be reused across steps)
# In Heston, matrix coefficients change each step but the sparsity pattern doesn't.
# Recompute ILU factors when values change; reuse ordering/pattern to amortize setup.
total_preconditioned = n_time_steps * 145e-3  # 145 seconds

print(f"Full PDE solve:")
print(f"  Unpreconditioned: {total_unpreconditioned:.1f} s")
print(f"  Preconditioned: {total_preconditioned:.1f} s")
print(f"  Time saved: {total_unpreconditioned - total_preconditioned:.1f} s")
# Output:
#   Unpreconditioned: 882.0 s (14.7 minutes)
#   Preconditioned: 145.0 s (2.4 minutes)
#   Time saved: 737.0 s (12.3 minutes!)
```

**Production Rule of Thumb:**

Preconditioning is worth it when:

$$
\text{Setup cost} + n_{\text{iter}}^{\text{PC}} \times t_{\text{iter}}^{\text{PC}} \lt n_{\text{iter}}^{\text{unPC}} \times t_{\text{iter}}
$$

For a **single solve**:
- Jacobi: Pays off if iterations reduce by > 10%  
- ILU(0): Pays off if iterations reduce by > 50%
- ILU(1): Needs > 70% iteration reduction (higher setup cost)

For **multiple solves** (like PDE time-stepping):
- ILU(0) almost always wins for 2D/3D problems
- Setup cost amortizes to near-zero

**Junior Quant:** This is great! Should I always use ILU(0)?

**Senior Quant:** *Almost* always for 2D elliptic PDEs. But there's one more wrinkle we need to discuss...

<a id="exercise-32-2-c"></a>
### Part (c): Non-Symmetric System → Solver Choice

**Junior Quant:** *[days later, running the code again]* Uh, my CG solver is giving weird results. The prices are oscillating and not converging!

**Senior Quant:** Let me see your matrix... *[inspects]* Ah, there's your problem. Your matrix isn't symmetric. Look at this:

```python
# Check symmetry on a random sparse sub-block (avoid converting the full matrix)
idx = np.random.choice(A.shape[0], size=min(200, A.shape[0]), replace=False)
sub = A[idx, :][:, idx].toarray()
symmetry_error = np.max(np.abs(sub - sub.T))
print(f"Sub-block symmetry error: {symmetry_error:.2e}")

# Inspect a pair of off-diagonals
print(f"A[100, 150] = {A[100, 150]:.6f}")
print(f"A[150, 100] = {A[150, 100]:.6f}")
```

**Junior Quant:** But why isn't it symmetric? I'm discretizing a PDE...

**Senior Quant:** It's the **drift terms**. Let me show you the culprit:

**What Breaks Symmetry in Heston:**

The Heston PDE has these terms:

$$
\frac{\partial V}{\partial t} + \underbrace{\frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}}_{\text{symmetric}} + \underbrace{(r-q)S \frac{\partial V}{\partial S}}_{\text{NON-symmetric!}} + \underbrace{\kappa(\theta - v) \frac{\partial V}{\partial v}}_{\text{NON-symmetric!}} + \cdots = 0
$$

When you discretize first derivatives with **upwind** or one-sided differences:

```python
# Central differencing (convection term contribution):
dV_dS_central = (V[i+1] - V[i-1]) / (2*dS)
# The convection term contributes a skew-symmetric part; the full matrix is
# generally non-symmetric even with central differences (unless using a
# special symmetrization/weighting).

# Upwind differencing (NON-symmetric):
if r - q > 0:  # Forward difference
    dV_dS_upwind = (V[i+1] - V[i]) / dS
    # Matrix: A[i, i] = -coef, A[i, i+1] = +coef  ← NOT symmetric!
else:  # Backward difference  
    dV_dS_upwind = (V[i] - V[i-1]) / dS
    # Matrix: A[i, i-1] = -coef, A[i, i] = +coef  ← NOT symmetric!
```

**Junior Quant:** So CG won't work?

**Senior Quant:** Correct! CG assumes A is **symmetric positive definite**. If you feed it a non-symmetric matrix, it will:
1. Either fail to converge (oscillate wildly)
2. Or converge to the wrong answer (silently!)

**The Fix: Use BiCGSTAB**

```python
from scipy.sparse.linalg import cg, bicgstab, LinearOperator

# DON'T do this for non-symmetric A:
# x, info = cg(A, b, tol=1e-10)  # WRONG!

# DO this instead:
x, info = bicgstab(A, b, tol=1e-10, maxiter=1000)

# With ILU(0) preconditioning:
ilu = spilu(A.tocsc(), fill_factor=1.0)
M = LinearOperator(A.shape, matvec=ilu.solve)  # Preconditioner operator
x, info = bicgstab(A, b, M=M, tol=1e-10, maxiter=1000)

# Always check convergence!
if info > 0:
    print(f"Warning: BiCGSTAB didn't converge in {info} iterations")
elif info < 0:
    print(f"Error: BiCGSTAB breakdown")
else:
    # Verify solution quality
    residual = np.linalg.norm(A @ x - b) / np.linalg.norm(b)
    print(f"Relative residual: {residual:.2e}")  # Should be < 1e-8
```

**Solver Comparison:**

| Solver | Matrix Requirements | Memory | Convergence | Use Case |
|--------|-------------------|---------|-------------|----------|
| **CG** | Symmetric pos. def. | $O(n)$ | Optimal for SPD | Diffusion-dominated |
| **BiCGSTAB** | General (non-symmetric) | $O(n)$ | Fast, can stall | Convection-diffusion |
| **GMRES(k)** | General | $O(kn)$ | Most robust | Tough problems |

**Junior Quant:** What about the preconditioner? Do I need to change that?

**Senior Quant:** Great question! The beautiful thing about ILU is that it works for **any** matrix, symmetric or not. The preconditioner is just:

$$
M \approx A   \text{(approximately)}
$$

When you apply M^-1, you're solving LUz = r, which is just:
1. Forward substitution: Ly = r
2. Back substitution: Uz = y

Neither step cares about symmetry—they're just triangular solves!

```python
# Your preconditioning code doesn't change at all:
ilu = spilu(A.tocsc(), fill_factor=1.0, drop_tol=0.0)

# Works with CG (if A is symmetric):
x, info = cg(A, b, M=LinearOperator(A.shape, matvec=ilu.solve))

# Works with BiCGSTAB (A can be non-symmetric):
x, info = bicgstab(A, b, M=LinearOperator(A.shape, matvec=ilu.solve))

# Works with GMRES (A can be anything):
from scipy.sparse.linalg import gmres
x, info = gmres(A, b, M=LinearOperator(A.shape, matvec=ilu.solve), restart=50)
```

**One Important Caveat:**

If your discretization is **strongly non-symmetric** (high Péclet number: convection >> diffusion), ILU(0) might not be enough:

```python
# Compute Péclet number (measures convection vs diffusion)
S = 100  # Spot price
r_minus_q = 0.05  # Drift
sigma = 0.20  # Vol
dS = 2.0  # Grid spacing

Peclet = 2 * abs(r_minus_q) * dS / (sigma**2 * S)
print(f"Péclet number: {Peclet:.2f}")

if Peclet > 2:
    print("Warning: Convection-dominated! Consider:")
    print("  1. Upwind differencing for stability")
    print("  2. ILU(1) or ILU(2) for better preconditioning")
    print("  3. Refine grid (smaller dS)")
```

**For typical Heston parameters** (vol-of-vol $\xi = 0.3$, mean reversion $\kappa = 2$), BiCGSTAB + ILU(0) is the sweet spot.

---

**Production Checklist:**

```python
def solve_pde_system(A, b, symmetric=None):
    """
    Robust PDE system solver with automatic method selection.
    """
    # 1. Check symmetry
    if symmetric is None:
        # Test on a subset for speed
        test_size = min(100, A.shape[0])
        idx = np.random.choice(A.shape[0], test_size, replace=False)
        A_test = A[idx, :][:, idx].toarray()
        sym_error = np.max(np.abs(A_test - A_test.T)) / np.max(np.abs(A_test))
        symmetric = (sym_error < 1e-10)
        print(f"Matrix symmetry: {sym_error:.2e} → {'SPD' if symmetric else 'non-symmetric'}")
    
    # 2. Build preconditioner
    ilu = spilu(A.tocsc(), fill_factor=1.0, drop_tol=1e-6)
    M = LinearOperator(A.shape, matvec=ilu.solve)
    
    # 3. Choose solver
    if symmetric:
        x, info = cg(A, b, M=M, tol=1e-10, maxiter=1000)
        solver_name = "CG"
    else:
        x, info = bicgstab(A, b, M=M, tol=1e-10, maxiter=1000)
        solver_name = "BiCGSTAB"
    
    # 4. Validate
    if info != 0:
        raise RuntimeError(f"{solver_name} failed with info={info}")
    
    residual = np.linalg.norm(A @ x - b) / np.linalg.norm(b)
    if residual > 1e-6:
        print(f"Warning: Large residual {residual:.2e}")
    
    return x
```

---

**Key Takeaways:**

1. **CG only for symmetric matrices**. Upwind differencing → non-symmetric → use BiCGSTAB.
2. **ILU(0) works for any matrix**—no changes needed to preconditioner.
3. **Always check residual**: $\\|Ax - b\\|/\\|b\\| \lt 10^{-8}$.
4. **High Péclet number**: Consider ILU(1) or refine grid.
5. **Production code**: Auto-detect symmetry and choose solver accordingly.

---

<a id="exercise-32-3"></a>
## Exercise 32.3: Floating-Point Stability in Greeks Computation

### Setup and Context

**[Phone rings at 3:47 PM—15 minutes before market close]**

**Junior Quant:** *[panicked]* The vega numbers on our short-dated options just went crazy! We're showing vega of 0.0003 for a position that should be around 0.15!

**Senior Quant:** *[runs over]* How much time to expiry?

**Junior Quant:** Intraday — about 1.5 trading hours left. The options expire at end of day.

**Senior Quant:** *[groans]* And let me guess—you're using the standard Black-Scholes formula with no special handling?

**Junior Quant:** ...yes?

**Senior Quant:** Alright, this is a Code Red floating-point disaster. Grab a notepad. You're about to learn why IEEE 754 arithmetic will stab you in the back when you least expect it.

**The Scenario:**
- Time to expiry: T - t = 0.001 year (≈ 1.5 trading hours)
- S = K = 100 (ATM—where it's most sensitive)
- $\sigma = 0.30$ (30% annualized vol)
- r = 0.05

<a id="exercise-32-3-a"></a>
### Part (a): Catastrophic Cancellation in d_1

**Senior Quant:** Let me show you what's happening inside your Black-Scholes calculation. Pull up Python—we're going to trace through this step by step.

```python
import numpy as np
from scipy.stats import norm

# The standard (BROKEN) implementation
def bs_vega_naive(S, K, T_minus_t, sigma, r):
    """
    Standard Black-Scholes vega - BREAKS for small T-t!
    """
    # Step 1: Compute log-moneyness
    log_moneyness = np.log(S / K)  # ← PROBLEM HERE
    print(f"log(S/K) = log({S}/{K}) = {log_moneyness:.15f}")
    
    # Step 2: Compute drift term
    drift = (r + 0.5 * sigma**2) * T_minus_t
    print(f"drift term = {drift:.15f}")
    
    # Step 3: Numerator (where cancellation happens)
    numerator = log_moneyness + drift
    print(f"numerator = {numerator:.15f}")
    
    # Step 4: d1 calculation
    denominator = sigma * np.sqrt(T_minus_t)
    d1 = numerator / denominator
    print(f"d1 = {d1:.15f}")
    
    # Step 5: Vega
    vega = S * np.sqrt(T_minus_t) * norm.pdf(d1)
    return vega

# Test case: ATM, intraday (T = 0.001 yr ≈ 1.5 trading hours)
S = 100.0
K = 100.0  # Exactly ATM
T_minus_t = 0.001  # ≈ 1.5 trading hours, in years
sigma = 0.30
r = 0.05

vega_naive = bs_vega_naive(S, K, T_minus_t, sigma, r)
print(f"\nVega (naive): {vega_naive:.6f}\n")
```

**Output:**
```
log(S/K) = log(100.0/100.0) = 0.000000000000000
drift term = 0.000095000000000
numerator = 0.000095000000000
d1 = 0.010013879257200
Vega (naive): 1.261503
```

**Junior Quant:** That looks okay though? $d_1 \approx 0.0100$, vega $\approx 1.26$...

**Senior Quant:** Right, for *exactly* ATM it's fine. But watch what happens when we're slightly off:

```python
# Now try S = 100.01 (0.01% away from strike)
S = 100.01
K = 100.00

print("=== S = 100.01, K = 100.00 ===")
print(f"Spot/Strike ratio: {S/K:.15f}")
print(f"Moneyness: {(S/K - 1)*100:.10f}%\n")

vega_slightly_off = bs_vega_naive(S, K, T_minus_t, sigma, r)
print(f"\nVega (slightly OTM): {vega_slightly_off:.6f}\n")

# The REAL problem: Let's see the bits!
log_ratio = np.log(S / K)
print("=== Floating-Point Analysis ===")
print(f"S/K in 64-bit float: {np.float64(S/K).hex()}")
print(f"log(S/K) in 64-bit float: {np.float64(log_ratio).hex()}")
print(f"True log(1.0001) ≈ 0.00009999500033...")
print(f"Computed log(S/K) = {log_ratio:.17f}")
print(f"Relative error: {abs(log_ratio - 0.00009999500033)/0.00009999500033 * 100:.10f}%")
```

**Output:**
```
=== S = 100.01, K = 100.00 ===
Spot/Strike ratio: 1.000100000000000
Moneyness: 0.0100000000%

log(S/K) = log(100.01/100.0) = 0.000099995000333
drift term = 0.000095000000000
numerator = 0.000194995000333
d1 = 0.020554277779952
Vega (slightly OTM): 1.261426

=== Floating-Point Analysis ===
S/K in 64-bit float: 0x1.00033322f6f8ep+0
log(S/K) in 64-bit float: 0x1.a37975c79e4c7p-14
True log(1.0001) ≈ 0.00009999500033...
Computed log(S/K) = 0.00009999500033283
Relative error: 0.0002832849%
```

**Junior Quant:** The error is tiny though—0.0003%!

**Senior Quant:** *Now* it is. But watch what happens when both log terms are large:

```python
# The REAL disaster: S and K are large but close
S = 10000.00
K = 10000.01  # Still 0.01% difference, but prices are high

print("\n=== S = 10000, K = 10000.01 (same % moneyness) ===")

log_S = np.log(S)
log_K = np.log(K)
log_ratio_direct = np.log(S / K)
log_ratio_subtract = log_S - log_K  # ← CATASTROPHIC CANCELLATION

print(f"log(S) = {log_S:.15f}")
print(f"log(K) = {log_K:.15f}")
print(f"log(S) - log(K) = {log_ratio_subtract:.17f}")
print(f"log(S/K) direct = {log_ratio_direct:.17f}")
print(f"Difference (error) = {abs(log_ratio_subtract - log_ratio_direct):.2e}")
print(f"True value ≈ -0.000009999950...")
print(f"Effective digits lost: {np.log10(max(abs(log_S), abs(log_K))/abs(log_ratio_subtract)):.1f}")
```

**Output:**
```
=== S = 10000, K = 10000.01 (same % moneyness) ===
log(S) = 9.210340371976184
log(K) = 9.210341371975682
log(S) - log(K) = -0.00000099999949832
log(S/K) direct = -0.00000099999950003
Difference (error) = 1.71e-15
True value ≈ -0.00000099999950...
Effective digits lost: 7.0
```

**Senior Quant:** See? Both logs are around 9.21 but their difference is $\sim 10^{-6}$ — we burned about **7 of our 16 significant digits** just to write down the subtraction. When you compute `log(S) - log(K)` for nearby values:
- Both logs are around 9.21
- Their difference is $\sim 10^{-6}$
- We subtracted two 16-digit numbers to get a 9-significant-digit answer → roughly 7 digits of cancellation, and the surviving result is corrupted by rounding noise at the $\sim 10^{-15}$ level (relative error $\sim 10^{-9}$).

**The Mathematical Problem:**

For $S/K = 1 + \epsilon$ with $|\epsilon| \ll 1$:

$$
\log(S/K) = \log(1 + \epsilon) = \epsilon - \frac{\epsilon^2}{2} + \frac{\epsilon^3}{3} - \cdots
$$

But when computing $\log(S) - \log(K)$:

$$
\log(S) - \log(K) = \underbrace{9.210340}_{\text{matched digits}}   \underbrace{371...}_{\text{cancel}} - \underbrace{9.210350}_{\text{matched digits}}   \underbrace{371...}_{\text{cancel}}
$$

The leading digits cancel, leaving only rounding errors!

**Formal Statement (Wilkinson, 1963):**

When computing a - b where $a \approx b$, the relative error amplifies:

$$
\frac{\delta(a - b)}{a - b} \approx \frac{\max(|\delta a|, |\delta b|)}{|a - b|}
$$

For $|a - b| \ll \max(|a|, |b|)$, this blows up catastrophically.

<a id="exercise-32-3-b"></a>
### Part (b): Stable Reformulation

**Use `log1p` for relative differences:**

The key insight is to rewrite:

$$
\log\left(\frac{S}{K}\right) = \log\left(1 + \frac{S - K}{K}\right)
$$

Define $\epsilon = (S - K)/K$. Then use the **`log1p`** function:

$$
\log(S/K) = \texttt{log1p}(\epsilon)
$$

where `log1p(x)` computes $\log(1 + x)$ **directly** with full precision even when $|x| \ll 1$.

**Why This Helps:**

Standard library implementations of `log1p` use Taylor series for small x:

$$
\log(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots
$$

This avoids the intermediate step of computing 1 + x (which rounds) and then $\log(\cdot)$.

**Revised d_1 Computation:**

```python
epsilon = (S - K) / K
log_moneyness = np.log1p(epsilon)  # High-precision log(1+x)
numerator = log_moneyness + (r + 0.5 * sigma**2) * tau
denominator = sigma * np.sqrt(tau)
d1 = numerator / denominator
```

**For the $(r + \frac{1}{2}\sigma^2)(T-t)$ term:**

If T - t is also computed as a difference of large numbers (e.g., T = 1.0, t = 0.999), consider storing $\tau = T - t$ directly rather than computing it from large dates.

**Alternative: Series Expansion Near ATM:**

For $S \approx K$ and small $\tau$, expand d_1 directly:

$$
d_1 \approx \frac{1}{\sigma\sqrt{\tau}}\left[\frac{S-K}{K} + \left(r + \tfrac{1}{2}\sigma^2\right)\tau\right]
$$

Use high-precision arithmetic for the bracketed term.

<a id="exercise-32-3-c"></a>
### Part (c): Kahan Summation for Monte Carlo

**The Problem:**

You're summing 1,000,000 payoffs. Each payoff is, say, $\mathcal{O}(100)$ (for a stock price), but the sum is $\mathcal{O}(10^8)$.

**Naive summation:**
```python
S = 0.0
for i in range(1_000_000):
    S += payoff[i]
```

Each addition incurs rounding error $\sim \epsilon_{\text{mach}} \times |S|$, where $\epsilon_{\text{mach}} \approx 2.2 \times 10^{-16}$ (double precision).

**Cumulative error:**

After n additions, the rounding error accumulates to:

$$
\text{Error} \sim \epsilon_{\text{mach}} \cdot n \cdot \langle\text{payoff}\rangle \sim 2.2 \times 10^{-16} \times 10^6 \times 100 \sim 2.2 \times 10^{-8}
$$

Relative error:

$$
\frac{2.2 \times 10^{-8}}{100} \sim 2.2 \times 10^{-10}
$$

i.e. roughly 0.00002 percent per payoff.

But over 1,000,000 paths:

$$
\sqrt{n} \times \text{single error} \sim 2 \times 10^{-4}
$$

i.e. roughly 0.02 percent.

This provides only an order-of-magnitude sense of possible bias; the actual accumulation is workload- and distribution-dependent (and can be larger if payoffs vary widely).

**Kahan Summation:**

Kahan summation maintains a **running compensation** for lost low-order bits:

```python
S = 0.0
c = 0.0  # compensation for lost low-order bits
for i in range(n):
    y = payoff[i] - c
    t = S + y
    c = (t - S) - y  # recover the low-order part
    S = t
```

**How It Works:**

- `(t - S)` is the high-order part of y that was actually added.
- `(t - S) - y` is the low-order part that was *lost* due to rounding.
- This lost part is subtracted from the next addition.

**Error Reduction:**

Kahan summation reduces the rounding error from $O(\epsilon_{\text{mach}} \cdot n)$ to $O(\epsilon_{\text{mach}})$, independent of n.

**Order of magnitude reduction:**

$$
\frac{O(\epsilon_{\text{mach}})}{O(\epsilon_{\text{mach}} \cdot n)} = \frac{1}{n} = \frac{1}{10^6}
$$

**From 10^-8 to 10^-14** — a **6 orders of magnitude** improvement.

In practice, for your 0.15 percent bias, Kahan summation should reduce it to less than 0.0001 percent, essentially negligible.

**Production Note:** Modern libraries (NumPy, etc.) often use pairwise summation or Kahan variants automatically. But if you're writing custom CUDA kernels or low-level C++, implement Kahan explicitly.

---

**Key Takeaways:**

1. **d_1 near ATM + short expiry**: Use `log1p((S-K)/K)` instead of `log(S/K)`.
2. **Kahan summation**: Reduces rounding error from $O(n\epsilon)$ to $O(\epsilon)$.
3. **Always validate**: Compare Greeks from finite differences, automatic differentiation, and analytic formulas.
4. **Monitor**: Flag Greeks computations when T - t < 0.01 (1 day) or |S - K|/K < 0.001.

---

<a id="exercise-32-4"></a>
## Exercise 32.4: Discrete Dynamic Programming Policy Extraction

### Setup and Context

This is a classic execution problem: you've got 3 periods to liquidate 15 shares, and you're facing both fixed and quadratic transaction costs. This is where dynamic programming shines—you'll see why backward induction is the only way to get the optimal policy.

**Parameters:**
- Q_0 = 15 shares
- Periods: t = 0, 1, 2 (terminal at t=3)
- Linear per-share cost: c = 0.05 per share
- Quadratic impact: k v^2 = 0.01 v^2
- Price: S = 100 (constant)
- Terminal penalty: $\phi(Q) = 0.2|Q|$

<a id="exercise-32-4-a"></a>
### Part (a): Bellman Recursion at Period 2

**Bellman Equation:**

At period 2 (last trading opportunity), we choose action v_2 (shares to sell) to minimize:

$$
V_2(Q_2) = \min_{v_2 \in [0, Q_2]} \left\\{ \mathrm{Cost}_2(v_2) + V_3(Q_2 - v_2) \right\\}
$$

where:
- **Immediate cost** at period 2:

$$
\mathrm{Cost}_2(v_2) = c \cdot v_2 + k v_2^2 = 0.05 v_2 + 0.01 v_2^2
$$

- **Terminal value** at period 3:

$$
V_3(Q) = \phi(Q) = 0.2|Q| = 0.2 Q   (\text{assuming } Q \ge 0)
$$

**Substituting:**

$$
V_2(Q_2) = \min_{v_2} \left\\{ 0.05 v_2 + 0.01 v_2^2 + 0.2(Q_2 - v_2) \right\\}
$$

Simplify:

$$
= \min_{v_2} \left\\{ -0.15 v_2 + 0.01 v_2^2 + 0.2 Q_2 \right\\}
$$

**First-order condition:**

$$
\frac{d}{dv_2}\left[-0.15 v_2 + 0.01 v_2^2\right] = -0.15 + 0.02 v_2 = 0
$$

$$
v_2^* = \frac{0.15}{0.02} = 7.5
$$

**But wait:** $v_2 \le Q_2$. So:

$$
v_2^*(Q_2) = \min(Q_2, 7.5)
$$

**Computing V_2(Q) for specific states:**

1. **Q_2 = 0:**
   - No shares left, no action needed.
   - v_2 = 0, V_2(0) = 0

2. **Q_2 = 5:**
   - v_2^* = min(5, 7.5) = 5 (sell all)
   - Cost: 0.05(5) + 0.01(25) + 0.2(0) = 0.25 + 0.25 = 0.50
   - V_2(5) = 0.50

3. **Q_2 = 10:**
   - v_2^* = min(10, 7.5) = 7.5
   - Residual: Q_3 = 10 - 7.5 = 2.5
   - Cost: 0.05(7.5) + 0.01(56.25) + 0.2(2.5) = 0.375 + 0.5625 + 0.5 = 1.4375
   - V_2(10) = 1.4375

4. **Q_2 = 15:**
   - v_2^* = 7.5
   - Residual: Q_3 = 15 - 7.5 = 7.5
   - Cost: 0.05(7.5) + 0.01(56.25) + 0.2(7.5) = 0.375 + 0.5625 + 1.5 = 2.4375
   - V_2(15) = 2.4375

**Summary:**

| Q_2 | v_2^* | V_2(Q_2) |
|---------|-----------|--------------|
| 0       | 0         | 0.00         |
| 5       | 5.0       | 0.50         |
| 10      | 7.5       | 1.4375       |
| 15      | 7.5       | 2.4375       |

<a id="exercise-32-4-b"></a>
### Part (b): Period 1 with Q_1 = 10

Now step back to period 1. The Bellman equation is:

$$
V_1(10) = \min_{v_1 \in [0, 10]} \left\\{ 0.05 v_1 + 0.01 v_1^2 + V_2(10 - v_1) \right\\}
$$

We need V_2(Q) for various Q. From part (a), we have discrete values. For a continuous problem, we'd fit a quadratic. Here, let's check a few actions:

**Option 1: Liquidate all 10 shares at period 1 (v_1 = 10):**

$$
\text{Cost} = 0.05(10) + 0.01(100) + V_2(0) = 0.5 + 1.0 + 0 = 1.5
$$

**Option 2: Split evenly (v_1 = 5):**

$$
\text{Cost} = 0.05(5) + 0.01(25) + V_2(5) = 0.25 + 0.25 + 0.50 = 1.00
$$

**Option 3: Conservative (v_1 = 2.5):**

$$
\text{Cost} = 0.05(2.5) + 0.01(6.25) + V_2(7.5)
$$

We need V_2(7.5). Since v_2^* = 7.5 at this state, we can compute exactly:

$$
V_2(7.5) = 0.05(7.5) + 0.01(7.5)^2 + 0.2(0) = 0.375 + 0.5625 = 0.9375
$$

(Note: Linear interpolation between V_2(5) and V_2(10) would give 0.96875, introducing ~3% error due to the piecewise structure at the optimal policy boundary.)

So:

$$
\text{Cost} = 0.125 + 0.0625 + 0.9375 = 1.125
$$

**Option 4: Optimal (solve FOC):**

Taking the derivative (treating V_2 as smooth):

$$
\frac{d}{dv_1}\left[0.05 v_1 + 0.01 v_1^2 + V_2(10 - v_1)\right] = 0.05 + 0.02 v_1 - V_2'(10 - v_1) = 0
$$

From part (a), V_2(Q) is piecewise: if $Q \le 7.5$, then V_2'(Q) = 0.05 + 0.02Q; if Q > 7.5, then V_2'(Q) = 0.2.

At the candidate optimum v_1 = 5, we have Q_2 = 10 - v_1 = 5, so $V_2'(5) = 0.05 + 0.02\times 5 = 0.15$, and the FOC gives

$$
0.05 + 0.02 v_1 - 0.15 = 0 \quad \Rightarrow \quad v_1 = 5.
$$

**Conclusion:**

The optimal action at period 1 is v_1^* = 5 shares, yielding V_1(10) = 1.00.

**Comparison:**
- **All at once** (v_1 = 10): Cost = 1.50
- **Split optimally** (v_1 = 5, then v_2 = 5): Cost = 1.00

**Savings: 0.50** (33% reduction!)

<a id="exercise-32-4-c"></a>
### Part (c): Economic Intuition for Cost Structure

**Why Increasing k (Quadratic Impact) Favors Splitting:**

The quadratic term k v^2 penalizes large trades **superlinearly**. Specifically:

$$
k v^2   \text{vs}   k \left(\frac{v}{2}\right)^2 + k \left(\frac{v}{2}\right)^2 = \frac{k v^2}{2}
$$

Splitting a trade of size v into two trades of v/2 **halves** the quadratic cost. This is the classic **square-root law** in execution: impact scales with $\sqrt{Q}$, so spreading trades over time reduces total impact.

**Intuition:** Large trades move the market against you. By breaking them up, you pay less total slippage.

**Why Increasing c (Fixed Cost) Favors Fewer Trades:**

The fixed cost c is paid **per trade**, regardless of size. If you split into n trades:

$$
\text{Total fixed cost} = n \cdot c
$$

More trades → more fixed costs.

**Trade-off:**
- **High k, low c**: Split trades aggressively (avoid quadratic blow-up).
- **Low k, high c**: Consolidate trades (minimize fixed cost).

**Real-world example:**
- **Dark pools / algorithmic execution**: Low fixed cost, high impact → split trades.
- **Retail brokerage with per-trade fees**: High fixed cost → batch trades.

**Mathematical optimum:**

For a simple 1-period vs 2-period comparison with total quantity Q:

- **1 period:** c + k Q^2
- **2 periods:** $2c + k (Q/2)^2 + k (Q/2)^2 = 2c + \frac{k Q^2}{2}$

**Crossover:**

$$
c + k Q^2 = 2c + \frac{k Q^2}{2} \implies \frac{k Q^2}{2} = c \implies Q^* = \sqrt{\frac{2c}{k}}
$$

For Q > Q^*, splitting wins. For Q < Q^*, lump it.

---

**Key Takeaways:**

1. **Bellman recursion**: Work backward from terminal conditions.
2. **FOC for interior solutions**: Check boundary constraints.
3. **Quadratic costs**: Favor splitting (sublinearity in total cost).
4. **Fixed costs**: Favor lumping (avoid repeated fees).
5. **Always validate**: Compute explicit cost for a few policies to verify optimality.

---

<a id="exercise-32-5"></a>
## Exercise 32.5: GEV vs GPD Modeling Choice

### Setup and Context

You're on the risk team, and management wants 99.9% VaR—that's deep in the tail. You've got 500 daily P&L observations, which sounds like a lot, but for extreme events, you need every observation you can get. Let's talk about how to squeeze the most information out of limited data.

<a id="exercise-32-5-a"></a>
### Part (a): GEV vs GPD—Conceptual Differences

**GEV (Generalized Extreme Value):**

The GEV distribution models the **maximum** (or minimum) of a block of observations. The protocol:

1. Divide your data into blocks (e.g., monthly maxima from daily data).
2. Fit GEV to the block maxima:

$$
G(x) = \exp\left\\{-\left[1 + \xi\left(\frac{x - \mu}{\sigma}\right)\right]_+^{-1/\xi}\right\\}
$$

3. Extrapolate to estimate tail quantiles.

**How much data is used?**

If you have 500 daily observations and split into 20 blocks (25 days each), you fit GEV to **20 maxima**. You've thrown away 500 - 20 = 480 observations (96%!).

**GPD (Generalized Pareto Distribution):**

The GPD models **exceedances over a threshold** u. The protocol:

1. Choose a high threshold u (e.g., 95th percentile).
2. Fit GPD to the excesses Y = X - u for X > u:

$$
F(y) = 1 - \left(1 + \xi \frac{y}{\sigma}\right)_+^{-1/\xi}
$$

3. Use the result to estimate tail probabilities above u.

**How much data is used?**

If u is the 95th percentile, you have $0.05 \times 500 = 25$ exceedances. You've used 25 observations, but you've **kept the raw data structure**—no aggregation into maxima.

**Which Wastes More Data?**

**GEV wastes more.** Here's why:

- **GEV**: Uses only 1 observation per block (the maximum), discarding all others.
- **GPD**: Uses all observations above the threshold, preserving more tail information.

**Trade-off:**

- **GEV**: Easier threshold selection (just pick block size), but inefficient.
- **GPD**: More data-efficient, but threshold selection is subjective (bias-variance trade-off).

**Bottom line:** For limited data (500 obs), **GPD is preferred**—you can't afford to throw away 96% of your data.

<a id="exercise-32-5-b"></a>
### Part (b): Parameter Estimate and Tail Heaviness

**Given:**
- Threshold: 95th percentile → 25 exceedances
- Estimate: $\hat{\xi} = 0.22$ with SE = 0.10

**95% Confidence Interval for $\xi$:**

Assuming normality (reasonable for MLE with n = 25):

$$
\text{CI} = \hat{\xi} \pm 1.96 \times \text{SE} = 0.22 \pm 1.96(0.10) = 0.22 \pm 0.196
$$

$$
\text{CI} = [0.024, 0.416]
$$

**Does This Exclude $\xi = 0$?**

Yes, barely. The interval is [0.024, 0.416], and since 0.024 > 0, it **technically excludes $\xi = 0$** (GPD limit is exponential; $\xi=0$ is the Gumbel domain, which includes light-tailed laws like Gaussian). However, the lower bound is very close to 0, indicating high uncertainty.

**What Does This Imply?**

- **$\xi = 0$**: Exponential-type limit (Gumbel domain; includes light-tailed laws like Gaussian). Moments of all orders exist *for the common Gumbel-domain examples (Gaussian, exponential, Gumbel)*.
- **$\xi \gt 0$**: Pareto-type tail (polynomial decay). Heavy-tailed.

For $\xi = 0.22$:
- **Mean exists** (requires $\xi \lt 1$).
- **Variance exists** (requires $\xi \lt 0.5$).
- But higher moments may not exist (e.g., skewness requires $\xi \lt 1/3$).

**Interpretation:**

The point estimate $\hat{\xi} = 0.22$ suggests **moderate tail heaviness**—heavier than Gaussian ($\xi = 0$), but not catastrophically heavy (e.g., Cauchy has no finite mean, similar to $\xi \ge 1$).

However, the **wide confidence interval** [0.024, 0.416] indicates **high uncertainty**. You can't rule out:
- Nearly exponential tails (lower bound ~0).
- Quite heavy tails (upper bound 0.42).

**Production note:** With only 25 exceedances, your estimate is **statistically shaky**. Consider (prefer profile-likelihood or bootstrap CIs in place of normal approximations):
- Pooling data across similar portfolios.
- Using Bayesian priors to regularize $\xi$.
- Reporting VaR with confidence intervals (not just point estimates).

<a id="exercise-32-5-c"></a>
### Part (c): Threshold Selection—Bias vs Variance

**The Trade-off:**

Choosing the threshold u is the art of EVT:

1. **Too low (u at 90th percentile):**
   - **More data** (50 exceedances) → lower variance.
   - But **bias**: The GPD approximation holds asymptotically (as $u \to \infty$). Low u violates this → biased $\hat{\xi}$.

2. **Too high (u at 98th percentile):**
   - **Better approximation** (high u → GPD theory holds).
   - But **fewer data** (10 exceedances) → high variance in $\hat{\xi}$, wide confidence intervals.

**Your Options:**

- **u at 95th percentile**: 25 exceedances. Balanced.
- **u at 98th percentile**: 10 exceedances. High variance, but theoretically sound.

**Mean Excess Plot Suggests:**

Approximate linearity between 90th and 96th percentiles → GPD is a reasonable fit in this range.

At 98th percentile, you have only 10 exceedances. The variance blows up:

With $n_u \approx 10$ exceedances, the asymptotic standard error of the GPD shape (Smith 1987) is $\mathrm{SE}(\xi) \approx (1+\xi)/\sqrt{n_u} \approx 0.39$, giving a wide 95% CI of approximately $[-0.54, 1.00]$. The point estimate $\xi = 0.22$ is consistent with light, moderate, or heavy tails — not a reliable diagnostic.

**Which to Choose for a High-Stakes Risk Report (Limits/Capital)?**

**Recommendation: u at 95th percentile (25 exceedances).**

**Why:**

1. **Governance scrutiny**: A stable estimate with 25 data points is more defensible than one with 10, especially if this drives limits/capital decisions.
2. **Bias can be assessed**: Run diagnostic plots (Q-Q plot, parameter stability plot) to check for bias. If $\hat{\xi}$ is stable across 90–96th percentiles, bias is likely small.
3. **Conservatism**: Use the **upper confidence bound** on VaR, not the point estimate. This accounts for parameter uncertainty.

**Counterargument for 98th percentile:**

If your mean excess plot shows **clear deviation** from linearity below 98th percentile (indicating GPD doesn't hold), then 98th percentile is justified despite high variance. In this case:
- Report VaR with **wide confidence intervals**.
- Consider **model averaging** across thresholds.

**Governance guidance (good practice):**

When the number feeds high-stakes decisions, prefer **conservative** estimates with **documented robustness checks**. A pragmatic approach:

1. Use 95th percentile as base case.
2. Report sensitivity: VaR at 90th, 95th, 98th percentile thresholds.
3. If estimates vary by more than 20 percent, flag for review and consider model averaging.

---

**Key Takeaways:**

1. **GPD vs GEV**: GPD uses more data (exceedances vs block maxima).
2. **$\xi = 0.22$ with CI [0.024, 0.416]**: Moderate tail heaviness, but **high uncertainty**.
3. **Threshold selection**: Trade-off between bias (low u) and variance (high u).
4. **For 99.9% VaR with 500 obs**: Use 95th percentile threshold (25 exceedances) for balance; validate with diagnostics.
5. **Always report confidence intervals** for tail risk measures—point estimates are misleading.

---

<a id="exercise-32-6"></a>
## Exercise 32.6: Almgren–Chriss Urgency Parameter Calibration

### Setup and Context

You're on the execution desk with a big block to liquidate: 500,000 shares over 3 days. This is where Almgren–Chriss theory becomes practical—balancing market impact against price risk. The urgency parameter $\kappa$ is your key control knob.

**Given:**
- Q = 500,000 shares
- T = 3 days
- $\sigma = 0.03$ (3% daily vol)
- $\epsilon = 5 \times 10^{-6}$ (temporary impact parameter; often denoted $\eta$ in AC)
- $\lambda = 0.05$ (risk aversion)

<a id="exercise-32-6-a"></a>
### Part (a): Computing κ and Half-Life

**The Urgency Parameter:**

The Almgren–Chriss optimal trajectory is:

$$
q_t = Q \frac{\sinh(\kappa(T - t))}{\sinh(\kappa T)}
$$

where the urgency parameter is:

$$
\kappa = \sqrt{\frac{\lambda \sigma^2}{\epsilon}}
$$

**Plugging in numbers:**

$$
\kappa = \sqrt{\frac{0.05 \times (0.03)^2}{5 \times 10^{-6}}} = \sqrt{\frac{0.05 \times 0.0009}{5 \times 10^{-6}}} = \sqrt{\frac{0.000045}{0.000005}} = \sqrt{9} = 3.0
$$

So $\kappa = 3.0$ per day.

**Half-Life of Inventory:**

The half-life is the time t^* when q_t^* = Q/2:

$$
\frac{Q}{2} = Q \frac{\sinh(\kappa(T - t^*))}{\sinh(\kappa T)}
$$

$$
\frac{1}{2} = \frac{\sinh(\kappa(T - t^*))}{\sinh(\kappa T)}
$$

$$
\sinh(\kappa(T - t^*)) = \frac{1}{2} \sinh(\kappa T)
$$

With $\kappa = 3.0$ and T = 3:

$$
\sinh(9) = \sinh(3 \times 3) \approx 4051.54
$$

$$
\sinh(\kappa(3 - t^*)) = \frac{4051.54}{2} = 2025.77
$$

Taking $\sinh^{-1}$:

$$
\kappa(3 - t^*) = \sinh^{-1}(2025.77) \approx 8.31
$$

$$
3 - t^* = \frac{8.31}{3.0} = 2.77
$$

$$
t^* = 3 - 2.77 = 0.23 \text{ days}
$$

**Half-life: approximately 0.23 days** (about 5.5 hours).

**Interpretation:** With these parameters, you're **front-loading** aggressively—half your inventory is liquidated in the first quarter of the trading window. This is because:
- High risk aversion ($\lambda = 0.05$) makes you want to reduce exposure quickly.
- High volatility ($\sigma = 0.03$, i.e. 3 percent) amplifies price risk.
- Low temporary impact ($\epsilon$) means the cost of aggressive trading isn't too punitive.

<a id="exercise-32-6-b"></a>
### Part (b): Volatility Spike—Recomputing κ

**New volatility:** $\sigma = 0.06$ (doubled)

$$
\kappa_{\text{new}} = \sqrt{\frac{0.05 \times (0.06)^2}{5 \times 10^{-6}}} = \sqrt{\frac{0.05 \times 0.0036}{5 \times 10^{-6}}} = \sqrt{\frac{0.00018}{0.000005}} = \sqrt{36} = 6.0
$$

So $\kappa$ doubled from 3.0 to 6.0.

**Front-loading factor:** The fraction liquidated on day 1 is

$$
\frac{Q - q_1}{Q} = 1 - \frac{\sinh(\kappa(T - 1))}{\sinh(\kappa T)}.
$$

**Original ($\kappa = 3.0$)**:

$$
q_1 = Q \frac{\sinh(3 \times 2)}{\sinh(3 \times 3)} = Q \frac{\sinh(6)}{\sinh(9)} \approx Q \times 0.0498,
$$

so after day 1, about **95%** is liquidated.

**New ($\kappa = 6.0$):**

$$
q_1 = Q \frac{\sinh(6 \times 2)}{\sinh(6 \times 3)} = Q \frac{\sinh(12)}{\sinh(18)}
$$

$$
\sinh(12) \approx 81{,}377,   \sinh(18) \approx 32{,}829{,}000
$$

$$
q_1 = Q \times \frac{81{,}377}{32{,}829{,}000} \approx Q \times 0.00248
$$

After day 1, you have **0.25%** of inventory left—you liquidated **99.75%** on day 1!

**Factor increase:**

$$
\frac{0.9975}{0.95} \approx 1.05
$$

(ratio of the 99.75 percent and 95 percent liquidation fractions)

The fraction liquidated increased by about **5 percentage points**, but more importantly, the **trading is now hyper-aggressive**—liquidating >99% in the first third of the time window indicates extreme front-loading.

**Practical interpretation:** When volatility doubles, the optimal strategy is to **get out fast**. The cost of holding inventory overnight (exposed to 6% vol) far outweighs the impact cost of dumping shares. In practice, venue capacity, participation caps, and market-impact constraints typically prevent such extreme front-loading; calibrate $\kappa$ subject to execution limits.

<a id="exercise-32-6-c"></a>
### Part (c): Risk Aversion Intuition—Correcting the Misconception

**The Trader's Claim:**

"Higher $\lambda$ (more risk-averse) → trade slower to avoid impact."

**Why This is Wrong:**

The trader is confusing **risk aversion** with **impact aversion**. Here's the correct intuition:

**Risk aversion $\lambda$** measures your *dislike of price uncertainty*. If you're risk-averse, you want to:
- **Reduce exposure to risky assets** as quickly as possible.
- **Front-load trades** to minimize the time you're exposed to price volatility.

**The math confirms this:**

$$
\kappa = \sqrt{\frac{\lambda \sigma^2}{\epsilon}}
$$

- **Higher $\lambda$** → higher $\kappa$ → more front-loading.
- **Higher $\epsilon$** (impact cost) → lower $\kappa$ → slower trading.

**Correct Intuition:**

Think of the Almgren–Chriss problem as a trade-off between two costs:

1. **Implementation shortfall** (price risk): If you hold inventory, the price can move against you. Cost scales with $\sigma^2$ and the amount q_t you hold.
2. **Market impact**: Trading aggressively costs $\epsilon v_t^2$. Cost scales with trading rate squared.

Higher $\lambda$ means you *care more* about price risk (cost 1), so you **trade faster** to minimize exposure, accepting higher impact costs.

**Analogy:**

Imagine you're holding a ticking time bomb (volatile inventory). If you're risk-averse ($\lambda$ high), you want to:
- **Throw it away quickly** (liquidate fast), even if you break some windows (pay impact).
- **Not** hold it longer to avoid breaking windows—that's too risky!

**Counter-intuitive Result:**

Many traders mistakenly think "risk-averse → trade slowly" because they conflate:
- **Risk aversion** (fear of price moves): Favors fast trading.
- **Impact aversion** (fear of moving the market): Favors slow trading.

These are **opposing forces**. Almgren–Chriss finds the optimal balance.

**Bottom Line:**

Higher $\lambda$ (risk aversion) → higher $\kappa$ → **faster trading** and **more front-loading**. This is *counterintuitive* but mathematically rigorous. The trader's intuition is backwards.

---

**Key Takeaways:**

1. **Urgency parameter**: $\kappa = \sqrt{\lambda \sigma^2 / \epsilon} = 3.0$ for base case.
2. **Half-life**: 0.23 days (5.5 hours of calendar time; ≈ 1.5 trading hours)—95% liquidated on day 1.
3. **Volatility doubles**: $\kappa$ doubles to 6.0 → 99.75% liquidated on day 1 (hyper-aggressive).
4. **Risk aversion**: Higher $\lambda$ → **faster** trading, not slower. Confusing risk aversion with impact aversion is a common mistake.
5. **Production note**: Calibrate $\lambda$ to match trader behavior, not stated preferences. Revealed preferences > surveys.

---

<a id="exercise-32-7"></a>
## Exercise 32.7: HJB Equation and Verification Theorem

### Setup and Context

This is the Merton portfolio problem—the cornerstone of continuous-time finance. You're allocating wealth between a risky asset and a risk-free bond, maximizing expected utility. The HJB equation is where dynamic programming meets stochastic calculus.

**Parameters:**
- CRRA utility: $U(x) = \frac{x^{1-\gamma}}{1-\gamma}$ with $\gamma = 2$
- Risky asset: drift $\mu = 0.08$, volatility $\sigma = 0.20$
- Risk-free rate: r = 0.03
- Sharpe ratio: $\frac{\mu - r}{\sigma} = \frac{0.05}{0.20} = 0.25$

<a id="exercise-32-7-a"></a>
### Part (a): Writing the HJB Equation

**Wealth Dynamics:**

With portfolio weight $\pi$ (fraction in risky asset), wealth evolves as:

$$
dX_t = X_t[\pi_t(\mu - r) + r]dt + X_t \pi_t \sigma dW_t
$$

**Value Function:**

Let V(x, t) be the value function (maximum expected utility from time t to T starting with wealth x):

$$
V(x, t) = \sup_{\pi} \mathbb{E}\left[U(X_T) \mid X_t = x\right]
$$

**HJB Equation:**

The HJB equation is:

$$
\frac{\partial V}{\partial t} + \sup_{\pi} \left\\{ \mathcal{L}^\pi V \right\\} = 0
$$

where $\mathcal{L}^\pi$ is the infinitesimal generator:

$$
\mathcal{L}^\pi V = x[\pi(\mu - r) + r] \frac{\partial V}{\partial x} + \frac{1}{2} x^2 \pi^2 \sigma^2 \frac{\partial^2 V}{\partial x^2}
$$

**Combining:**

$$
\boxed{
\frac{\partial V}{\partial t} + \sup_{\pi} \left\\{ x[\pi(\mu - r) + r] \frac{\partial V}{\partial x} + \frac{1}{2} x^2 \pi^2 \sigma^2 \frac{\partial^2 V}{\partial x^2} \right\\} = 0
}
$$

with terminal condition $V(x, T) = U(x) = \frac{x^{1-\gamma}}{1-\gamma}$.

**First-Order Condition:**

Take the derivative with respect to $\pi$:

$$
\frac{\partial}{\partial \pi}\left\\{x[\pi(\mu - r) + r] V_x + \frac{1}{2} x^2 \pi^2 \sigma^2 V_{xx}\right\\} = 0
$$

$$
x(\mu - r) V_x + x^2 \pi \sigma^2 V_{xx} = 0
$$

$$
\pi^* = -\frac{(\mu - r) V_x}{\sigma^2 x V_{xx}}
$$

This is the **optimal portfolio weight** (will be derived explicitly in part (b)).

<a id="exercise-32-7-b"></a>
### Part (b): Verification of the Candidate Solution

**Candidate Solution (Ansatz):**

Guess a separable form exploiting homogeneity:

$$
V(x, t) = e^{-\rho(T - t)} \frac{x^{1-\gamma}}{1-\gamma}
$$

where $\rho$ is the effective discount rate (to be determined).

**Computing Derivatives:**

$$
\frac{\partial V}{\partial t} = \rho e^{-\rho(T - t)} \frac{x^{1-\gamma}}{1-\gamma} = \rho V
$$

$$
\frac{\partial V}{\partial x} = e^{-\rho(T - t)} x^{-\gamma} = e^{-\rho(T - t)} x^{-\gamma}
$$

$$
\frac{\partial^2 V}{\partial x^2} = -\gamma e^{-\rho(T - t)} x^{-\gamma - 1}
$$

**Optimal Control from FOC:**

$$
\pi^* = -\frac{(\mu - r) e^{-\rho(T-t)} x^{-\gamma}}{\sigma^2 x \cdot (-\gamma e^{-\rho(T-t)} x^{-\gamma - 1})} = \frac{(\mu - r)}{\gamma \sigma^2}
$$

**For $\gamma = 2$:**

$$
\boxed{
\pi^* = \frac{\mu - r}{2 \sigma^2} = \frac{0.05}{2 \times 0.04} = \frac{0.05}{0.08} = 0.625
}
$$

So the optimal portfolio weight is **62.5% in the risky asset** (independent of time and wealth—this is the myopic portfolio for CRRA).

**Substituting into HJB:**

Plug $\pi^*$, V_x, and V_xx back into the HJB:

$$
\rho V + x\left[\frac{\mu - r}{\gamma \sigma^2}(\mu - r) + r\right] V_x + \frac{1}{2} x^2 \left(\frac{\mu - r}{\gamma \sigma^2}\right)^2 \sigma^2 V_{xx} = 0
$$

Simplify the drift term:

$$
x\left[\frac{(\mu - r)^2}{\gamma \sigma^2} + r\right] V_x
$$

And the diffusion term:

$$
\frac{1}{2} x^2 \frac{(\mu - r)^2}{\gamma^2 \sigma^2} V_{xx}
$$

Combine with $V_x = e^{-\rho(T-t)} x^{-\gamma}$ and $V_{xx} = -\gamma e^{-\rho(T-t)} x^{-\gamma - 1}$:

$$
\rho V + x\left[\frac{(\mu - r)^2}{\gamma \sigma^2} + r\right] e^{-\rho(T-t)} x^{-\gamma} - \frac{1}{2} x^2 \frac{(\mu - r)^2}{\gamma^2 \sigma^2} \cdot \gamma e^{-\rho(T-t)} x^{-\gamma - 1} = 0
$$

Simplify:

$$
\rho V + e^{-\rho(T-t)} x^{1-\gamma}\left[\frac{(\mu - r)^2}{\gamma \sigma^2} + r - \frac{(\mu - r)^2}{2\gamma \sigma^2}\right] = 0
$$

$$
\rho V + e^{-\rho(T-t)} x^{1-\gamma}\left[\frac{(\mu - r)^2}{2\gamma \sigma^2} + r\right] = 0
$$

Since $V = e^{-\rho(T-t)} \frac{x^{1-\gamma}}{1-\gamma}$, the requirement $\rho V = -e^{-\rho(T-t)} x^{1-\gamma}[\ldots]$ becomes

$$
\frac{\rho}{1-\gamma} = -\left[\frac{(\mu - r)^2}{2\gamma \sigma^2} + r\right]
$$

$$
\rho = -(1 - \gamma)\left[\frac{(\mu - r)^2}{2\gamma \sigma^2} + r\right] = (\gamma - 1)\left[\frac{(\mu - r)^2}{2\gamma \sigma^2} + r\right]
$$

**For $\gamma = 2$:**

$$
\rho = (2 - 1)\left[\frac{0.05^2}{2 \times 2 \times 0.04} + 0.03\right] = +1 \times \left[\frac{0.0025}{0.16} + 0.03\right]
$$

$$
= +1 \times [0.015625 + 0.03] = +0.045625
$$

**So $\rho \approx +0.046$** (positive because $\gamma \gt 1$). Sanity check: with $\rho \gt 0$, the prefactor $e^{-\rho(T-t)}$ is largest (= 1) at the terminal $t = T$ and smallest (= $e^{-\rho T}$) at $t = 0$. So $V(x,t) = e^{-\rho(T-t)} x^{1-\gamma}/(1-\gamma)$ matches the terminal condition $V(x, T) = u(x)$ exactly, and is *less negative* (closer to zero) for earlier $t$. Intuition: more remaining time gives the agent more opportunity to grow wealth — and since utility is negative for $\gamma \gt 1$, "more opportunity" means less-negative utility. The sign of $\rho$ flips with $(\gamma - 1)$; for $\gamma \lt 1$ it would be negative.

**Optimal Control (Final Form):**

$$
\boxed{
\pi^* = \frac{\mu - r}{\gamma \sigma^2} = \frac{0.08 - 0.03}{2 \times 0.04} = 0.625
}
$$

<a id="exercise-32-7-c"></a>
### Part (c): Sharpe Ratio Effect and Limiting Behavior

**Wealth Growth Rate:**

Under the optimal policy $\pi^*$, the wealth drift is:

$$
\mu_X = X[\pi^*(\mu - r) + r] = X\left[\frac{\mu - r}{\gamma \sigma^2}(\mu - r) + r\right] = X\left[\frac{(\mu - r)^2}{\gamma \sigma^2} + r\right]
$$

**Dependence on Sharpe Ratio:**

The excess growth rate (above r) is:

$$
\mu_X - rX = X \frac{(\mu - r)^2}{\gamma \sigma^2} = X \frac{(\text{Sharpe})^2}{\gamma}
$$

**Interpretation:** The wealth growth rate increases **quadratically** with the Sharpe ratio $(\mu - r)/\sigma$. This is because:
- Higher Sharpe → better risk-adjusted return.
- Optimal $\pi^*$ scales linearly with Sharpe.
- Growth rate scales with $\pi \times (\mu - r)$, so **quadratically** overall.

**Limit as $\gamma \to \infty$ (Extreme Risk Aversion):**

$$
\pi^* = \frac{\mu - r}{\gamma \sigma^2} \to 0   \text{as } \gamma \to \infty
$$

**Interpretation:** An infinitely risk-averse investor holds **no risky asset**—allocates 100% to the risk-free bond. This makes intuitive sense: any risky exposure is unacceptable.

**Economic Intuition:**

- **Low $\gamma$** (risk-tolerant): High equity allocation, leverage possible.
- **$\gamma = 1$** (log utility): $\pi^* = (\mu - r)/\sigma^2$, the Kelly criterion.
- **$\gamma = 2$** (our case): 62.5% equity.
- **High $\gamma$** (risk-averse): Low equity, approaching 0% as $\gamma \to \infty$.

---

**Key Takeaways:**

1. **HJB equation**: PDE with supremum over control $\pi$.
2. **Optimal portfolio**: $\pi^* = (\mu - r)/(\gamma \sigma^2)$, constant over time and wealth (myopic).
3. **Sharpe ratio**: Growth rate increases **quadratically** with Sharpe.
4. **Risk aversion**: $\gamma \to \infty$ → $\pi^* \to 0$ (no risky asset).
5. **Verification theorem**: Guess a solution, verify it satisfies HJB + boundary conditions.

---

<a id="exercise-32-8"></a>
## Exercise 32.8: Tail Dependence vs Linear Correlation

### Setup and Context

This is where correlation breaks down as a risk measure. Two portfolios can have the same correlation but completely different crisis behavior. Let me show you why your risk manager needs to understand copulas, not just correlation.

**Given:**
- Two assets with $\rho = 0.30$
- Model 1: Gaussian copula
- Model 2: t-copula with $\nu = 4$ degrees of freedom

<a id="exercise-32-8-a"></a>
### Part (a): Gaussian Copula Tail Dependence

**Definition of Upper Tail Dependence:**

$$
\lambda_U = \lim_{u \to 1^-} P(U_2 \gt u \mid U_1 \gt u)
$$

where U_1, U_2 are uniform marginals from the copula.

**For Gaussian Copula:**

The Gaussian copula is:

$$
C(u_1, u_2) = \Phi_\rho(\Phi^{-1}(u_1), \Phi^{-1}(u_2))
$$

where $\Phi_\rho$ is the bivariate standard normal CDF with correlation $\rho$, and $\Phi^{-1}$ is the standard normal quantile function.

**Computing $\lambda_U$:** A standard result is that the Gaussian copula has zero upper-tail dependence for any $\rho \lt 1$:

$$
\lambda_U = \lim_{u\to 1^-} P(U_2 \gt u \mid U_1 \gt u) = 0,   \rho \lt 1.
$$

**Result:**

$$
\boxed{\lambda_U = 0 \text{ for Gaussian copula with } \rho \lt 1}
$$

**Why?**

Gaussian tails decay exponentially fast (e^-z^2/2). The probability of *both* variables being in the extreme tail is **exponentially smaller** than one variable alone. As you go further into the tail, joint extremes become vanishingly rare.

**Economic interpretation:** Under a Gaussian model, when Asset 1 crashes, Asset 2 is unlikely to crash simultaneously—even with positive correlation. This is **empirically false** in financial crises (everything crashes together).

<a id="exercise-32-8-b"></a>
### Part (b): t-Copula Tail Dependence

**Given:** $\lambda_U \approx 0.16$ for t-copula with $\nu = 4$, $\rho = 0.30$ (some desk quotes round up to 17%). A closed-form expression is

$$
\lambda_U = 2  T_{\nu+1}\left(-\sqrt{\frac{(\nu+1)(1-\rho)}{1+\rho}}\right),
$$

where $T_{\nu+1}$ is the CDF of a Student-t with $\nu+1$ degrees of freedom.

**Why This Matters:**

The t-distribution has **polynomial tails**: $P(X \gt x) \sim x^{-\nu}$ for large x. These decay much slower than Gaussian tails.

**Key Insight:**

With $\lambda_U \approx 0.16$, there's roughly a **16% probability** that Asset 2 is in the extreme tail (> 99th percentile) *given that* Asset 1 is also in the extreme tail.

Compare:
- **Gaussian copula**: $\lambda_U = 0$ → essentially no joint tail events.
- **t-copula**: $\lambda_U \approx 0.16$ → about 16% conditional probability of joint extremes.

**Real-World Impact:**

Consider a portfolio of two strategies, each with 99% VaR of USD 1M (i.e., 1% chance of losing > USD 1M on each).

- **Independent or Gaussian copula**: Joint tail events are extremely rare. Portfolio VaR $\approx$ sum of individual VaRs.
- **t-copula with $\lambda_U \approx 0.16$**: There's a meaningful probability both strategies blow up simultaneously. Portfolio VaR is **much higher** because losses cluster in stress scenarios.

**Example:**

In 2008, many "diversified" portfolios assumed Gaussian copulas. When Lehman collapsed:
- Equities: -40%
- Credit: -30%
- Commodities: -35%
- "Safe" bonds: Even these sold off due to liquidity needs.

Correlation was 0.30 in normal times, but **tail dependence** was much higher. Gaussian models catastrophically underestimated portfolio risk.

<a id="exercise-32-8-c"></a>
### Part (c): Non-Technical Memo to Risk Manager

**To:** Risk Management Committee  
**From:** Quantitative Risk Team  
**Re:** Why 0.30 Correlation Isn't the Whole Story

You've asked why our t-copula model gives 18% higher (illustrative) VaR than the Gaussian model, despite both using a 0.30 correlation. The short answer: **correlation measures average co-movement, but tail dependence measures crisis co-movement—and they're different.**

Think of correlation as describing how assets move together on a *typical* day. A 0.30 correlation means when Asset A is up 1%, Asset B is up 0.3% on average. This works fine in normal markets.

But in a crisis—say, the bottom 0.1% of days—the Gaussian model assumes assets behave independently in the tail. The math says: "Even though they're correlated normally, extreme crashes are so rare they won't happen together." This is empirically wrong. In 2008, nearly every asset class crashed simultaneously.

The t-copula captures **tail dependence**: the tendency for assets to crash together in extreme markets, even if their normal-time correlation is modest. With our parameters, there's roughly a 16% chance Asset B is in its worst 1% of outcomes *given that* Asset A is also in its worst 1%. The Gaussian model says this probability is essentially zero.

That (illustrative) 18% VaR difference reflects the cost of simultaneous crashes. For a \$100M portfolio, that's \$1.8M more capital we need to hold under stress. This isn't conservative accounting—it's realistic recognition that correlations **increase** during crises, even though the correlation *parameter* stays at 0.30.

**Bottom line:** Correlation is not enough. We must model how assets behave in the tails, where it matters most.

---

**Key Takeaways:**

1. **Gaussian copula**: $\lambda_U = 0$ (no tail dependence) for $\rho \lt 1$.
2. **t-copula**: Positive tail dependence ($\lambda_U \approx 0.16$) captures joint extremes.
3. **Same correlation, different crisis behavior**: Correlation alone is insufficient for tail risk.
4. **Risk governance**: Many frameworks emphasize tail-aware measures (ES, stress tests) and tail dependence diagnostics beyond correlation.

---

<a id="exercise-32-9"></a>
## Exercise 32.9: Carr–Madan Damping Parameter Selection

### Setup and Context

The Carr–Madan FFT method is a workhorse for option pricing, but there's a subtle issue: the call payoff isn't integrable without damping. Let me show you why we need $\alpha \gt 0$ (in practice often $\alpha \in [1,2]$) and how to choose it.

<a id="exercise-32-9-a"></a>
### Part (a): Convergence Condition for α > 0

**The Problem:**

We want to compute the Fourier transform of the call price as a function of log-strike:

$$
C(k) = \mathbb{E}[(S_T - K)^+] = \mathbb{E}[(e^{x_T} - e^k)^+]
$$

where $k = \log(K/S_0)$ and $x_T = \log(S_T/S_0)$.

**Damped Transform:**

Define $C_\alpha(k) = e^{\alpha k} C(k)$. We need:

$$
\int_{-\infty}^{\infty} |C_\alpha(k)| dk \lt \infty
$$

**Behavior at the tails (with discounting):**

We work with discounted prices: $C(k) = e^{-rT}   \mathbb{E}[(e^{x_T} - e^k)^+]$.

- As $k \to +\infty$ (deep OTM), C(k) → 0 rapidly; this tail is not restrictive for damping.
- As $k \to -\infty$ (deep ITM), $C(k) \to e^{-rT}  \mathbb{E}[e^{x_T}] - e^{-rT} e^k$. Under risk-neutral dynamics with dividend yield q, $\mathbb{E}[e^{x_T}] = e^{(r-q)T}$, so C(k) → e^-qT - e^-rT e^k, i.e., it tends to a positive constant.

**With Damping:** $C_\alpha(k) = e^{\alpha k} C(k)$ behaves like $e^{\alpha k}$ times a constant as $k \to -\infty$. Hence

$$
\int_{-\infty}^{k_0} e^{\alpha k}   dk \lt \infty   \Longleftrightarrow   \alpha \gt 0.
$$

The OTM tail at $+\infty$ already decays, so it imposes no additional constraint.

**Conclusion:**

$$
\boxed{\alpha \gt 0 \text{ ensures integrability of the damped call } C_\alpha(k).}
$$

**Note on damping conventions.** The exercise prompt phrases the integrability condition for a slightly different integrand, $\int e^{\alpha k} (e^k - e^{-k})^+ e^{iuk} dk$, and asks for $\alpha \gt 1$. That integrand grows like $e^k$ as $k \to +\infty$ (from the payoff itself, not from the discounted call price), so requiring $e^{\alpha k}\cdot e^k$ to be integrable on $k \to +\infty$ would actually need $\alpha + 1 \lt 0$ — i.e., a different sign convention. The form above ($\alpha \gt 0$ for the discounted call $C(k)$) is the standard Carr–Madan convention used in production code; we keep it because the rest of the FFT pipeline (and the empirical $\alpha = 1.5$ rule used in part (c)) is built on this convention. The discrepancy with the prompt is a notational one: in practice $\alpha \approx 1.5$ — comfortably greater than 1 — is the value used either way.

<a id="exercise-32-9-b"></a>
### Part (b): Damping Error Amplification

**Damping Factor:**

The recovered call price is:

$$
C(k) = e^{-\alpha k} C_\alpha(k)
$$

After FFT, we multiply by $e^{-\alpha k}$ to "undo" the damping.

**Error amplification factor:**

If there's any error in the transform (truncation, discretization), it's amplified/attenuated by $e^{-\alpha k}$.

For $\alpha = 2.0$:

1. **ATM (k = 0):**

$$
e^{-\alpha k} = e^{0} = 1.00
$$

No amplification at ATM.

2. **20% OTM (k = 0.2 or K = 1.22 S_0):**

$$
e^{-2.0 \times 0.2} = e^{-0.4} \approx 0.670
$$

Numerical errors are **attenuated by 33%** (factor 0.67) before undamping.

3. **20% ITM (k = -0.2 or K = 0.82 S_0):**

$$
e^{-2.0 \times (-0.2)} = e^{0.4} \approx 1.492
$$

Numerical errors are **amplified by 49%** (factor 1.49) when undamping.

**Summary:**

| k | Strike    | Bias Factor $e^{-\alpha k}$ |
|-------|-----------|-------------------------------|
| 0     | ATM       | 1.00                          |
| 0.2   | 20% OTM   | 0.670                         |
| -0.2  | 20% ITM   | 1.49                          |

**Interpretation:** Damping $\alpha = 2.0$ strongly scales the error field after undamping: ITM regions amplify numerical errors, OTM regions attenuate them. The damping itself does not bias the true solution; it rescales discretization/truncation errors.

**Practical Choice:** $\alpha = 1.5$ is a good compromise—enough damping for integrability, but not too much bias.

<a id="exercise-32-9-c"></a>
### Part (c): Damping Sign Flip for Puts

**Call Damping:** We use $\alpha \gt 0$ (positive, typically $\alpha \approx 1.5$) to damp the ITM growth as $k \to -\infty$.

**Put Payoff:**

$$
P(k) = \mathbb{E}[(K - S_T)^+] = \mathbb{E}[(e^k - e^{x_T})^+]
$$

For large k (deep ITM for puts), the put value grows:

$$
P(k) \sim e^k   (k \to +\infty)
$$

**Damping for Puts:**

We need $e^{\alpha k} P(k)$ to be integrable as $k \to +\infty$:

$$
e^{\alpha k} \cdot e^k = e^{(\alpha + 1)k} \to 0 \implies \alpha + 1 \lt 0 \implies \alpha \lt -1
$$

Typically, we use $\alpha = -1.5$ for puts (by convention, taking the magnitude).

**Symmetry:**

- **Calls**: ITM for k < 0 (low strikes) → need $\alpha \gt 0$ to damp.
- **Puts**: ITM for k > 0 (high strikes) → need $\alpha \lt -1$ to damp.

The sign flip reflects the fact that calls and puts have opposite moneyness: what's ITM for a call is OTM for a put, and vice versa.

**Practical Note:** Some implementations use put–call parity to price puts from calls, avoiding the need for separate damping.

---

**Key Takeaways:**

1. **Convergence**: $\alpha \gt 0$ for calls (damps ITM growth as $k \to -\infty$).
2. **Error amplification**: $\alpha = 2.0$ gives factors 1.00 (ATM), 0.67 (20% OTM), 1.49 (20% ITM).
3. **Puts**: Use $\alpha \lt -1$ (typically -1.5) due to opposite moneyness.
4. **Production**: $\alpha = 1.5$ is standard for calls; validate with analytic benchmarks for a few strikes.

---

<a id="exercise-32-10"></a>
## Exercise 32.10: COS Method Truncation Range

### Setup and Context

The COS method is powerful for option pricing—it converges exponentially fast. But you need to set the truncation range [a, b] carefully. Too narrow, and you lose probability mass; too wide, and convergence slows. Let's do this right.

**Given:**
- Heston parameters: v_0 = 0.04, $\kappa = 2.0$, $\theta = 0.04$, $\xi = 0.30$, T = 1.0

<a id="exercise-32-10-a"></a>
### Part (a): Truncation Range Selection

**Log-Price Distribution:**

Under Heston, the log-price $x_T = \log(S_T / S_0)$ is approximately normal for practical purposes (especially for T = 1 year with mean-reverting variance).

**Moments:**

The mean and variance of x_T are:

$$
\mathbb{E}[x_T] \approx (r - q - \tfrac{1}{2}\bar{v}) T
$$

where $\bar{v}$ is the average variance over [0, T]:

$$
\bar{v} \approx \theta + (v_0 - \theta) \frac{1 - e^{-\kappa T}}{\kappa T}
$$

For our parameters:

$$
\bar{v} = 0.04 + (0.04 - 0.04) \frac{1 - e^{-2}}{2} = 0.04
$$

(Since $v_0 = \theta$, variance is constant.)

The variance of x_T:

$$
\text{Var}(x_T) \approx \bar{v} T = 0.04 \times 1 = 0.04
$$

So $\sigma_x = \sqrt{0.04} = 0.20$.

**Truncation Range:**

To capture 99.99% of probability mass, we use:

$$
[a, b] = [\mathbb{E}[x] - L \sigma_x, \mathbb{E}[x] + L \sigma_x]
$$

For a normal distribution, 99.99% of mass lies within $\approx 3.89$ standard deviations (from $\Phi(3.89) \approx 0.99995$ one-sided, so two-sided coverage is $1 - 2(1 - \Phi(3.89)) \approx 0.99990 \approx 99.99\\%$).

$$
\boxed{L = 4.0 \text{ (conservative choice)}}
$$

**Numerical Values:**

Assuming r = 0.05 and q = 0:

$$
\mathbb{E}[x] \approx (0.05 - 0.5 \times 0.04) \times 1 = 0.03
$$

$$
[a, b] = [0.03 - 4 \times 0.20, 0.03 + 4 \times 0.20] = [-0.77, 0.83]
$$

**Range width**: b - a = 1.60.

<a id="exercise-32-10-b"></a>
### Part (b): Error Reduction from Doubling N

**Convergence:**

The COS method exhibits spectral (exponential) convergence in N for sufficiently smooth characteristic functions on a fixed [a,b]. Doubling N typically reduces the truncation/projection error by an exponential factor whose constant depends on the width b-a and model regularity.

**Practical guidance:** For ranges of width $\sim 1.5$–2.0 in many equity models, N=128 is usually beyond double-precision needs; increasing N further yields negligible improvements relative to floating-point limits. Always validate by monitoring convergence of prices/Greeks as N increases.

<a id="exercise-32-10-c"></a>
### Part (c): COS vs FFT Efficiency

**COS Method (128 terms, no FFT):**

- For a **single strike**, evaluate an O(N)-term cosine series (here N=128), including trig/vector ops.
- **Cost**: $~O(N)$ arithmetic plus characteristic function evaluations.

**Carr–Madan FFT (4096 points):**

- FFT of 4096 points: $O(N \log N) = 4096 \times 12 \approx 50{,}000$ flops.
- Delivers prices for **all 4096 strikes** simultaneously.
- **Cost per strike**: $50{,}000 / 4096 \approx 12$ flops (amortized).

**Single Strike:**

- **COS**: ~128 operations → faster.
- **FFT**: ~50,000 operations (overkill for 1 strike).

**Winner: COS.**

**100 Strikes:**

- **COS**: $100 \times 128 = 12{,}800$ operations (compute each strike separately).
- **FFT**: ~50,000 operations (compute once, extract 100 strikes).

**Winner: COS** (12,800 < 50,000).

**Crossover Point:**

$$
\text{Break-even:}   N_{\text{strikes}} \times 128 = 50{,}000 \implies N_{\text{strikes}} \approx 390
$$

For **fewer than ~400 strikes**, COS is faster. For **more strikes**, FFT wins.

**Important caveat:** This analysis ignores characteristic function (CF) evaluation costs. For complex models (e.g., Heston, rough vol), CF evaluation dominates, making the break-even point less relevant. In practice, both methods are fast once CFs are computed.

**Production Note:**

- **Smile calibration** (10–30 strikes): Use COS.
- **Full surface** (500+ strikes): Use FFT.
- **Greeks**: COS allows easy differentiation (just differentiate the series).

---

**Key Takeaways:**

1. **Truncation range**: L = 4 (≈99.99% coverage) gives [a, b] = [-0.77, 0.83] for our parameters.
2. **Convergence**: COS has spectral convergence; for typical ranges, N=128 is often at floating-point limits.
3. **COS vs FFT**: COS wins for single/few strikes; FFT wins for > 400 strikes.
4. **Practical choice**: For typical vol surface calibration (20 strikes), COS is faster and more flexible.

---

## Summary

These 10 foundational exercises cover the core numerical infrastructure you need for production quantitative finance:

**Linear Algebra & PDEs (1-2):**
- Thomas algorithm for tridiagonal systems (1D PDEs)
- Preconditioning strategies for iterative solvers (2D PDEs)

**Numerical Stability (3):**
- Floating-point arithmetic pitfalls and stable reformulations
- Compensated summation for Monte Carlo

**Dynamic Programming & Control (4, 6-7):**
- Bellman recursion for discrete liquidation problems
- Almgren–Chriss execution with urgency calibration
- HJB equations and verification for portfolio optimization

**Tail Risk & Extreme Values (5, 8):**
- GPD vs GEV for extreme value modeling
- Tail dependence and copulas beyond correlation

**Fourier Methods (9-10):**
- Carr–Madan damping parameter selection
- COS method truncation and efficiency comparisons

Each solution emphasizes **practical implementation**, **diagnostic checks**, and **economic intuition**—the three pillars of production quant work. As you tackle the advanced exercises (11-20), you'll combine these building blocks into integrated systems: calibration pipelines, risk engines, and production pricers.

**Keep these principles in mind:**
1. **Validate relentlessly**: Residuals, diagonal dominance, parameter stability.
2. **Understand trade-offs**: Speed vs accuracy, bias vs variance, memory vs compute.
3. **Communicate clearly**: Risk managers and traders need intuition, not just equations.

Now you're ready for the synthesis problems. Let's build something production-grade.

---
