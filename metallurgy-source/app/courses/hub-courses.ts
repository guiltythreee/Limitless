// The one list of Metallurgy courses shown on the hub and in every page's
// course switcher. To add a course: create its manifest, then add it HERE.
// The hub, the header switcher and the nav check all follow this list.
import { MT200_MANIFEST } from "./manifests/mt200";
import { MT201_MANIFEST } from "./manifests/mt201";
import { MT202_MANIFEST } from "./manifests/mt202";
import { MT203_MANIFEST } from "./manifests/mt203";
import { WO200_MANIFEST } from "./manifests/wo200";

export const HUB_COURSES = [MT200_MANIFEST, WO200_MANIFEST, MT201_MANIFEST, MT202_MANIFEST, MT203_MANIFEST] as const;
