# Lectern real-device acceptance

This is an optional, local Appium harness for the actual mobile browser. It adds no runtime dependency to Limitless and does not use a paid device cloud.

## Requirements

- Appium 2 running on a workstation.
- Android: a connected device/emulator with Chrome and the Appium UiAutomator2 driver.
- iOS: macOS with Xcode, a connected device/simulator with Safari, and the Appium XCUITest driver.
- A Lectern URL reachable from the device. For Android Emulator, the host machine is commonly reachable at 10.0.2.2; a physical device needs a LAN-reachable or deployed HTTPS URL.

Install the relevant driver once:

~~~sh
appium driver install uiautomator2
# On macOS for iOS:
appium driver install xcuitest
appium
~~~

## Run mobile acceptance

Android:

~~~sh
APPIUM_SERVER_URL=http://127.0.0.1:4723 \
LECTERN_BASE_URL=http://10.0.2.2:8787/tools/lectern/ \
APPIUM_PLATFORM=Android \
APPIUM_DEVICE_NAME=Android \
node tools/lectern/mobile/appium-smoke.mjs
~~~

iOS (run on macOS):

~~~sh
APPIUM_SERVER_URL=http://127.0.0.1:4723 \
LECTERN_BASE_URL=https://YOUR-REACHABLE-HOST/tools/lectern/ \
APPIUM_PLATFORM=iOS \
APPIUM_DEVICE_NAME="iPhone" \
node tools/lectern/mobile/appium-smoke.mjs
~~~

The Appium run verifies the real mobile browser shell and offline storage boundary, then injects a temporary two-chapter EPUB fixture into Lectern's file input. It exercises TOC detection, chapter review, local ZIP export, package navigation/spine validation, reopening both output EPUBs, asset and linked-footnote retention, original-byte preservation, and mobile viewport overflow. The generated ZIP is inspected inside the browser rather than downloaded to the device. The temporary fixture book is deleted before the session ends. The script does not upload a learner book or alter existing library entries.

The fixture is injected through the browser File API, so this automated path does not replace the manual operating-system file-picker check below. If the run reports a fixture-cleanup warning, remove only the temporary book whose title begins with “Lectern Mobile EPUB” and includes a short unique suffix.

## Manual device acceptance

Run this on each supported Android/iOS browser; desktop Chromium and a narrow viewport are not substitutes for this test.

1. Import a local EPUB using the device file picker. Confirm the file stays on the device and its TOC is available.
2. Navigate between chapters, change font size, rotate the device, and confirm reading remains usable. Open **Split chapters into EPUBs**, review the spine ranges, export the ZIP, and open each generated EPUB in a reader.
3. Select text, create a highlight, add a note, link it to a chapter problem, and attach a small file.
4. Close and reopen Lectern. Confirm the reading position and annotations still point to the correct passage after reflow.
5. Load the app shell while online, then enable airplane mode and reopen Lectern. Confirm the reader and local book still work.
6. Inspect the offline status and storage information. The app cache must contain application assets only; user PDF/EPUB files stay in IndexedDB.
7. Export a Lectern backup and restore it. Confirm the EPUB, annotations and note attachment return.
8. Repeat the core PDF workflow: import, chapter review/splitting, annotate, export annotated PDF, backup and restore.

Persistent storage is best-effort. A browser can deny the request, and users can still clear site data or lose a device. Keep a backup.
