import Lake

open Lake DSL

package «limitless-probability-events» where
  leanOptions := #[⟨`autoImplicit, false⟩]

require mathlib from git "https://github.com/leanprover-community/mathlib4" @ "125ee4318129ae029f5e054c0f21b5fd6f34492b"

@[default_target]
lean_lib LimitlessProbability
