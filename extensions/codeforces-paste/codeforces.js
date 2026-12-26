// Runs on the Codeforces submit page. It fills the form and never presses Submit.
// Form field handling adapted from cph-submit (MIT), see LICENSE.
'use strict';

(async () => {
  const source = document.getElementById('sourceCodeTextarea');
  if (!source) return; // e.g. the login page: keep the code for the submit page
  const { code } = await chrome.runtime.sendMessage({ type: 'take' });
  if (typeof code !== 'string') return;

  // The fancy editor hides the real text box and overwrites it, so switch it off.
  const plain = document.getElementById('toggleEditorCheckbox');
  if (plain && !plain.checked) plain.click();
  source.value = code;
  source.dispatchEvent(new Event('input', { bubbles: true }));
  source.dispatchEvent(new Event('change', { bubbles: true }));

  // 89 is GNU G++20 64 bit. Left alone if Codeforces no longer offers it.
  const language = document.getElementsByName('programTypeId')[0];
  if (language?.querySelector('option[value="89"]')) {
    language.value = '89';
    language.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Gym pages choose the problem from a list instead of the address.
  const index = new URLSearchParams(location.search).get('problemIndex');
  const list = document.getElementsByName('submittedProblemIndex')[0];
  if (list && index) list.value = index;
})();
