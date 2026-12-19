import type { TopicSource } from "../../mt203/types";

/**
 * MT203 — Topic 7: Polymer Chemistry of Proteins
 * Source: Module 1 §5. 17 questions.
 */
const T7: TopicSource = {
  id: "t7",
  module: "m1",
  title: "Polymer Chemistry of Proteins",
  subtitle: "Topic 7 · natural polyamides: structure levels, collagen, keratin, fibroin",
  subs: [
    { id: "T7.1", title: "Amino acids & the peptide bond" },
    { id: "T7.2", title: "Primary → quaternary structure" },
    { id: "T7.3", title: "Collagen, keratin, fibroin, gelatin" },
    { id: "T7.4", title: "Denaturation, cross-linking, uses" },
  ],
  questions: [
    {
      id: "t7-01",
      type: "recall",
      diff: 1,
      text: "Proteins are natural polymers whose repeat linkage is the:",
      options: [
        {
          label: "a",
          text: "ester bond",
        },
        {
          label: "b",
          text: "ether bond",
        },
        {
          label: "c",
          text: "amide (peptide) bond, –CO–NH–",
        },
        {
          label: "d",
          text: "C–C single bond",
        }
      ],
      answer: "c",
      why: "Amino acids join through the **amide (peptide) linkage** between the carboxyl group of one residue and the amino group of the next. The linkage is chemically the same functional group found in synthetic polyamides such as nylon.",
      distractors: {
        a: "An ester linkage is formed from carboxylic-acid and alcohol groups, not the amino-acid backbone linkage.",
        b: "An ether linkage contains C–O–C and is not the peptide bond.",
        d: "The backbone linkage between amino-acid residues is –CO–NH–, not a direct C–C bond.",
      },
      tags: ["revision"],
    },
    {
      id: "t7-02",
      type: "match",
      diff: 2,
      text: "Match each level of protein structure with its description.",
      tableRows: [
        ["1", "Primary", "", "(i) amino-acid sequence"],
        ["2", "Secondary", "", "(ii) α-helix / β-sheet, held by H-bonds"],
        ["3", "Tertiary", "", "(iii) overall 3-D fold of one chain"],
        ["4", "Quaternary", "", "(iv) assembly of several folded chains"],
      ],
      options: [
        { label: "a", text: "1-i, 2-ii, 3-iii, 4-iv" },
        { label: "b", text: "1-ii, 2-i, 3-iv, 4-iii" },
        { label: "c", text: "1-i, 2-ii, 3-iv, 4-iii" },
        { label: "d", text: "1-iii, 2-iv, 3-i, 4-ii" },
      ],
      answer: "a",
      why: "Primary structure is the amino-acid sequence; secondary structure includes local α-helices and β-sheets; tertiary structure is the overall fold of one polypeptide; quaternary structure describes assembly of multiple folded chains.",
      distractors: {
        b: "This swaps primary with secondary and tertiary with quaternary.",
        c: "This incorrectly assigns the multi-chain assembly to tertiary structure and the single-chain fold to quaternary structure.",
        d: "This mismatches all four structural levels.",
      },
      tags: ["revision"],
    },
    {
      id: "t7-03",
      type: "concept",
      diff: 2,
      text: "A synthetic polypeptide folds into a right-handed helix with about 3.6 residues per turn. It keeps this shape even when every cysteine is replaced by alanine and no second chain is present. Which interaction mainly stabilises the helix?",
      options: [
        {
          label: "a",
          text: "Backbone N–H···O=C hydrogen bonds between each residue and one about four positions further along the same chain",
        },
        {
          label: "b",
          text: "Disulfide bridges between cysteine side chains that tie successive turns of the helix firmly to each other",
        },
        {
          label: "c",
          text: "Van der Waals contacts between the side chains, which supply the main driving force holding the coil together",
        },
        {
          label: "d",
          text: "Hydrogen bonds from backbone groups to those on neighbouring parallel chains lying side by side in a pleated array",
        }
      ],
      answer: "a",
      why: "The helix has about 3.6 residues per turn, and each C=O accepts a hydrogen bond from the N–H roughly four residues ahead on the same chain. This repeating backbone pattern needs no cysteine and no second chain.",
      distractors: {
        b: "Disulfide bridges can cross-link chains, but the helix persists with no cysteine present, so they cannot be what mainly stabilises it.",
        c: "Van der Waals packing helps overall folding, but it is not the repeating interaction that defines and stabilises the helical backbone.",
        d: "Inter-chain hydrogen bonding between side-by-side strands describes the beta-sheet, and the question specifies a single chain, so this is the wrong structure.",
      },
      concept: "α-helix: intrachain H-bonds, 3.6 residues/turn",
      tags: ["revision"],
      misconceptions: {
        b: {
          tag: "disulfide-stabilises-helix",
          kind: "conceptual",
        },
        c: {
          tag: "van-der-waals-main-force",
          kind: "conceptual",
        },
        d: {
          tag: "helix-sheet-hbond-swap",
          kind: "observation",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t7-04",
      type: "compare",
      diff: 2,
      text: "Wool keratin is rich in the α-helix, while silk fibroin is rich in the β-sheet. Which statement correctly contrasts these two secondary structures?",
      options: [
        {
          label: "a",
          text: "The helix is held by hydrogen bonds between separate chains, whereas the sheet is held by hydrogen bonds within one folded chain",
        },
        {
          label: "b",
          text: "Both structures owe their stability mainly to disulfide bridges between cysteine residues, which explains why wool and silk are strong",
        },
        {
          label: "c",
          text: "The sheet is the characteristic structure of collagen, whose three chains wind into a rope-like triple helix, and silk contains none",
        },
        {
          label: "d",
          text: "The helix is a coil with N–H···O=C bonds inside one chain, while the sheet has extended strands bonded to neighbouring strands",
        }
      ],
      answer: "d",
      why: "In the α-helix, backbone hydrogen bonds close within a single coiled chain. In a β-sheet, extended strands lie side by side with backbone hydrogen bonds between neighbours, which may be on the same or different chains.",
      concept: "helix = intra · sheet = inter",
      tags: ["confused"],
      distractors: {
        a: "This swaps the two patterns: the helix bonds within one chain and the sheet bonds between adjacent strands, so the locations are reversed.",
        b: "Disulfide bridges are covalent links that matter in keratin networks, but neither secondary structure is defined by them; both rely on backbone hydrogen bonds.",
        c: "Collagen is the triple-helix protein and is not the defining beta-sheet example; silk fibroin is the classic beta-sheet protein, so this is wrong.",
      },
      misconceptions: {
        a: {
          tag: "helix-sheet-hbond-swap",
          kind: "conceptual",
        },
        b: {
          tag: "disulfide-defines-secondary-structure",
          kind: "conceptual",
        },
        c: {
          tag: "sheet-is-collagen",
          kind: "observation",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t7-05",
      type: "concept",
      diff: 2,
      text: "Collagen is a fibrous protein built as:",
      options: [
        { label: "a", text: "A single α-helix" },
        { label: "b", text: "A triple helix (tropocollagen) rich in glycine, proline and hydroxyproline" },
        { label: "c", text: "A random coil" },
        { label: "d", text: "A β-sheet stack" },
      ],
      answer: "b",
      why: "Three polypeptide chains form the collagen **triple helix**. Glycine at every third position permits tight packing at the centre; proline and hydroxyproline help constrain chain conformation, while hydrogen-bonding and hydration contribute to stability.",
      distractors: {
        a: "Collagen is not a single α-helix; its characteristic structure is a three-chain helix.",
        c: "A random coil lacks the ordered triple-helical structure characteristic of native fibrillar collagen.",
        d: "A β-sheet stack is characteristic of some other proteins, such as silk fibroin, not the collagen triple helix.",
      },
      concept: "Gly-X-Y repeat; glycine is mandatory in position 1",
      tags: ["revision"],
    },
    {
      id: "t7-06",
      type: "recall",
      diff: 1,
      text: "The chemical bond responsible for setting and permanent waving of hair (keratin) is the:",
      options: [
        {
          label: "a",
          text: "disulfide (–S–S–) bond",
        },
        {
          label: "b",
          text: "peptide bond",
        },
        {
          label: "c",
          text: "hydrogen bond",
        },
        {
          label: "d",
          text: "ionic bond",
        }
      ],
      answer: "a",
      why: "**Disulfide bridges** between cysteine residues (cystine) cross-link keratin. A reducing treatment converts S–S links to thiols; after reshaping, oxidation forms new disulfide links.",
      distractors: {
        b: "Peptide bonds form the protein backbone and are not selectively rearranged in ordinary hair setting or waving.",
        c: "Hydrogen bonds influence temporary styling and are disrupted by water, but they are not the principal bonds reset in a permanent wave.",
        d: "Ionic interactions contribute to protein structure but are not the covalent cross-links targeted in permanent waving.",
      },
      tags: ["revision"],
    },
    {
      id: "t7-07",
      type: "concept",
      diff: 3,
      text: "A hairdresser winds hair on rollers, applies a thioglycolate solution, rinses it off, and then applies hydrogen peroxide solution. The curl lasts for months. What chemical change in keratin gives the lasting curl?",
      options: [
        {
          label: "a",
          text: "Peptide bonds of the keratin backbone are hydrolysed by the first solution, then rejoined by the peroxide to lock the curl",
        },
        {
          label: "b",
          text: "Disulfide cross-links are reduced to thiols, then re-oxidised to disulfides in the new, curled arrangement of the chains",
        },
        {
          label: "c",
          text: "Hydrogen bonds between helices are broken by the wet solution and then permanently frozen into the curl by the heat of drying",
        },
        {
          label: "d",
          text: "Water adds across the disulfide bonds to give pairs of –SH groups, and drying afterwards removes the water to reform them",
        }
      ],
      answer: "b",
      why: "Thioglycolate is a reducing agent that cleaves keratin's S–S cross-links into –SH groups. After the hair is reshaped, the oxidising peroxide forms new S–S cross-links, which hold the curl until reduced again.",
      concept: "reduce → reshape → reoxidize",
      tags: ["confused"],
      distractors: {
        a: "Peptide bonds are strong and are not cleaved by mild thioglycolate; the chemistry targets the sulfur cross-links, not the backbone amide linkage.",
        c: "Hydrogen bonds do break and reform with water, which is why a curl relaxes when wet, but they do not give a lasting wave.",
        d: "Breaking S–S bonds needs a reducing agent supplying electrons, not simple hydration; water addition and drying do not reform disulfide cross-links.",
      },
      misconceptions: {
        a: {
          tag: "peptide-bonds-broken-in-perm",
          kind: "conceptual",
        },
        c: {
          tag: "hydrogen-bond-perm-vs-disulfide",
          kind: "conceptual",
        },
        d: {
          tag: "hydrolysis-instead-of-reduction",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t7-08",
      type: "recall",
      diff: 1,
      text: "Silk fibroin's outstanding tensile strength comes from its:",
      options: [
        {
          label: "a",
          text: "random-coil conformation",
        },
        {
          label: "b",
          text: "triple helix",
        },
        {
          label: "c",
          text: "antiparallel β-sheet structure",
        },
        {
          label: "d",
          text: "disulfide cross-links",
        }
      ],
      answer: "c",
      why: "Fibroin contains closely packed **antiparallel β-sheets**. Their extended chains and extensive inter-strand hydrogen bonding provide high tensile strength, while the structure is less extensible than the α-helical arrangement in wool keratin.",
      distractors: {
        a: "A random coil lacks the ordered, tightly packed structure responsible for fibroin's characteristic strength.",
        b: "The collagen triple helix is a different protein architecture.",
        d: "Disulfide cross-links are important in keratin, but fibroin strength is primarily associated with its β-sheet structure.",
      },
      tags: ["revision"],
    },
    {
      id: "t7-09",
      type: "concept",
      diff: 2,
      text: "Boiling an egg turns the clear albumen into an opaque white solid, yet the amino-acid sequence of its proteins is unchanged. What does this heat denaturation mainly disrupt?",
      options: [
        {
          label: "a",
          text: "The peptide bonds of the backbone, which are hydrolysed by the heat into shorter fragments and free amino acids",
        },
        {
          label: "b",
          text: "The hydrogen bonds and other weak interactions that hold the folded shape, while the peptide sequence stays intact",
        },
        {
          label: "c",
          text: "The primary structure, since heat rearranges the order of amino acids into a more compact and ordered sequence",
        },
        {
          label: "d",
          text: "Nothing chemical, because the visible change is a purely physical change of state comparable to melting a wax",
        }
      ],
      answer: "b",
      why: "Heat or acid disrupts hydrogen bonds, ionic and hydrophobic interactions that hold secondary, tertiary and quaternary structure. The covalent peptide backbone survives, so the sequence is intact but the protein unfolds and aggregates.",
      distractors: {
        a: "Peptide bonds need strong acid or enzymes and prolonged heating to hydrolyse; ordinary cooking leaves them intact, so the backbone is not what breaks.",
        c: "Primary structure is the covalent amino-acid order, and heat cannot reshuffle it; it unfolds the chain rather than resequencing it.",
        d: "Denaturation changes conformation, solubility and activity, so it has real structural meaning, and is not equivalent to a simple phase change like melting.",
      },
      concept: "denaturation = loss of conformation, not of sequence",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "denaturation-breaks-peptide-bonds",
          kind: "conceptual",
        },
        c: {
          tag: "denaturation-changes-sequence",
          kind: "conceptual",
        },
        d: {
          tag: "denaturation-is-only-physical",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t7-10",
      type: "apply",
      diff: 3,
      text: "Bone collagen is soaked, heated in water, and filtered. The clear solution sets to a wobbly gel on cooling, and the gel melts again when warmed. What conversion of collagen produces this gelatin?",
      options: [
        {
          label: "a",
          text: "Full hydrolysis splits the chains into free amino acids, which then stack through hydrogen bonds to form the gel network",
        },
        {
          label: "b",
          text: "Oxidation of disulfide bridges creates permanent covalent cross-links, so the gel stays set when it is warmed again",
        },
        {
          label: "c",
          text: "Addition polymerisation of side-chain double bonds creates a covalently cross-linked network that is stable to heating",
        },
        {
          label: "d",
          text: "Mild hydrolysis and denaturation unwind the triple helix into soluble chains that re-associate into a heat-reversible gel",
        }
      ],
      answer: "d",
      why: "Controlled hydrolysis and heat unwind collagen's triple helix into soluble gelatin chains. On cooling, segments of different chains associate into physical junction zones, forming a network that melts reversibly when warmed.",
      distractors: {
        a: "Free amino acids are far too small to form a network, so full hydrolysis would destroy the chain segments the gel depends on.",
        b: "Covalent cross-links would give a gel that does not melt, but gelatin melts on warming, and disulfide oxidation is not the conversion step.",
        c: "Collagen is a natural protein with no vinyl groups to polymerise; gelatin comes from hydrolysis and denaturation, and covalent networks would not melt.",
      },
      concept: "physical gel: heat-reversible network",
      tags: ["confused"],
      misconceptions: {
        a: {
          tag: "complete-hydrolysis-gives-gel",
          kind: "conceptual",
        },
        b: {
          tag: "gel-is-covalent-network",
          kind: "conceptual",
        },
        c: {
          tag: "protein-addition-polymerisation",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t7-11",
      type: "statement",
      diff: 2,
      text: "Which statements about protein-based materials are correct?",
      statements: [
        {
          num: 1,
          text: "Casein from milk was historically hardened with sulfur vapour to make 'galalith' buttons.",
        },
        {
          num: 2,
          text: "Zein from maize is a hydrophobic protein that is used in coatings and films.",
        },
        {
          num: 3,
          text: "Formaldehyde hardens casein by hydrolysing its peptide bonds into free amino acids.",
        },
        {
          num: 4,
          text: "Proteins are formed by addition polymerisation of amino acids, with no small molecule released.",
        }
      ],
      options: [
        {
          label: "a",
          text: "1 and 4",
        },
        {
          label: "b",
          text: "2, 3 and 4",
        },
        {
          label: "c",
          text: "2 only",
        },
        {
          label: "d",
          text: "1, 2 and 3",
        }
      ],
      answer: "c",
      why: "Only statement 2 is correct: zein is a hydrophobic maize protein used in coatings and films. Casein galalith is hardened with formaldehyde, which cross-links amine groups rather than hydrolysing, and proteins form by condensation with loss of water.",
      distractors: {
        a: "This accepts 1 and 4 and rejects 2; galalith uses formaldehyde not sulfur, and peptide formation releases water, so both are false while 2 is true.",
        b: "This correctly accepts 2 but also accepts 3 and 4; formaldehyde cross-links amines instead of hydrolysing, and proteins are condensation polymers.",
        d: "This accepts 2 but adds 1 and 3; sulfur is not the galalith hardener, and formaldehyde cross-links rather than hydrolyses peptide bonds.",
      },
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "galalith-hardened-with-sulfur",
          kind: "observation",
        },
        b: {
          tag: "formaldehyde-hydrolyses-protein",
          kind: "conceptual",
        },
        d: {
          tag: "formaldehyde-hydrolyses-protein",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t7-12",
      type: "assertreason",
      diff: 3,
      assertion: "Wool garments shrink irreversibly and 'felt' when washed in hot soapy water with agitation.",
      reason: "The overlapping cuticle scales on wool fibres create directional friction: fibres move more readily in one direction than the other. Moisture, warmth and agitation promote progressive fibre migration and entanglement, producing felting.",
      options: [
        { label: "a", text: "Both A and R are true, and R is the correct explanation of A" },
        { label: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
        { label: "c", text: "A is true, R is false" },
        { label: "d", text: "A is false, R is true" },
      ],
      answer: "a",
      why: "The cuticle scales create a directional-friction effect rather than simply interlocking like hooks. During washing, repeated movement causes fibres to migrate preferentially along the scale direction and become entangled; the resulting felted structure is difficult to reverse.",
      concept: "felting: scales + mobility",
      tags: ["revision"],
    },
    {
      id: "t7-13",
      type: "concept",
      diff: 2,
      text: "Two amino acids react as H₂N–CHR–COOH + H₂N–CHR′–COOH, giving a dipeptide plus a small molecule. Why are proteins classified as condensation polymers?",
      options: [
        {
          label: "a",
          text: "The chain grows from two distinct monomer types that alternate along the backbone in a regular pattern, as in nylon-6,6",
        },
        {
          label: "b",
          text: "Amino acids open their C=C double bonds, and the chain grows through successive additions without any by-product at all",
        },
        {
          label: "c",
          text: "The chain is built by a free-radical chain reaction that releases a small volatile molecule whenever a chain terminates",
        },
        {
          label: "d",
          text: "Each peptide bond forms by joining a –COOH and an –NH₂ group, with loss of one water molecule per link",
        }
      ],
      answer: "d",
      why: "A peptide link forms when the carboxyl group of one amino acid reacts with the amino group of another, releasing water. Repeating this step gives a polyamide backbone, which is the defining feature of condensation polymerisation.",
      distractors: {
        a: "Condensation polymerisation is defined by small-molecule loss, not by monomer count; proteins use about twenty different amino acids in varied order, not two alternating ones.",
        b: "Amino acids have no C=C bonds to open; addition polymers like polyethylene grow that way, which is the opposite mechanism from peptide bond formation.",
        c: "Proteins are not formed by free-radical chain growth, and a by-product released at termination does not make a polymer a condensation polymer.",
      },
      concept: "amide formation = condensation + H₂O",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "condensation-means-two-monomers",
          kind: "conceptual",
        },
        b: {
          tag: "amino-acids-have-double-bonds",
          kind: "conceptual",
        },
        c: {
          tag: "condensation-vs-radical-chain",
          kind: "conceptual",
        },
      },
      qsLevel: 2,
      rev: 2,
    },
    {
      id: "t7-14",
      type: "numerical",
      diff: 3,
      text: "A polypeptide contains 100 amino-acid residues. Taking the average residue molar mass as 110 g/mol, its approximate molecular weight is:",
      options: [
        { label: "a", text: "1,100 g/mol" },
        { label: "b", text: "11,000 g/mol" },
        { label: "c", text: "110,000 g/mol" },
        { label: "d", text: "5,500 g/mol" },
      ],
      answer: "b",
      why: "$M \\approx 100 \\times 110 = \\mathbf{11{,}000}$ g/mol (11 kDa). This is an estimate because actual residue masses depend on amino-acid composition and terminal groups.",
      distractors: {
        a: "1,100 g/mol corresponds to roughly 10 residues at the stated average residue mass.",
        c: "110,000 g/mol is ten times the estimate and would correspond to roughly 1,000 residues.",
        d: "5,500 g/mol is half the correct estimate and corresponds to about 50 residues.",
      },
      concept: "$M_{protein} \\approx n_{residues}\\times110$ Da",
      tags: ["numeric"],
    },
    {
      id: "t7-15",
      type: "apply",
      diff: 3,
      text: "A dairy company wants to turn the water-soluble milk protein casein into hard, water-resistant buttons, as was done in the early 1900s. Which treatment achieves this?",
      options: [
        {
          label: "a",
          text: "Blend in a plasticiser such as glycerol, which pushes the chains apart and leaves the dried material rigid",
        },
        {
          label: "b",
          text: "Cool the casein well below its Tg, so the soluble chains become covalently bonded to one another",
        },
        {
          label: "c",
          text: "Treat it with formaldehyde, which reacts with –NH₂ groups and links the chains into an insoluble network",
        },
        {
          label: "d",
          text: "Redissolve it in more water and evaporate slowly, so the chains pack into crystals that stay undissolved",
        }
      ],
      answer: "c",
      why: "Formaldehyde reacts with amino groups on neighbouring protein chains and forms methylene cross-links. The resulting 3-D network is hard and no longer dissolves in water, which is how casein-formaldehyde plastics were made.",
      distractors: {
        a: "A plasticiser spaces the chains apart and makes polymers softer and more flexible, so it would not harden or insolubilise the protein.",
        b: "Cooling below Tg freezes chain motion and makes the material glassy, but it forms no covalent bonds, so warming restores solubility and softness.",
        d: "Redissolving and drying leaves the chains uncross-linked, so they dissolve again in water; slow evaporation does not make a water-resistant network.",
      },
      concept: "protein cross-linking → insolubility & hardness",
      tags: ["revision"],
      misconceptions: {
        a: {
          tag: "plasticiser-hardens",
          kind: "conceptual",
        },
        b: {
          tag: "cooling-below-tg-crosslinks",
          kind: "conceptual",
        },
        d: {
          tag: "drying-makes-insoluble",
          kind: "conceptual",
        },
      },
      qsLevel: 3,
      rev: 2,
    },
    {
      id: "t7-16",
      type: "higher",
      diff: 4,
      text: "Collagen from cold-water fish commonly has a lower denaturation temperature than collagen from warm-water species. Which material-chemistry explanation best fits this trend?",
      options: [
        {
          label: "a",
          text: "A lower denaturation temperature reflects fewer peptide bonds, even when the triple-helix sequence is otherwise identical.",
        },
        {
          label: "b",
          text: "Hydroxyproline destabilises the triple helix, so removing it normally raises the denaturation temperature.",
        },
        {
          label: "c",
          text: "Denaturation temperature is fixed by water’s boiling point; amino-acid composition and water bridges do not matter.",
        },
        {
          label: "d",
          text: "Lower imino-acid/hydroxyproline content and less stabilising water-mediated interaction can reduce cold-adapted collagen stability.",
        }
      ],
      answer: "d",
      why: "Collagen stability depends on sequence and composition, including proline/hydroxyproline content and water-mediated interactions. Cold-adapted fish collagen commonly has less thermal stabilization, so it can denature at a lower temperature. Hydroxyproline is one contributor to stability, not the sole determinant; the full sequence and hydration environment also matter.",
      concept: "composition and thermal stability of protein materials",
      tags: [
        "reviewed"
      ],
      distractors: {
        a: "A lower denaturation temperature does not imply missing peptide bonds; collagen’s primary linkage is still the peptide bond.",
        b: "Hydroxyproline generally contributes to collagen triple-helix stability rather than universally disrupting it.",
        c: "Protein denaturation temperature depends on molecular sequence and interactions, not simply the boiling point of the solvent.",
      },
    },

    {
      id: "t7-17",
      type: "sequence",
      diff: 3,
      text: "The lecture's diagram for recombinant spider-silk protein production shows a sequence from spider genetic information to a protein product. Which order matches the diagram?",
      options: [
        { label: "a", text: "Spider genetic information → plasmid with genetic information → E. coli → fermentation → protein" },
        { label: "b", text: "Spider genetic information → E. coli → plasmid with genetic information → fermentation → protein" },
        { label: "c", text: "Plasmid with genetic information → spider genetic information → fermentation → E. coli → protein" },
        { label: "d", text: "Spider genetic information → plasmid with genetic information → fermentation → protein → E. coli" }
      ],
      answer: "a",
      why: "The p.79 diagram shows spider genetic information leading to a plasmid carrying genetic information, then E. coli, fermentation and the protein product. The p.78 example is recombinant spider-silk protein C16/ADF4.",
      distractors: {
        b: "This places E. coli before the plasmid stage, reversing the displayed sequence.",
        c: "This reverses the first two stages and places fermentation before E. coli.",
        d: "This places fermentation and protein production before the E. coli stage."
      },
      concept: "Source diagram: spider genetic information → plasmid → E. coli → fermentation → protein",
      tags: ["reviewed", "revision"],
      qsLevel: 3,
      sub: "T7.4",
      misconceptions: {
        b: { tag: "host-before-plasmid", kind: "observation" },
        c: { tag: "reversed-initial-stages", kind: "observation" },
        d: { tag: "protein-before-host", kind: "observation" }
      },
      qsScore: 95,
    },
  ],
};

export default T7;
