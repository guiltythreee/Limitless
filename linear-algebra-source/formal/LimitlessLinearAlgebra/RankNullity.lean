import Mathlib.Data.Real.Basic
import Mathlib.LinearAlgebra.FiniteDimensional.Lemmas

namespace LimitlessLinearAlgebra

open Module

/--
The rank–nullity statement taught in the Linear Algebra lesson
`rank-nullity`: the dimension of the image plus the dimension of the
kernel equals the dimension of the domain.

The proof uses Mathlib's kernel-checked finite-dimensional theorem rather
than introducing a second foundational proof into the course source.
-/
theorem rank_nullity
    {V W : Type*}
    [AddCommGroup V] [Module ℝ V] [Module.Finite ℝ V]
    [AddCommGroup W] [Module ℝ W]
    (f : V →ₗ[ℝ] W) :
    finrank ℝ (LinearMap.range f) + finrank ℝ (LinearMap.ker f) =
      finrank ℝ V := by
  exact f.finrank_range_add_finrank_ker

/--
Formal check of the lesson's worked example "Counting dimensions":
a 7-dimensional domain and a 3-dimensional image imply a
4-dimensional kernel.
-/
theorem counting_dimensions_example
    {V W : Type*}
    [AddCommGroup V] [Module ℝ V] [Module.Finite ℝ V]
    [AddCommGroup W] [Module ℝ W]
    (f : V →ₗ[ℝ] W)
    (hV : finrank ℝ V = 7)
    (hr : finrank ℝ (LinearMap.range f) = 3) :
    finrank ℝ (LinearMap.ker f) = 4 := by
  have h := rank_nullity f
  rw [hV, hr] at h
  have hfour : 3 + 4 = 7 := rfl
  exact Nat.add_left_cancel (h.trans hfour.symm)

end LimitlessLinearAlgebra
