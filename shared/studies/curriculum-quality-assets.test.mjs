import assert from "node:assert/strict";
import { mkdtemp,mkdir,realpath,rm,symlink,writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { auditCurriculumQualityIllustrationAssets } from "./curriculum-quality-assets.mjs";

const root=await mkdtemp(join(tmpdir(),"limitless-curriculum-assets-"));
const outside=await mkdtemp(join(tmpdir(),"limitless-curriculum-assets-outside-"));
try {
  await mkdir(join(root,"public","assets"),{recursive:true});
  await writeFile(join(root,"public","assets","diagram.svg"),"<svg/>");
  await mkdir(join(root,"public","assets","empty"),{recursive:true});
  await writeFile(join(root,"public","assets","empty","empty.svg"),"");
  await writeFile(join(outside,"outside.svg"),"<svg/>");
  await symlink(join(outside,"outside.svg"),join(root,"public","assets","escape.svg"));

  const asset=(assetFilePath,id)=>({
    id,assetRef:"/assets/"+id+".svg",assetFilePath,
    purpose:"Explain a concept",caption:"Concept diagram",
    altText:"A labelled diagram explaining the concept."
  });
  const profile=(assets,profileStatus="draft")=>({
    profileId:"test.assets",unitId:"test-course",review:{profileStatus},
    topicEvidence:[{topicId:"test-topic",concepts:[{
      id:"test-concept",illustration:{applicability:"required",assets}
    }]}]
  });
  const registration=p=>({descriptor:{id:"test"},curriculumQualityProfiles:[p]});

  const valid=await auditCurriculumQualityIllustrationAssets([
    registration(profile([asset("public/assets/diagram.svg","valid")]))
  ],{root});
  assert.equal(valid.summary.checkedAssetCount,1);
  assert.equal(valid.findings.length,0);

  const missing=await auditCurriculumQualityIllustrationAssets([
    registration(profile([asset("public/assets/missing.svg","missing")],"draft"))
  ],{root});
  assert.equal(missing.findings[0].code,"curriculum-quality-illustration-file-missing");
  assert.equal(missing.findings[0].severity,"warning");

  const approvedMissing=await auditCurriculumQualityIllustrationAssets([
    registration(profile([asset("public/assets/missing.svg","approved-missing")],"approved"))
  ],{root});
  assert.equal(approvedMissing.findings[0].severity,"error");

  const invalid=await auditCurriculumQualityIllustrationAssets([
    registration(profile([
      asset("../outside.svg","traversal"),
      asset("public/assets/escape.svg","symlink-escape"),
      asset("public/assets/empty/empty.svg","empty"),
      asset("public/assets/diagram.txt","wrong-extension"),
      asset("/absolute.svg","absolute")
    ],"approved"))
  ],{root});
  assert.equal(invalid.summary.invalidAssetCount,5);
  assert.equal(invalid.summary.errorCount,5);

  const remote=await auditCurriculumQualityIllustrationAssets([
    registration(profile([{id:"remote",assetRef:"https://example.org/diagram.svg",
      purpose:"Remote visual",caption:"Remote",altText:"Remote diagram"}]))
  ],{root});
  assert.equal(remote.summary.checkedAssetCount,0);
  assert.equal(remote.findings.length,0,
    "remote reachability is a separate reference-drift job");
  console.log("Curriculum quality illustration asset checks passed.");
} finally {
  await rm(root,{recursive:true,force:true});
  await rm(outside,{recursive:true,force:true});
}
