import Lake
open Lake DSL

package limitlessLinearAlgebraFormal where
  version := v!"0.1.0"

require mathlib from git "https://github.com/leanprover-community/mathlib4" @ "b19a33db3379b26e9dd8e640ee93c4f0548fca0a"

@[default_target]
lean_lib LimitlessLinearAlgebra
