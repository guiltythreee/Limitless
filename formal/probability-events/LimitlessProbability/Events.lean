import Mathlib.MeasureTheory.Measure.Basic

/-!
# Probability: Events and set algebra

This file formalises selected results already taught by the Probability course.
It is an author/reviewer verification aid, not a replacement for the learner-facing
lessons or a required learner tool.
-/

universe u

namespace LimitlessProbability.Events

/-- An event over an outcome space is a set of outcomes. -/
abbrev Event (Ω : Type u) := Set Ω

/-- Two events are mutually exclusive exactly when their intersection is empty. -/
def MutuallyExclusive {Ω : Type u} (A B : Event Ω) : Prop :=
  Disjoint A B

/-- Union is commutative: the order in which two events are named is immaterial. -/
theorem event_union_comm {Ω : Type u} (A B : Event Ω) :
    A ∪ B = B ∪ A :=
  Set.union_comm A B

/-- Intersection distributes over union. -/
theorem event_inter_union_distrib {Ω : Type u} (A B C : Event Ω) :
    A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) :=
  Set.inter_union_distrib_left A B C

/-- De Morgan's law for the union of two events. -/
theorem event_compl_union {Ω : Type u} (A B : Event Ω) :
    (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ :=
  Set.compl_union A B

/-- The event difference is the intersection with the complement. -/
theorem event_difference_eq_inter_compl {Ω : Type u} (A B : Event Ω) :
    A \ B = A ∩ Bᶜ := by
  ext ω
  simp

/-- Mutual exclusivity is symmetric. -/
theorem mutually_exclusive_symm {Ω : Type u} {A B : Event Ω}
    (h : MutuallyExclusive A B) : MutuallyExclusive B A :=
  h.symm

/-- A measure is additive over two disjoint measurable events. -/
theorem measure_union_of_mutually_exclusive
    {Ω : Type u} [MeasurableSpace Ω]
    (μ : MeasureTheory.Measure Ω) (A B : Event Ω)
    (hB : MeasurableSet B) (hDisjoint : MutuallyExclusive A B) :
    μ (A ∪ B) = μ A + μ B :=
  MeasureTheory.measure_union hDisjoint hB

end LimitlessProbability.Events
