from common import q
import math
L="Laboratory practice"; R="Recording and reporting"

q(1,"concept",L,"course plan: hands-on practice","Before a tensile test, why are gauge marks and the initial diameter recorded?",
 "They are needed to calculate strain and stress afterwards","Stress uses the original area and elongation uses the original gauge length, and neither can be recovered once the specimen has deformed.",
 ("They set the maximum load that the machine can apply","Machine capacity is fixed by the frame and load cell, not by marks on a specimen.","machine-capacity"),
 ("They harden the specimen surface before loading starts","Light punch marks or scribes do not harden the specimen in any useful way.","marking-hardens"),
 ("They decide whether the material is a metal or ceramic","Material class is not found from the dimensions measured before testing.","identification"))
q(1,"concept",L,"Paper I B6","In hardness testing, why is the specimen surface made flat, clean and square to the indenter?",
 "So that the indentation reflects the material accurately","Scale, curvature or tilt change the contact area or depth, so the number would describe the surface condition and not the metal.",
 ("So that the indenter needs no load to make a mark","A load is always required to produce an indentation in any metal.","no-load"),
 ("So that the reading becomes independent of the scale used","Each scale still has its own indenter and load, whatever the surface.","scale-independent"),
 ("So that the specimen cannot work harden during the test","Indentation always deforms and hardens the metal beneath it.","no-hardening"))
q(2,"apply",L,"Paper I B6","Why is a certified test block checked before a batch of Rockwell readings?",
 "To confirm that the machine and indenter read correctly","A block of known hardness shows any error from a damaged indenter, wrong load or bad seating before real parts are judged.",
 ("To warm the indenter to the temperature of the parts","A test block is a reference of hardness and transfers no useful heat.","warming"),
 ("To work harden the indenter before measuring parts","A diamond or hard steel indenter is not meant to change during use.","indenter-hardening"),
 ("To replace the need for a minor load on real parts","The minor load is part of every Rockwell reading, checked or not.","minor-load"))
d=[201,198,203,199,199]
q(2,"numerical",R,"course plan: assignments","Five Brinell readings on one plate are 201, 198, 203, 199 and 199. What is the mean to report?",
 f"{sum(d)/5:.0f}","The mean is the sum of the five readings, 1000, divided by five, giving 200 as the reported hardness.",
 ("199","This is the most frequent reading, the mode, not the mean.","mode"),
 ("203","This reports the highest reading rather than a representative value.","maximum"),
 ("250","This divides the sum by four instead of by five readings.","wrong-count"))
q(3,"apply",L,"Paper III A7","A student measures a modulus far below the handbook value from crosshead displacement. What should be done first?",
 "Repeat with an extensometer on the gauge length","Crosshead travel includes machine and grip deflection, which inflates strain and lowers the apparent modulus.",
 ("Report the low value as a new property of the alloy","The discrepancy has a known instrumental cause that must be removed first.","accept-artifact"),
 ("Multiply the loads by a factor until the values agree","Adjusting data to match a handbook is not a measurement and hides the error.","fudge"),
 ("Use a shorter specimen with the same crosshead method","A shorter specimen is more compliant relative to the machine, so the error grows.","shorter-specimen"))
q(3,"data",R,"Paper II A7","Two students report 24% and 31% elongation for the same steel and diameter. Which record would explain the difference first?",
 "The gauge length each of them used","Neck extension is a fixed local amount, so a shorter gauge length gives a larger percentage for the same material.",
 ("The colour of each specimen surface","Surface colour has no bearing on how far a specimen stretches.","colour"),
 ("The Young's modulus each of them assumed","Elongation is measured from length marks and needs no modulus.","modulus"),
 ("The order in which the two tests were run","Test order does not change the deformation of a separate specimen.","order"))
q(4,"apply",L,"Paper II A4","A Charpy free swing with no specimen reads 3 J. A specimen test then reads 48 J. What absorbed energy should be reported?",
 "45 J","The free swing shows 3 J of friction and windage that the specimen did not absorb, so it is subtracted: 48 − 3 = 45 J.",
 ("51 J","This adds the loss to the reading instead of removing it.","added-loss"),
 ("48 J","This ignores the friction and windage loss that was measured.","no-correction"),
 ("16 J","This divides the reading by the loss, which has no physical meaning.","divided"))
q(4,"data",L,"Paper I B3","A compression specimen shows one side bulging more than the other and a bent shape. What is the most likely cause?",
 "Off-centre loading or end faces that are not parallel","Uneven ends or misalignment load one side first, adding bending to the compression and making the shape lopsided.",
 ("Good lubrication of both of the end faces of the specimen","Good lubrication reduces barrelling and does not bend the specimen.","lubrication"),
 ("A uniform material with perfectly parallel loaded ends","This ideal case gives symmetrical barrelling at most, with no bend.","ideal"),
 ("A tensile stress applied by mistake to the specimen","The specimen is between platens, which cannot pull on it.","tension"))
q(5,"data",R,"course plan: assignments","A yield strength is reported as 352.417 MPa from a load read to ±0.5 kN at about 27.6 kN on an accurately measured area. How should it be stated?",
 "About 352 MPa, with an uncertainty near 6 MPa","The load error is 0.5/27.6 = 1.8%, which is about 6 MPa, so the decimals carry no information.",
 ("352.417 MPa, keeping every calculator digit","Extra digits claim a precision that the load reading cannot support.","false-precision"),
 ("352.4 MPa, with an uncertainty near 0.5 MPa","This treats the 0.5 kN load error as if it were in MPa.","unit-confusion"),
 ("About 350 MPa, with no uncertainty needed","A measured result should state its uncertainty, which is not negligible here.","no-uncertainty"))
q(5,"apply",L,"Paper II B3","A batch of tensile specimens from one plate gives high strength along rolling and lower ductility across it. What should the report do?",
 "State the specimen orientation and report both sets separately","Rolled plate is often anisotropic, so direction is part of the result and averaging would hide a real difference.",
 ("Average all the specimens and report one value for the plate","An average would hide the directional difference that matters to design.","average-away"),
 ("Discard the transverse specimens as faulty measurements","Lower transverse ductility is a genuine and common feature of rolled plate.","discard"),
 ("Report the longitudinal values only, since they are higher","Selecting the better values overstates the properties of the plate.","cherry-pick"))
