import Mathlib.LinearAlgebra.Matrix.Rank

namespace LimitlessLinearAlgebra

/--
Formal counterpart of the rank–nullity statement in the Limitless lesson
`rank-nullity`.  The finite row and column index types model an m × n
matrix over the rational field.  The matrix rank is the dimension of its
column range, and the kernel is the null space of its induced linear map.
-/
theorem rank_nullity_matrix
    {m n : Type*} [Fintype m] [Fintype n]
    (A : Matrix m n ℚ) :
    A.rank + Module.finrank ℚ A.mulVecLin.ker = Fintype.card n := by
  calc
    A.rank + Module.finrank ℚ A.mulVecLin.ker
        = Module.finrank ℚ A.mulVecLin.range + Module.finrank ℚ A.mulVecLin.ker := by
            rw [← Matrix.finrank_range_mulVecLin]
    _ = Module.finrank ℚ (n → ℚ) :=
      LinearMap.finrank_range_add_finrank_ker A.mulVecLin
    _ = Fintype.card n := Module.finrank_fintype_fun_eq_card

/--
The numerical example used in the lesson follows immediately: a matrix with
seven columns and rank three has a four-dimensional null space.
-/
theorem seven_columns_rank_three_have_nullity_four
    (A : Matrix (Fin 4) (Fin 7) ℚ)
    (h_rank : A.rank = 3) :
    Module.finrank ℚ A.mulVecLin.ker = 4 := by
  have h := rank_nullity_matrix A
  have h' : 3 + Module.finrank ℚ A.mulVecLin.ker = 3 + 4 := by
    simpa [h_rank] using h
  exact Nat.add_left_cancel h'

end LimitlessLinearAlgebra
