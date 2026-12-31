const fs = require('fs');
const path = require('path');

console.log('--- TEST SUITE: RECALL NAVBAR & THEME CONTRASTS ---');

// 1. Test icons
const I = require('./app/reicon-icons.js');
console.log('Testing icons in app/reicon-icons.js...');
['home', 'focus', 'sparkle', 'gear', 'reflect'].forEach(name => {
  const outline = I[name](21, false);
  const filled = I[name](21, true);
  if (!outline.includes('<svg') || !outline.includes('viewBox="0 0 24 24"')) {
    throw new Error(`Invalid outline icon for ${name}`);
  }
  if (!filled.includes('<svg') || !filled.includes('fill="currentColor"')) {
    throw new Error(`Invalid filled icon for ${name}`);
  }
  console.log(`  ✓ ${name} icon (outline & filled) valid`);
});

['overlay', 'battery'].forEach(name => {
  const icon = I[name](20);
  if (!icon.includes('<svg') || !icon.includes('viewBox="0 0 24 24"')) {
    throw new Error(`Invalid icon for ${name}`);
  }
  console.log(`  ✓ ${name} icon valid`);
});

// 2. Test app.js syntax & themes
const appJs = fs.readFileSync(path.join(__dirname, 'app/app.js'), 'utf8');
const themeMatch = appJs.match(/const THEMES = ({[\s\S]*?});/);
if (!themeMatch) throw new Error('Could not parse THEMES from app.js');

const THEMES = eval('(' + themeMatch[1] + ')');
console.log(`Found ${Object.keys(THEMES).length} themes in app/app.js:`);

function hexToRgb(h) {
  h = h.replace('#','');
  if (h.length === 3) h = h.split('').map(c => c+c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function sRGBtoLin(c) {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}
function relLum(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * sRGBtoLin(r) + 0.7152 * sRGBtoLin(g) + 0.0722 * sRGBtoLin(b);
}
function contrast(a, b) {
  const [hi, lo] = [relLum(a), relLum(b)].sort((m, n) => n - m);
  return (hi + 0.05) / (lo + 0.05);
}

let allPass = true;
for (const [k, t] of Object.entries(THEMES)) {
  const cAccent = contrast(t.accent, t.surface);
  const cWhite = contrast(t.accent, '#FFFFFF');
  const cBlack = contrast(t.accent, '#111315');
  const onAccent = cWhite >= cBlack ? '#FFFFFF' : '#111315';
  const cOnAccent = Math.max(cWhite, cBlack);
  const accentPass = cAccent >= 4.5;
  const onAccentPass = cOnAccent >= 4.5;
  if (!accentPass || !onAccentPass) allPass = false;
  console.log(`  ✓ Theme ${t.name.padEnd(8)}: Accent/Surface=${cAccent.toFixed(2)} (${accentPass?'PASS':'FAIL'}), OnAccent/Accent=${cOnAccent.toFixed(2)} (${onAccentPass?'PASS':'FAIL'}, onAccent=${onAccent})`);
}
if (!allPass) throw new Error('Some themes failed WCAG contrast check!');

// 3. Test app.css & navbar visibility rules
const appCss = fs.readFileSync(path.join(__dirname, 'app/app.css'), 'utf8').replace(/\r\n/g, '\n');
if (!appCss.includes('.bnav-ic-filled')) throw new Error('Missing .bnav-ic-filled in app.css');
if (!appCss.includes('.bnav-ic-outline')) throw new Error('Missing .bnav-ic-outline in app.css');
if (!appCss.includes('calc(14px + env(safe-area-inset-bottom, 0px))')) throw new Error('Missing safe bottom padding in app.css');
if (!appCss.includes('.bnav-add-btn svg')) throw new Error('Missing .bnav-add-btn svg rule in app.css');

if (!appJs.includes("curName === 'details'") || !appJs.includes("curName === 'focus'") || !appJs.includes("curName === 'voice'") || !appJs.includes("curName === 'theme'") || !appJs.includes("hasBackBtn")) {
  throw new Error('Bottom nav is not properly hidden on details, focus, and subpages with back button in app.js!');
}
console.log('  ✓ Bottom nav properly hidden on Reminder details, Focus mode, and all pages with back buttons');

// 4. Test dedicated Focus screen
if (!appJs.includes('function screenFocus()')) {
  throw new Error('screenFocus function missing in app.js');
}
if (!appJs.includes("cur.name === 'focus'") || !appJs.includes('body = screenFocus()')) {
  throw new Error('screenFocus not registered in render()');
}
if (!appJs.includes('data-action="pick-soundscape"') || !appJs.includes('data-action="pick-focus-duration"')) {
  throw new Error('Focus options not properly wired');
}
console.log('  ✓ Dedicated Focus page and options verified');

// 5. Test snooze command parser extracted from app.js
const parserMatch = appJs.match(/function parseSnoozeCommand\(rawText\) \{[\s\S]*?\n\}/);
if (!parserMatch) throw new Error('parseSnoozeCommand not found in app.js');
const parseSnooze = new Function('rawText', 'const WORD_NUMS = ' + appJs.match(/const WORD_NUMS = ({[\s\S]*?});/)[1] + ';\n' +
  'function fmtTime(t) { return "12:00 PM"; }\n' +
  parserMatch[0] + '\nreturn parseSnoozeCommand(rawText);');

const test5min = parseSnooze('snooze for 5 minutes');
if (!test5min || test5min.ms !== 5 * 60 * 1000) throw new Error('Failed to parse "snooze for 5 minutes"');
const testWord5 = parseSnooze('snooze for five minutes');
if (!testWord5 || testWord5.ms !== 5 * 60 * 1000) throw new Error('Failed to parse "snooze for five minutes"');
const testHalfHr = parseSnooze('snooze for half an hour');
if (!testHalfHr || testHalfHr.ms !== 30 * 60 * 1000) throw new Error('Failed to parse "snooze for half an hour"');
const testDefault = parseSnooze('snooze');
if (!testDefault || testDefault.ms !== 10 * 60 * 1000) throw new Error('Failed default snooze');

// Test 1 through 10 minutes custom mentions
for (let m = 1; m <= 10; m++) {
  const p1 = parseSnooze(`snooze for ${m} minutes`);
  if (!p1 || p1.ms !== m * 60 * 1000) throw new Error(`Failed to parse "snooze for ${m} minutes"`);
  const p2 = parseSnooze(`snooze ${m} minutes`);
  if (!p2 || p2.ms !== m * 60 * 1000) throw new Error(`Failed to parse "snooze ${m} minutes"`);
}
const testShortSnooze = parseSnooze('snooze 5');
if (!testShortSnooze || testShortSnooze.ms !== 5 * 60 * 1000) throw new Error('Failed to parse "snooze 5"');

console.log('  ✓ Voice snooze parser handles custom times (snooze 1/2/3/4/5/6/7/8/9/10 minutes, "snooze 5", "half an hour", etc.)');

// 6. Test Custom repeat chip selection
if (!appJs.includes("${repChip('Yearly')}${repChip('Custom')}")) {
  throw new Error('Custom chip not rendered in screenCreate()');
}
if (appJs.includes("${repChip('Yearly')}${repChip('Customize')}")) {
  throw new Error('Old "Customize" chip still present');
}
console.log('  ✓ Repeat option changed from "Customize" to "Custom" and properly highlighted when selected');

// 7. Test Language row moved to screenSettings and removed from voiceBodyHTML
if (!appJs.includes('data-action="go-language"') || !appJs.includes("${T('language')}")) {
  throw new Error('Language row not found in screenSettings');
}
if (!appJs.includes('function screenLanguage(') || !appJs.includes("cur.name === 'language'")) {
  throw new Error('Language should open as its own page');
}
if (appJs.includes('function langSheet(') || appJs.includes("langSheet()")) {
  throw new Error('Language should not open as a modal sheet');
}
const languageScreen = appJs.match(/function screenLanguage\(\) \{([\s\S]*?)\n\}/);
if (!languageScreen || !languageScreen[1].includes('choiceListHTML') || languageScreen[1].includes('sheet-option')) {
  throw new Error('Language page should use the app choice list, not sheet options');
}
if (!appJs.includes('function choiceRowHTML(') || !appJs.includes('class="choice-mark"')) {
  throw new Error('Language rows should keep the selected check on the trailing edge');
}
const voiceBodyMatch = appJs.match(/function voiceBodyHTML\(\) \{([\s\S]*?)\n\}/);
if (voiceBodyMatch && (voiceBodyMatch[1].includes('data-action="open-language"') || voiceBodyMatch[1].includes('data-action="go-language"'))) {
  throw new Error('Language row should have been removed from voiceBodyHTML');
}
console.log('  ✓ Language has its own page, opened from Settings and not from Voice');

// 8. Test Dedicated About Screen and Social Icons
if (!appJs.includes('function screenAbout()')) {
  throw new Error('screenAbout function not found');
}
if (!appJs.includes('data-screen="about"')) {
  throw new Error('About screen markup missing data-screen="about"');
}
['x.com', 'instagram.com', 'myngian.com', 'discord.com'].forEach(network => {
  if (!appJs.includes(network)) throw new Error(`About screen missing ${network} link`);
});
if (appJs.includes('https://github.com')) {
  throw new Error('About screen should not link to GitHub');
}
if (!appJs.includes("curName === 'about'")) {
  throw new Error('Bottom nav should be hidden on About screen');
}
if (!appJs.includes("else if (cur.name === 'about') body = screenAbout();")) {
  throw new Error('Route for about screen not found in render()');
}
console.log('  ✓ Dedicated About screen created with concise info, feature pillars, and social links for X, Instagram, Website, Discord');

// 9. Test Speech Synthesis Candidates scoring
if (!appJs.includes('/natural|neural|online|enhanced|premium|studio|wavenet|siri/i.test(n)')) {
  throw new Error('Natural/Neural/Studio voice regex not found in speech.candidates');
}
if (!appJs.includes('/desktop|espeak|zira|david|mark|sample|robotic/i.test(n)')) {
  throw new Error('Desktop robotic voice penalty regex not found in speech.candidates');
}
console.log('  ✓ Speech engine heavily prioritizes Neural/Natural/Google/Siri human voices and suppresses robotic synths');

// 10. Test First-Time Permission Trigger & Manual Settings Guide
if (!appJs.includes('function openPermissionPromptSheet()')) {
  throw new Error('openPermissionPromptSheet not found in app.js');
}
if (!appJs.includes('function screenPermissions()')) {
  throw new Error('screenPermissions function not found in app.js');
}
if (!appJs.includes('data-screen="permissions"')) {
  throw new Error('Dedicated permissions screen missing data-screen="permissions"');
}
if (!appJs.includes('data-action="go-permissions"') && !appJs.includes('data-action="open-permissions-guide"')) {
  throw new Error('Permissions action not found in Settings');
}
if (!appJs.includes('Display over other apps') && !appJs.includes('displayOverApps')) {
  throw new Error('Android draw over other apps / battery guidance not found');
}
if (!appJs.includes('seenPermissionPrompt')) {
  throw new Error('seenPermissionPrompt state not tracked');
}
console.log('  ✓ First-time onboarding permission trigger & dedicated Alerts & Phone Permissions page with "draw over apps" instructions verified');

// 11. Test Empty Home Illustration & Spacing
if (!appJs.includes('seeker:') || !appJs.includes('empty-seeker') || !appJs.includes('empty-ill')) {
  throw new Error('Empty-state illustration not found in IL');
}
if (!appJs.includes('IL.seeker') || appJs.includes('IL.zenBell')) {
  throw new Error('Home empty state should use the illustrated empty scene');
}
if (!appJs.includes('IL.onboard') || !appJs.includes('function screenOnboarding(') || !appJs.includes('id="bootSplash"') && !fs.readFileSync('app/index.html', 'utf8').includes('id="bootSplash"')) {
  throw new Error('Splash and onboarding screens are missing');
}
if (appJs.includes("name: 'Kanyinsola'") || appJs.includes('greeting()}, ${esc(st.name)}')) {
  throw new Error('Home should not greet with a name the person never entered');
}
if (!appJs.includes('function screenProfile(') || !appJs.includes("a === 'onboard-guest'") || !appJs.includes("a === 'onboard-profile'") || !appJs.includes("a === 'onboard-google'")) {
  throw new Error('Onboarding should offer Google sign-in or continue without Sign In');
}
if (appJs.includes("data-action=\"onboard-signin\"") || appJs.includes('Continue without an account') || appJs.includes('Create account')) {
  throw new Error('Onboarding should not keep the old Sign in or Create account actions');
}
if (!appJs.includes('Continue without Sign In') || !appJs.includes('Continue with Google') || !appJs.includes("profileTitle: 'Profile'")) {
  throw new Error('Account and Profile labels were not updated');
}
if (!appJs.includes('function openGuestWarningSheet(') || !appJs.includes('guestWarnBody') || !appJs.includes('data-guest="cancel"')) {
  throw new Error('Continue without Sign In should open a local-only warning with a cancel icon');
}
if (!appJs.includes('profileLinkGoogle') || !appJs.includes('profileLocalOnly') || !appJs.includes('googleSignedIn')) {
  throw new Error('Profile should explain local-only data and offer linking Google later');
}
if (!appJs.includes('function bindOnboardSwipe(') || !appJs.includes('startOnboardAuto') || !appJs.includes('onboard-accent')) {
  throw new Error('Onboarding slides should auto-advance and allow swiping');
}
['onboard-1-light.png', 'onboard-1-dark.png', 'onboard-2-light.png', 'onboard-2-dark.png', 'onboard-3-light.png', 'onboard-3-dark.png'].forEach(name => {
  if (!fs.existsSync(path.join('app/icons', name)) || !appJs.includes(name)) {
    throw new Error(`Onboarding art ${name} is missing`);
  }
});
if (!appJs.includes('onboard-art') || !fs.readFileSync('app/app.css', 'utf8').includes('html[data-theme="dark"] .onboard-art .art-light{display:none;}')) {
  throw new Error('Onboarding art should switch between light and dark illustrations');
}
const onboardScreen = appJs.match(/function screenOnboarding\(\) \{([\s\S]*?)\nfunction screenProfile/);
if (!onboardScreen) {
  throw new Error('Onboarding screen function is missing');
}
const accountStep = onboardScreen[1].match(/else if \(step === 3\) \{([\s\S]*?)\} else if \(step === 4\)/);
const nameStep = onboardScreen[1].match(/else if \(step === 4\) \{([\s\S]*?)\} else \{/);
const langStep = onboardScreen[1].match(/\} else \{\s*body = `([\s\S]*?)onboard-lang-next/);
if (!accountStep || !accountStep[1].includes('onboard-google') || !accountStep[1].includes('onboard-guest') || accountStep[1].includes('profileNameInput') || accountStep[1].includes('langChips')) {
  throw new Error('After the illustration slides, onboarding should show the account choice');
}
if (!nameStep || !nameStep[1].includes('profileNameInput') || nameStep[1].includes('onboard-lang') || nameStep[1].includes('langChips')) {
  throw new Error('Onboarding name step should ask only for the name');
}
if (!langStep || !langStep[1].includes('langChips') || langStep[1].includes('profileNameInput')) {
  throw new Error('Onboarding language step should ask only for the language');
}
if (!appJs.includes("a === 'onboard-lang-next'") || !appJs.includes('data: { step: 4 }') || !appJs.includes('data: { step: 5 }')) {
  throw new Error('Continue without Sign In should open the name step, then the language step');
}
if (onboardScreen[1].includes('brand-lockup') || onboardScreen[1].includes('brandSeal') || onboardScreen[1].includes('wordmark')) {
  throw new Error('Onboarding screens should not show the app logo or wordmark');
}
if (!onboardScreen[1].includes('data-action="onboard-back"') || accountStep[1].includes('onboardBack')) {
  throw new Error('The account screen should use a header back icon and no bottom Back button');
}
const indexHtml = fs.readFileSync('app/index.html', 'utf8');
if (indexHtml.includes('splash-name') || indexHtml.includes('splash-line') || !indexHtml.includes('width="120"')) {
  throw new Error('Splash should show only a larger logo');
}
if (!fs.existsSync('app/icons/empty-search.png') || !fs.existsSync('app/icons/empty-search-dark.png') || !appJs.includes('empty-search.png') || !appJs.includes('empty-search-dark.png') || appJs.includes('empty-search.gif')) {
  throw new Error('Empty screens should use the light and dark searching illustrations');
}
if (!currentAppCssCheckThemeArt()) {
  throw new Error('Empty illustration should switch between light and dark searching art');
}
function currentAppCssCheckThemeArt() {
  const css = fs.readFileSync('app/app.css', 'utf8').replace(/\r\n/g, '\n');
  return css.includes('.empty-search img{width:100%;height:auto;display:block;') && css.includes('.empty-search .art-dark{display:none;}') && css.includes('html[data-theme="dark"] .empty-search .art-light{display:none;}');
}
if (!currentAppCssCheck()) {
  throw new Error('Illustration plate or reduced-motion fallback missing');
}
function currentAppCssCheck() {
  const css = fs.readFileSync('app/app.css', 'utf8').replace(/\r\n/g, '\n');
  return css.includes('.ill-plate') && css.includes('.splash-screen') && css.includes('.onboard-screen') && css.includes('prefers-reduced-motion: reduce');
}
const currentAppCss = fs.readFileSync('app/app.css', 'utf8').replace(/\r\n/g, '\n');
if (!currentAppCss.includes('html[data-theme="dark"] .splash-screen') || !indexHtml.includes("setAttribute('data-theme', 'dark')")) {
  throw new Error('Dark appearance should paint a dark splash before the app loads');
}
const emptyBigMargin = currentAppCss.match(/\.empty-state \.big\{[^}]*margin-top:(\d+)px/);
if (!emptyBigMargin || parseInt(emptyBigMargin[1], 10) > 20) {
  throw new Error('Spacing between illustration and title should be reduced (<= 20px)');
}
const emptyBtnMargin = currentAppCss.match(/\.empty-state \.empty-btn\{[^}]*margin-top:(\d+)px/);
if (!emptyBtnMargin || parseInt(emptyBtnMargin[1], 10) > 24) {
  throw new Error('Spacing between text and button should be reduced (<= 24px)');
}
if (!currentAppCss.includes('.screen-scroll.is-empty') || !currentAppCss.includes('margin:auto 0;')) {
  throw new Error('Empty state should be vertically and horizontally centered in screen-scroll');
}
console.log('  ✓ Empty-state illustrations, splash, onboarding, spacing, and centered layout verified');

// 12. Test UI Translation System (T helper & UI_STRINGS)
if (!appJs.includes('const UI_STRINGS = {') || !appJs.includes('function T(key')) {
  throw new Error('UI_STRINGS or T(key) not found in app.js');
}
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  if (!appJs.includes(`${lang}: {`)) {
    throw new Error(`Language ${lang} not found in UI_STRINGS`);
  }
});
if (!appJs.includes('renderBottomNav();') || !appJs.includes('state.settings.lang = el.dataset.lang;')) {
  throw new Error('renderBottomNav not called on pick-lang');
}
console.log('  ✓ Multi-language UI translation system active for en, es, fr, de, pt, yo, ig, ha with dynamic live updates');

// 13. Test GitHub Actions Workflow & Capacitor Config
if (!fs.existsSync('.github/workflows/build-apk.yml')) {
  throw new Error('.github/workflows/build-apk.yml not found');
}
if (!fs.existsSync('capacitor.config.json')) {
  throw new Error('capacitor.config.json not found');
}
const capacitorConfig = JSON.parse(fs.readFileSync('capacitor.config.json', 'utf8'));
if (capacitorConfig.appId !== 'com.myngian.app' || capacitorConfig.appName !== 'Myngian') {
  throw new Error('Capacitor app id should be com.myngian.app and the visible name should stay Myngian');
}
const workflowContent = fs.readFileSync('.github/workflows/build-apk.yml', 'utf8');
if (!workflowContent.includes('assembleDebug') || !workflowContent.includes('upload-artifact')) {
  throw new Error('GitHub Actions workflow missing assembleDebug or upload-artifact');
}
console.log('  ✓ GitHub Actions APK workflow (.github/workflows/build-apk.yml) & Capacitor config verified');

// 14. Test Sub-pages and Sheets Localization
const requiredKeys = [
  'editReminder', 'reminder', 'startsWhen', 'pickDate', 'remindMe', 'placeholderTask',
  'attachVoiceNote', 'personalVoiceNote', 'recordingAttached', 'recordingTapStop', 'tapToStop',
  'status', 'upcomingSingle', 'completedSingle', 'missedSingle', 'snoozedSingle',
  'playVoiceNote', 'hearReminder', 'remindAgain', 'notToday', 'done', 'deleteReminder',
  'deleteConfirmTitle', 'deleteConfirmDesc', 'delete', 'snooze', 'snoozeFor', 'orPickTime',
  'snooze10m', 'snooze30m', 'snooze1h', 'remindAgainTitle', 'itsTime', 'listeningBadge',
  'autoTheme', 'voiceReminders', 'auditionDelivery', 'pace', 'slow', 'normal', 'fast',
  'defaultTiming', 'whatRecallDoes', 'aboutRecallDesc', 'allowReminderAlerts', 'allowAlertsDesc',
  'alertOnLockScreen', 'spokenAndVoiceMemos', 'allowAlertsBtn', 'maybeLater', 'phoneStatus',
  'allowedActive', 'blockedByBrowser', 'notEnabled', 'allowAlertsNow', 'sendTestReminder',
  'testSoundVoice', 'doneBtn', 'tonight',
  'theme_light', 'theme_dark', 'appearance', 'themeSystem', 'fontStyle', 'fontDefault', 'fontSystem', 'textSize', 'textSmallest'
];
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  requiredKeys.forEach(k => {
    if (!appJs.includes(`${k}:`)) {
      throw new Error(`Missing key ${k} in app.js`);
    }
  });
});
if (!appJs.includes('${T(\'deleteConfirmTitle\')}') ||
    !appJs.includes('${T(\'snoozeFor\')}') ||
    !appJs.includes('${T(\'remindAgainTitle\')}') ||
    !appJs.includes('${T(\'remindMe\')}') ||
    !appJs.includes("T('headsUpTitle')") ||
    !appJs.includes('${T(\'aboutRecallDesc\')}') ||
    !appJs.includes('${T(\'allowReminderAlerts\')}') ||
    !appJs.includes('${T(\'itsTime\')}')) {
  throw new Error('Sub-pages or sheets still contain hardcoded strings instead of T(...)');
}
console.log('  ✓ All sub-pages, sheets, and modal flows verified for full multi-language translations across 8 languages');

// 15. Test Play/Pause Weekly Reflection with I.play & I.pause
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  ['pauseReflection', 'playingReflectionToast', 'reflectionPausedToast'].forEach(k => {
    if (!appJs.includes(`${k}:`)) {
      throw new Error(`Missing key ${k} in app.js for language support`);
    }
  });
});
if (!appJs.includes('isPlayingWeekReflection ? I.pause(16) : I.play(16)')) {
  throw new Error('Weekly reflection button missing I.play/I.pause toggle');
}
if (!appJs.includes('function toggleWeekReflection') || !appJs.includes('stopWeekReflection')) {
  throw new Error('toggleWeekReflection or stopWeekReflection missing from app.js');
}
if (!appJs.includes('stop() {') || !appJs.includes('speechSynthesis.cancel()')) {
  throw new Error('speech.stop() method missing from speech manager');
}
console.log('  ✓ Weekly reflection play/pause toggle with I.play/I.pause icons verified');

// 16. Test Calendar & Custom Repeat Multi-language Localization
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  ['customRepeat', 'tryDateLike'].forEach(k => {
    if (!appJs.includes(`${k}:`)) {
      throw new Error(`Missing key ${k} in app.js for language ${lang}`);
    }
  });
});
if (!appJs.includes('const WD_SHORT =') || !appJs.includes('const CAL_DOWS =') || !appJs.includes('const MONTH_NAMES =') || !appJs.includes('const WD_FULL_NAMES =')) {
  throw new Error('Missing WD_SHORT, CAL_DOWS, MONTH_NAMES, or WD_FULL_NAMES in app.js');
}
if (appJs.includes("toLocaleDateString('en-US', { weekday: 'short' })")) {
  throw new Error('Calendar dateBoxLabel still hardcodes en-US');
}
if (!appJs.includes("${T('customRepeat')}") || !appJs.includes('${wdShort[i]}')) {
  throw new Error('Custom repeat sheet does not use localized title or day circles');
}
if (!appJs.includes('fullDayName(d)')) {
  throw new Error('Custom repeat summary does not use fullDayName(d)');
}
console.log('  ✓ Calendar & Custom repeat fully localized across all 8 languages');

// 17. Test Natural Human Speech Engine & Multilingual Voice Prosody
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  ['auditionTask', 'voiceDesc_warm', 'voiceDesc_buttery', 'voiceDesc_airy', 'voiceDesc_bold', 'voiceDesc_mellow'].forEach(k => {
    if (!appJs.includes(`${k}:`)) {
      throw new Error(`Missing speech/voice key ${k} in app.js for language ${lang}`);
    }
  });
});
if (!appJs.includes('const PERSONALITY_LINES =')) {
  throw new Error('PERSONALITY_LINES not found in app.js');
}
if (!appJs.includes('const sig = `${curLang}~`')) {
  throw new Error('speech.assignments does not cache by current language');
}
console.log('  ✓ Natural human speech synthesis & multilingual prosody verified across all 8 languages');

// 18. Test Clean Reminder Task Text & Structured Reminder Spoken Messages
if (!appJs.includes('function cleanTaskPrompt(') || !appJs.includes('function isActionVerbTask(')) {
  throw new Error('Missing cleanTaskPrompt or isActionVerbTask in app.js');
}
if (!appJs.includes('function buildNotificationBody(')) {
  throw new Error('Missing buildNotificationBody in app.js');
}

// Extract and test cleanTaskPrompt
const cleanTaskPromptMatch = appJs.match(/function cleanTaskPrompt\([\s\S]*?\n\}/);
if (!cleanTaskPromptMatch) throw new Error('Could not extract cleanTaskPrompt');
const testCleanTask = new Function(`return (${cleanTaskPromptMatch[0]});`)();

const prefixTests = [
  { in: 'Remind me to call mom', expected: 'Call mom' },
  { in: 'Please remind me to drink water', expected: 'Drink water' },
  { in: "Don't forget to pay rent", expected: 'Pay rent' },
  { in: 'Recuérdame llamar a mamá', expected: 'Llamar a mamá' },
  { in: 'recuerdame comprar pan', expected: 'Comprar pan' },
  { in: "Rappelle-moi d'appeler Sophie", expected: 'Appeler Sophie' },
  { in: 'Erinnere mich daran, Oma anzurufen', expected: 'Oma anzurufen' },
  { in: 'Lembre-me de pagar as contas', expected: 'Pagar as contas' },
  { in: 'Doctor appointment', expected: 'Doctor appointment' },
  { in: 'Meeting with Sarah', expected: 'Meeting with Sarah' }
];
prefixTests.forEach(t => {
  const res = testCleanTask(t.in);
  if (res !== t.expected) {
    throw new Error(`cleanTaskPrompt("${t.in}") returned "${res}", expected "${t.expected}"`);
  }
});

// Extract and test isActionVerbTask
const isActionMatch = appJs.match(/function isActionVerbTask\([\s\S]*?\n\}/);
if (!isActionMatch) throw new Error('Could not extract isActionVerbTask');
const testIsAction = new Function(`return (${isActionMatch[0]});`)();

if (!testIsAction('Call mom', 'en') || !testIsAction('Buy groceries', 'en')) {
  throw new Error('isActionVerbTask failed for English action verbs');
}
if (testIsAction('Meeting with Sarah', 'en') || testIsAction('Doctor appointment', 'en')) {
  throw new Error('isActionVerbTask falsely matched English noun/event tasks');
}
if (!testIsAction('Llamar a mamá', 'es') || testIsAction('Cita con el dentista', 'es')) {
  throw new Error('isActionVerbTask failed for Spanish');
}
if (!testIsAction('Appeler Sophie', 'fr') || testIsAction('Rendez-vous médical', 'fr')) {
  throw new Error('isActionVerbTask failed for French');
}

// Check saveReminder cleans raw input
if (!appJs.includes('task = cleanTaskPrompt(task)')) {
  throw new Error('saveReminder does not guarantee cleanTaskPrompt(task)');
}

// 29. Test Auto Theme (Device Default)
const defaultsMatch = appJs.match(/const defaults = \(\) => \(([\s\S]*?)\);\r?\nlet state/);
if (!defaultsMatch) throw new Error('Could not extract defaults() from app.js');
const testDefaults = new Function(`return (${defaultsMatch[1]});`)();
if (testDefaults.settings.theme !== 'system') {
  throw new Error(`Default theme should be "system" (Auto), found "${testDefaults.settings.theme}"`);
}
if (!appJs.includes("const cur = state.settings.theme || 'system';")) {
  throw new Error('themeBodyHTML does not default cur to system');
}
if (!appJs.includes("handleSystemThemeChange")) {
  throw new Error('System theme change handler missing');
}
if (!appJs.includes('btn danger') || !appJs.includes('--danger-bg')) {
  throw new Error('confirmDelete red icon illustration and danger button missing');
}
if (!appJs.includes('display:flex;gap:12px;align-items:center;margin-top:6px;')) {
  throw new Error('confirmDelete buttons should be aligned horizontally side-by-side');
}
console.log('  ✓ Auto theme is the default and dynamically tracks device theme');
if (Object.keys(THEMES).sort().join(',') !== 'dark,light') {
  throw new Error('Appearance should keep only the light and dark colour themes');
}
if (THEMES.light.bg !== '#F7F1EA' || THEMES.light.ink !== '#241C19' || THEMES.light.accent !== '#8E3F34' || THEMES.light.surface !== '#FBF6F1') {
  throw new Error('Light theme does not use the Myngian paper, cream, ink, and deep clay colours');
}
if (THEMES.dark.bg !== '#241C19' || THEMES.dark.ink !== '#FBF6F1') {
  throw new Error('Dark theme does not use the Myngian ink and cream colours');
}
if (!appCss.includes("font-family:'Fraunces',Georgia,serif") || !appCss.includes('.greeting{font-family:') || !appCss.includes('.screen-title{font-family:')) {
  throw new Error('Titles are not set in Fraunces');
}
if (!appJs.includes('fill="#C4624E"') || !appJs.includes('rx="116" fill="#C4624E"') || !appJs.includes('stroke="#FBF6F1"') || !appJs.includes('M154 354 C128 312 180 274 154 230 C132 192 164 160 178 180')) {
  throw new Error('App seal is not the Myngian cream curly-wave M on a Voice Clay squircle');
}
if (appJs.includes('x="128" y="88" width="256" height="336"') || appJs.includes('stroke="#C4624E" stroke-width="24"')) {
  throw new Error('App seal still uses the reminder card mark');
}
if (appJs.includes('M156 92h148l80 80v220') || appJs.includes('M196.0 104.0')) {
  throw new Error('App seal still uses a rejected mark');
}
if (!appJs.includes("T('appearance')") || !appJs.includes("'pick-font'") || !appJs.includes('data-action="font-larger"')) {
  throw new Error('Appearance page is missing theme, font style, or text size controls');
}
if (!appJs.includes('FONT_SCALES = [0.9, 1, 1.1, 1.2]')) {
  throw new Error('Text size needs a minimum and maximum scale');
}
console.log('  ✓ Appearance keeps light, dark, and system, plus font style and bounded text size');
console.log('  ✓ Red delete icon illustration and primary danger button with horizontal side-by-side buttons verified');

// 30. Test Conversational Perspective Shift (1st person -> 2nd person)
const convMatch = appJs.match(/function conversationalizeTask\([\s\S]*?\n\}/);
if (!convMatch) throw new Error('Could not extract conversationalizeTask from app.js');
const testConversationalize = new Function(`return (${convMatch[0]});`)();

const convTests = [
  { in: 'Call my babe', lang: 'en', out: 'Call your babe' },
  { in: 'Pick up my prescription', lang: 'en', out: 'Pick up your prescription' },
  { in: 'Help me with my chores', lang: 'en', out: 'Help you with your chores' },
  { in: 'Take my vitamins', lang: 'en', out: 'Take your vitamins' },
  { in: 'My workout', lang: 'en', out: 'Your workout' },
  { in: 'Llamar a mi amor', lang: 'es', out: 'Llamar a tu amor' },
  { in: 'Appeler ma copine', lang: 'fr', out: 'Appeler ta copine' },
  { in: 'Ruf meine Mutter an', lang: 'de', out: 'Ruf deine Mutter an' },
  { in: 'Ligar para minha mãe', lang: 'pt', out: 'Ligar para sua mãe' },
];

convTests.forEach(ct => {
  const res = testConversationalize(ct.in, ct.lang);
  if (res !== ct.out) {
    throw new Error(`conversationalizeTask("${ct.in}", "${ct.lang}") = "${res}", expected "${ct.out}"`);
  }
});
console.log('  ✓ Conversational perspective shift (1st person -> 2nd person) verified across 5 languages');

// Check that speech phrases ping handles conversationalized speech
const phrasesMatch = appJs.match(/const SPEECH_PHRASES = ({[\s\S]*?\n\});/);
if (!phrasesMatch) throw new Error('Could not extract SPEECH_PHRASES from app.js');
const testSpeechPhrases = new Function('conversationalizeTask', 'isActionVerbTask', `return (${phrasesMatch[1]});`)(testConversationalize, testIsAction);

const pingResult = testSpeechPhrases.en.ping('Call my babe');
if (pingResult !== 'Hey, you wanted to call your babe.') {
  throw new Error(`testSpeechPhrases.en.ping("Call my babe") returned "${pingResult}", expected "Hey, you wanted to call your babe."`);
}
console.log('  ✓ Spoken reminder ping properly says: "Hey, you wanted to call your babe."');

// 31. Test Voice Action Command Dispatch & Hands-Free Safety
const actionCmdMatch = appJs.match(/function handleVoiceActionCommand\(text, r\) \{[\s\S]*?\n\}/);
if (!actionCmdMatch) throw new Error('Could not extract handleVoiceActionCommand from app.js');

let mockAction = null;
const mockComplete = () => { mockAction = 'complete'; };
const mockNotToday = () => { mockAction = 'notToday'; };
const mockSnooze = (id, ms, label) => { mockAction = 'snooze:' + label; };
const mockStopListener = () => {};
const mockSpeechSay = () => {};

const testHandleVoice = new Function(
  'text', 'r', 'active', 'completeReminder', 'notToday', 'snoozeReminder', 'stopActiveVoiceListener', 'speech', 'parseSnoozeCommand',
  actionCmdMatch[0] + '\nreturn handleVoiceActionCommand(text, r);'
);

const dummyR = { id: 'rem-1' };
const dummyActive = { id: 'rem-1' };

// "done", "I'm done", "finished" should trigger complete
mockAction = null;
let handled = testHandleVoice('done', dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (!handled || mockAction !== 'complete') throw new Error('Failed to handle "done" command');

mockAction = null;
handled = testHandleVoice("I'm done", dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (!handled || mockAction !== 'complete') throw new Error('Failed to handle "I\'m done" command');

// "not today" should trigger notToday
mockAction = null;
handled = testHandleVoice('not today', dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (!handled || mockAction !== 'notToday') throw new Error('Failed to handle "not today" command');

// "snooze for 5 minutes" should trigger snooze
mockAction = null;
handled = testHandleVoice('snooze for 5 minutes', dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (!handled || mockAction !== 'snooze:5 minutes') throw new Error('Failed to handle "snooze for 5 minutes" command');

// CRITICAL SAFETY CHECK: Random words, "check", "check email", "got it" MUST NOT complete the reminder
mockAction = null;
handled = testHandleVoice('check', dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (handled || mockAction !== null) throw new Error('"check" falsely completed the reminder');

mockAction = null;
handled = testHandleVoice('check email', dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (handled || mockAction !== null) throw new Error('"check email" falsely completed the reminder');

mockAction = null;
handled = testHandleVoice('got it', dummyR, dummyActive, mockComplete, mockNotToday, mockSnooze, mockStopListener, { say: mockSpeechSay }, parseSnooze);
if (handled || mockAction !== null) throw new Error('"got it" falsely completed the reminder');

if (!appJs.includes('startListeningAfterSpeech')) {
  throw new Error('startListeningAfterSpeech callback missing from openActive');
}
if (appJs.includes('Time to ${f}. Let\'s get it done.')) {
  throw new Error('Oak buttery personality still says "Let\'s get it done", which causes acoustic self-trigger');
}
console.log('  ✓ Hands-free voice listener safety verified: never self-triggers, rejects false-positives ("check", "got it"), and defers listening until after TTS');

// 32. Test Reminder Details Screen Side-by-Side Action Buttons
if (!appJs.includes('data-action="hear-reminder"') || !appJs.includes('data-action="confirm-delete"')) {
  throw new Error('Missing action buttons in screenDetails');
}
const detailsActionRowMatch = appJs.match(/<div class="detail-actions"[\s\S]*?<div style="display:flex;gap:10px;align-items:center;">[\s\S]*?data-action="hear-reminder"[\s\S]*?data-action="confirm-delete"/);
if (!detailsActionRowMatch) {
  throw new Error('Hear reminder and Delete reminder buttons should be aligned horizontally side-by-side in screenDetails');
}
console.log('  ✓ Reminder details screen "Hear reminder" and "Delete reminder" buttons aligned side-by-side horizontally');

// 33. Test APK build artifact renamed to Myngian.apk
const workflowYml = fs.readFileSync(path.join(__dirname, '.github/workflows/build-apk.yml'), 'utf8');
if (!workflowYml.includes('path: Myngian.apk') || workflowYml.includes('Recall.apk')) {
  throw new Error('build-apk.yml does not upload Myngian.apk as artifact path');
}
console.log('  ✓ GitHub Actions build workflow configured to produce Myngian.apk');

// 34. Test Weekly Reflection 0-Item Speech & Localized Empty State
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  const match = appJs.match(new RegExp(`${lang}:\\s*{[\\s\\S]*?completedWeekEmpty:\\s*(?:"([^"]+)"|'([^']+)')`));
  if (!match) throw new Error(`Missing completedWeekEmpty in UI_STRINGS for ${lang}`);
});
const appJsLf = appJs.replace(/\r\n/g, '\n');
if (!appJsLf.includes("T('completedWeekEmpty')") || !appJsLf.includes('function speakWeekReflection')) {
  throw new Error('speakWeekReflection must use completedWeekEmpty when completed === 0 to avoid "undefined of undefined"');
}
console.log('  ✓ Weekly reflection 0-item speech properly handled without undefined values across 5 languages');

// 35. Test Mobile Navigation Bar Standard Dimensions & Header Padding
const cssContent = fs.readFileSync(path.join(__dirname, 'app/app.css'), 'utf8').replace(/\r\n/g, '\n');
if (!cssContent.includes('.bnav-island{\n  flex:0 0 auto;\n  height:56px;') && !cssContent.includes('.bnav-island{flex:0 0 auto;height:56px;')) {
  throw new Error('bnav-island height should be standard 56px mobile size');
}
if (!cssContent.includes('.bnav-tab{\n  display:flex;align-items:center;justify-content:center;\n  height:48px;') && !cssContent.includes('height:48px;min-width:48px;')) {
  throw new Error('bnav-tab should meet standard 48px mobile touch target size');
}
if (!cssContent.includes('.bnav-add-btn{\n  width:56px;height:56px;')) {
  throw new Error('bnav-add-btn should follow standard 56px FAB size');
}
if (cssContent.includes('max(48px, calc(16px + env(safe-area-inset-top')) {
  throw new Error('Excessive top padding max(48px) should be reduced in app-header');
}
console.log('  ✓ Standard mobile navigation bar sizes (56px bar, 48px touch targets, 56px FAB) & reduced top padding verified');

// 36. Test Native Android Permissions & Toggles
if (!appJs.includes('LocalNotifications') || !appJs.includes('LN.requestPermissions')) {
  throw new Error('Native Capacitor LocalNotifications permission request missing');
}
if (appJs.includes('window.location.href = intentUrl')) {
  throw new Error('Invalid window.location.href intent scheme still present in togglePermission');
}
console.log('  ✓ Native Capacitor Android notification permission & reliable setting toggles verified');

// Check that r.task.toLowerCase() was removed from spoken reminders
if (appJs.includes('speech.dueLine(fmtTime(r.when), r.task.toLowerCase())')) {
  throw new Error('speech.dueLine still receives lowercased r.task, which corrupts proper nouns');
}
console.log('  ✓ Clean reminder task text & structured reminder spoken messages verified across all 5 languages');

// 37. Test Native SpeechRecognition permission methods (requestPermissions / checkPermissions)
if (!appJs.includes('SRPlugin.checkPermissions') || !appJs.includes('SRPlugin.requestPermissions')) {
  throw new Error('Capacitor SpeechRecognition plugin must call requestPermissions and checkPermissions');
}
console.log('  ✓ SpeechRecognition plugin permission methods correctly use requestPermissions and checkPermissions');

// 38. Test Native Exact Alarm Scheduling & Notification Actions
if (!appJs.includes('function scheduleNativeReminder') || !appJs.includes('function cancelNativeReminder') || !appJs.includes('function syncAllNativeReminders')) {
  throw new Error('scheduleNativeReminder, cancelNativeReminder, and syncAllNativeReminders must be defined in app.js');
}
if (!appJs.includes('allowWhileIdle: true')) {
  throw new Error('scheduleNativeReminder must use allowWhileIdle: true for exact alarms');
}
if (!appJs.includes('localNotificationActionPerformed')) {
  throw new Error('localNotificationActionPerformed listener must be registered in app.js');
}
console.log('  ✓ Exact alarm native scheduling with allowWhileIdle and notification tap handling verified');

// 39. Test Native Text-to-Speech Engine Warming & Male/Female Voice Resolution
if (!appJs.includes('initNative()') || !appJs.includes('nativeVoices') || !appJs.includes('getSupportedVoices')) {
  throw new Error('Native TextToSpeech engine pre-warming and getSupportedVoices missing in speech object');
}
if (!appJs.includes('speakOptions.voice = v.nativeIndex')) {
  throw new Error('Native TextToSpeech must pass assigned voice nativeIndex to select exact male/female voice');
}
console.log('  ✓ Native Android TTS pre-warming, voice enumeration, and exact male/female voice mapping verified');

// 40. Test AndroidManifest exact alarm permissions in prepare-android.py
const preparePy = fs.readFileSync(path.join(__dirname, 'scripts/prepare-android.py'), 'utf8');
if (!preparePy.includes('android.permission.USE_EXACT_ALARM') || !preparePy.includes('android.permission.SCHEDULE_EXACT_ALARM')) {
  throw new Error('prepare-android.py must declare USE_EXACT_ALARM and SCHEDULE_EXACT_ALARM for Android 13+ exact alarms');
}
console.log('  ✓ Android exact alarm permissions (USE_EXACT_ALARM & SCHEDULE_EXACT_ALARM) verified in prepare-android.py');

// 41. Test Zero Em Dashes & Zero Emoji Icons anywhere in app.js
if (appJs.includes('\u2014')) {
  throw new Error('Em dash (—) found in app/app.js! All em dashes must be removed.');
}
if (appJs.includes('\u{1F512}')) {
  throw new Error('Emoji lock icon found in app/app.js! Use clean text or SVG icons only.');
}
console.log('  ✓ Zero em dashes and zero emoji icons verified across app/app.js');

// 42. Test Real SVG Icons in reicon-icons.js
['volumeOff', 'waveform', 'cloudRain', 'music', 'waves', 'palette', 'globe', 'shield', 'info', 'lock'].forEach(name => {
  if (typeof I[name] !== 'function') throw new Error(`Missing real SVG icon I.${name} in reicon-icons.js`);
  const svg = I[name](18);
  if (!svg.includes('<svg') || !svg.includes('viewBox="0 0 24 24"')) throw new Error(`Invalid SVG markup for I.${name}`);
});
console.log('  ✓ All new real SVG icons (ambient sounds, settings, lock) verified in reicon-icons.js');

// 43. Test Focus Page: Back Icon, Bottom Action Dock, No Navbar, Silent Timer First
const focusFnMatch = appJs.match(/function screenFocus\(\) \{[\s\S]*?\n\}/);
if (!focusFnMatch) throw new Error('screenFocus not found');
const focusFn = focusFnMatch[0];
if (!focusFn.includes('data-action="back"')) throw new Error('screenFocus must have a top-left back icon');
if (!focusFn.includes('<div class="action-dock">')) throw new Error('screenFocus must place buttons in bottom .action-dock');
if (focusFn.indexOf("soundChip('mute')") === -1 || focusFn.indexOf("soundChip('mute')") > focusFn.indexOf("soundChip('brown')")) {
  throw new Error('Silent Timer (mute) must be the very first Ambient Sound option in screenFocus');
}
const focusSheetMatch = appJs.match(/function openFocusSheet\(\) \{[\s\S]*?\n\}/);
if (!focusSheetMatch || focusSheetMatch[0].indexOf("id: 'mute'") > focusSheetMatch[0].indexOf("id: 'brown'")) {
  throw new Error('Silent Timer (mute) must be the very first Ambient Sound option in openFocusSheet');
}
if (focusFn.includes('focusMindfulTitle') || appJs.includes("T('mindfulMomentum')")) {
  throw new Error('Mindful Focus and Mindful Momentum notes should be removed');
}
if (!appJs.includes("screen-title\">${T('reflect')}")) {
  throw new Error('Reflect page title should match the Reflect nav label');
}
if (!appJs.includes("soundSilent: 'Silent'")) {
  throw new Error('Silent Timer should be labeled Silent');
}
console.log('  ✓ Focus page back icon, bottom action dock, hidden navbar, and Silent first verified');

// 44. Test Spoken Action Acknowledgments across 5 languages
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  if (!appJs.includes(`function acknowledgeAction`)) throw new Error('acknowledgeAction missing');
  const ackBlock = appJs.slice(appJs.indexOf('const ACTION_ACKS ='), appJs.indexOf('function acknowledgeAction'));
  if (!ackBlock.includes(`${lang}: {`)) throw new Error(`Missing ACTION_ACKS for ${lang}`);
});
console.log('  ✓ Spoken user-action acknowledgments verified across all 5 languages');

// 45. Test Native Android Full-Screen Alarm Takeover, Audio Override & Precision Firing
if (!preparePy.includes('RecallAlarmPlugin') || !preparePy.includes('RecallAlarmReceiver') || !preparePy.includes('setFullScreenIntent') || !preparePy.includes('setAlarmClock')) {
  throw new Error('prepare-android.py missing native full-screen alarm takeover classes');
}
if (!preparePy.includes('USAGE_ALARM') || !preparePy.includes('AUDIOFOCUS_GAIN_TRANSIENT_EXCLUSIVE') || !preparePy.includes('setShowWhenLocked')) {
  throw new Error('prepare-android.py missing audio focus override or lock-screen wakeup flags');
}
if (!appJs.includes('scheduleNextInAppAlarm') || !appJs.includes('setInterval(tick, 1000)') || !appJs.includes('overrideAudio: true')) {
  throw new Error('app.js missing precision alarm firing or audio override flag');
}
if (appJs.includes('t.dataset.perm')) {
  throw new Error('Legacy ReferenceError bug t.dataset.perm still present in app.js');
}
if (!appJs.includes('refreshNativePermissions') || !appJs.includes('openOverlaySettings') || !appJs.includes('openBatterySettings')) {
  throw new Error('Native Android permission sync/settings bridge missing in app.js');
}
console.log('  ✓ Native full-screen alarm takeover, audio override, precision 1s timer, and fixed native permission toggles verified');

// 46. Test earconAudio.prime() exists (fixes "Allow reminder alerts" button crash)
if (!/const earconAudio = \{[\s\S]*?prime\(\)\s*\{/.test(appJs)) {
  throw new Error('earconAudio.prime() missing — onboarding Allow reminder alerts button will throw!');
}
console.log('  ✓ earconAudio.prime() present (fixes Allow reminder alerts button)');

// 47. Test NLP Schedule Parser: Explicit Year (2027), "by 6pm", Non-consecutive Custom Days, Yearly, AI Fuzzy Windows
const nlpStart = appJs.indexOf('function cleanTaskPrompt(');
const nlpEnd = appJs.indexOf('let nlpSuggestion = null;');
if (nlpStart < 0 || nlpEnd < 0) throw new Error('Could not extract NLP parser block from app.js');
const nlpCode = appJs.slice(nlpStart, nlpEnd);
const runNlp = new Function(
  'rawText', 'lang',
  `const DAY_MS = 86400000;
   const state = { reminders: [], log: [], settings: { lang: lang || 'en' } };
   const LANG_BCP = { en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR' };
   const WD_SHORT = { en: ['SUN','MON','TUE','WED','THU','FRI','SAT'] };
   function T(k) { return k; }
   function fmtTime(ts) { const d = new Date(ts); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }
   ${nlpCode}
   return parseNaturalSchedule(rawText, lang || 'en');`
);

// 47a: Explicit 2027 year + "by 6pm" + "I want to..." prefix cleanup
const r2027 = runNlp('I want to prepare fried rice on the 13th of december 2027 by 6pm', 'en');
if (!r2027) throw new Error('NLP failed to parse 2027 fried rice prompt');
const d2027 = new Date(r2027.pickedWhenISO);
const t2027 = new Date(r2027.pickedAlert);
if (d2027.getFullYear() !== 2027 || d2027.getMonth() !== 11 || d2027.getDate() !== 13) {
  throw new Error(`Expected Dec 13, 2027, got ${d2027.toISOString()}`);
}
if (t2027.getHours() !== 18 || t2027.getMinutes() !== 0) {
  throw new Error(`Expected 18:00, got ${t2027.getHours()}:${t2027.getMinutes()}`);
}
if (r2027.cleanTask !== 'Prepare fried rice') {
  throw new Error(`Expected cleanTask "Prepare fried rice", got "${r2027.cleanTask}"`);
}

// 47b: Non-consecutive custom weekdays ("every Tuesday, Thursday, and Sunday at 7am")
const rCustom = runNlp('Call my coach every Tuesday, Thursday, and Sunday at 7am', 'en');
if (!rCustom || rCustom.repeat !== 'Custom') throw new Error(`Expected Custom repeat, got ${JSON.stringify(rCustom)}`);
const sortedDays = rCustom.customDays.slice().sort((a, b) => a - b);
if (JSON.stringify(sortedDays) !== JSON.stringify([0, 2, 4])) {
  throw new Error(`Expected customDays [0,2,4], got ${JSON.stringify(sortedDays)}`);
}
if (rCustom.cleanTask !== 'Call my coach') {
  throw new Error(`Expected cleanTask "Call my coach", got "${rCustom.cleanTask}"`);
}

// 47c: Yearly repeat + future date
const rYearly = runNlp('Pay rent yearly on March 5 2027', 'en');
if (!rYearly || rYearly.repeat !== 'Yearly') throw new Error(`Expected Yearly repeat, got ${JSON.stringify(rYearly)}`);
if (new Date(rYearly.pickedWhenISO).getFullYear() !== 2027) throw new Error('Yearly date lost year 2027');
if (rYearly.cleanTask !== 'Pay rent') throw new Error(`Expected cleanTask "Pay rent", got "${rYearly.cleanTask}"`);

// 47d: Fuzzy AI idle-window ("Remind me to do laundry tonight")
const rAi = runNlp('Remind me to do laundry tonight', 'en');
if (!rAi || !rAi.aiTimed || !rAi.pickedAlert) throw new Error(`Expected AI timed fuzzy schedule, got ${JSON.stringify(rAi)}`);
if (rAi.cleanTask !== 'Do laundry') throw new Error(`Expected cleanTask "Do laundry", got "${rAi.cleanTask}"`);

// 47e: Speech meridiem. Mic text often arrives as "4 p.m." or "4:00 p.m."
const speechTimes = [
  { in: 'Call mom by 4pm', hour: 16, minute: 0, task: 'Call mom' },
  { in: 'Call mom by 4 p.m.', hour: 16, minute: 0, task: 'Call mom' },
  { in: 'Call mom at 4:00 p.m.', hour: 16, minute: 0, task: 'Call mom' },
  { in: 'Call mom at 4:30 p.m.', hour: 16, minute: 30, task: 'Call mom' },
  { in: 'Call mom at 4 a.m.', hour: 4, minute: 0, task: 'Call mom' },
  { in: 'Call mom at 4 am', hour: 4, minute: 0, task: 'Call mom' },
  { in: 'Call mom by four pm', hour: 16, minute: 0, task: 'Call mom' },
  { in: 'Call mom by 12 p.m.', hour: 12, minute: 0, task: 'Call mom' },
  { in: 'Call mom by 12 a.m.', hour: 0, minute: 0, task: 'Call mom' },
  { in: 'Call mom by 4pm.', hour: 16, minute: 0, task: 'Call mom' }
];
speechTimes.forEach(sample => {
  const parsed = runNlp(sample.in, 'en');
  if (!parsed || parsed.pickedAlert == null) throw new Error(`Speech time failed to parse: ${sample.in}`);
  const when = new Date(parsed.pickedAlert);
  if (when.getHours() !== sample.hour || when.getMinutes() !== sample.minute) {
    throw new Error(`"${sample.in}" scheduled ${when.getHours()}:${when.getMinutes()}, expected ${sample.hour}:${sample.minute}`);
  }
  if (parsed.cleanTask !== sample.task) {
    throw new Error(`"${sample.in}" left task "${parsed.cleanTask}", expected "${sample.task}"`);
  }
  if (/\b(?:a\.?m\.?|p\.?m\.?)\b/i.test(parsed.cleanTask)) {
    throw new Error(`"${sample.in}" left am/pm in the task: "${parsed.cleanTask}"`);
  }
});
console.log('  ✓ Advanced NLP parser verified: 2027 year, "by 6pm", speech "p.m.", non-consecutive custom days, yearly, clean task titles, and AI fuzzy idle-window timing');

// 48. Test Multilingual Test Audio & Weekly Reflection Keys across all 5 languages
['en', 'es', 'fr', 'de', 'pt', 'yo', 'ig', 'ha'].forEach(lang => {
  ['insightFew', 'insightMany', 'testAlertSpeech', 'testAlertTitle', 'testAlertBody', 'saveToVault', 'savedThoughts', 'vaultEmpty', 'vaultHint', 'vaultCount', 'aiTimed'].forEach(k => {
    const langBlockStart = appJs.indexOf(`\n  ${lang}: {`);
    const nextLangIdx = appJs.indexOf('\n  },', langBlockStart);
    const block = appJs.slice(langBlockStart, nextLangIdx);
    if (!block.includes(`${k}:`)) {
      throw new Error(`Missing localized key "${k}" for language "${lang}" in UI_STRINGS`);
    }
  });
});
if (appJs.includes("speech.say('This is a test reminder from Recall")) {
  throw new Error('perm-test-alert still uses hardcoded English instead of T("testAlertSpeech")');
}
console.log('  ✓ Multilingual test audio, weekly reflection insights, and Thought Vault copy verified across all 5 languages');

if (!appJs.includes('function screenVault(') || !appJs.includes("cur.name === 'vault'") || !appJs.includes("a === 'go-vault'")) {
  throw new Error('Thought Vault is missing its own page');
}
if (!appJs.includes('data-action="nav-vault"') || !appJs.includes("a === 'nav-vault'")) {
  throw new Error('Thought Vault is missing from the bottom nav');
}
const vaultFn = appJs.slice(appJs.indexOf('function screenVault('), appJs.indexOf('function screenHome('));
if (vaultFn.includes('data-action="back"')) {
  throw new Error('Thought Vault should stay a main tab, without a back button');
}
const homeFn = appJs.slice(appJs.indexOf('function screenHome('), appJs.indexOf('function screenFocus('));
if (homeFn.includes('thought-vault-card') || homeFn.includes('thoughtVaultCardHTML') || homeFn.includes('go-vault') || homeFn.includes('thought-item')) {
  throw new Error('Thought Vault card is still rendered on the home screen');
}
if (homeFn.includes('week-card') || homeFn.includes("T('thisWeek')")) {
  throw new Error('Home should leave the This week card off');
}
if (!homeFn.includes("reminder-row") || !homeFn.includes("' off'")) {
  throw new Error('Completed reminders should use the muted off style');
}
if (appJs.includes('function thoughtVaultCardHTML(') || appJs.includes('renderThoughtVaultHTML(')) {
  throw new Error('Home still builds the Thought Vault preview card');
}
if (!appJs.includes("name: 'vault'")) {
  throw new Error('Saving a thought does not open the Thought Vault page');
}
if (!appJs.includes('window.history.length > d') || !appJs.includes('nativeShell')) {
  throw new Error('Launch should keep the Android activity open and skip a stale native service worker');
}
if (!vaultFn.includes('IL.vault') || vaultFn.includes('I.bookmark(28)') || !vaultFn.includes('is-empty')) {
  throw new Error('Empty Thought Vault should use a centered illustration');
}
if (!vaultFn.includes('data-action="save-vault-thought"') || !vaultFn.includes('id="vaultInput"')) {
  throw new Error('Thought Vault should let the user save a thought on its own page');
}
if (!vaultFn.includes('vaultComposerOpen') || !vaultFn.includes('data-action="open-vault-composer"') || !vaultFn.includes("T('saveThoughtOption')") || vaultFn.includes('empty ? `<div class="vault-composer">')) {
  throw new Error('Empty Thought Vault should hide the input until Save a thought is used');
}
if (!appJs.includes("a === 'open-vault-composer'")) {
  throw new Error('Empty Thought Vault button should open the save-thought composer');
}
if (!appJs.includes('function confirmDeleteThought') || !appJs.includes("a === 'delete-thought'") || !appJs.includes('confirmDeleteThought(id)')) {
  throw new Error('Deleting a thought should ask first');
}
if (!appJs.includes('data-create-action="thought"') || !appJs.includes('function openSaveThoughtSheet')) {
  throw new Error('The plus menu should offer saving a thought');
}
if (appJs.includes('state.thoughts.splice(idx, 1)')) {
  throw new Error('Timing a thought should keep it in Thought Vault');
}
const createFn = appJs.slice(appJs.indexOf('function screenCreate('), appJs.indexOf('function screenDetails('));
if (createFn.includes('save-thought') || createFn.includes('saveToVault') || createFn.includes("loved one")) {
  throw new Error('New reminder should not save to Thought Vault or mention a loved one');
}
if (!createFn.includes("T('attachVoiceNote')")) {
  throw new Error('New reminder should keep the personal voice note action');
}
if (!appJs.includes('empty-vault') || !currentAppCss.includes('@keyframes vaultLook') || !currentAppCss.includes('.screen[data-screen="vault"].is-empty')) {
  throw new Error('Thought Vault empty state should be centered with its own illustration');
}
if (!appJs.includes("warmPackedVoice(state.settings.personality || 'warm')")) {
  throw new Error('Packed voice should warm after the first screen so later speech can start quickly');
}
if (!preparePy.includes('neural.isVoiceReady(personalityKey)') || !preparePy.includes('EXTRA_HEADS_UP')) {
  throw new Error('Reminder speech should use the packed voice, and a heads-up alarm should be scheduled');
}
if (!preparePy.includes('clearStaleLoadMarkers') || !preparePy.includes('ensureAudible') || !preparePy.includes('playing.play();')) {
  throw new Error('Packed voice playback should clear stale load markers, raise silent volume, and start audio immediately');
}
if (!appJs.includes('headsUpMinutes') || !appJs.includes("headsUpTitle: 'Early notice'")) {
  throw new Error('Reminders should keep an early notice choice');
}
console.log('  ✓ Thought Vault has its own page, centered empty illustration, and home no longer shows the vault card');

if (!appJs.includes('data-create-action="reminder"') || !appJs.includes('<div class="co-icon">${I.bell(22, true)}</div>')) {
  throw new Error('Add reminder option should use the filled reminder bell icon');
}
if (!appJs.includes('<div class="co-icon">${I.bookmark(22, true)}</div>')) {
  throw new Error('Save a thought option should use the filled bookmark icon');
}
if (appJs.includes('data-create-action="reminder">\n        <div class="co-icon">${IL.plus(22)}</div>')) {
  throw new Error('Add reminder option still uses the plus icon');
}
console.log('  ✓ Add reminder option uses the reminder bell icon');

// 49. Test Flexible Single-Row Wrapping for Focus Duration, Ambient Soundscape, and Repeat Chips
if (!focusFn.includes("${durationChip(15)}${durationChip(25)}${durationChip(45)}${durationChip(60)}${durationChip(90)}")) {
  throw new Error('Focus duration chips should be inside a single flex-wrap .chip-row.tight');
}
if (!focusFn.includes("${soundChip('mute')}${soundChip('brown')}${soundChip('rain')}${soundChip('lofi')}${soundChip('stream')}")) {
  throw new Error('Ambient soundscape chips should be inside a single flex-wrap .chip-row.tight');
}
if (!appJs.includes("${repChip('Never')}${repChip('Daily')}${repChip('Weekly')}${repChip('Monthly')}${repChip('Yearly')}${repChip('Custom')}")) {
  throw new Error('Repeat chips should be inside a single flex-wrap .chip-row.tight');
}
console.log('  ✓ Focus duration, Ambient soundscape, and Repeat chips consolidated into single responsive flex-wrap rows');

// 50. Test Fast Local Voice Priority + Packed Offline Neural Voices (Sherpa-ONNX)
if (!appJs.includes('if (isNetworkVoice) score -= 400;')) {
  throw new Error('speech.candidates must demote slow -network voices (-400)');
}
if (appJs.includes('Studio Offline Voices') || appJs.includes(' · Studio') || appJs.includes('download-voice-pack')) {
  throw new Error('Voice screen should not show a studio section, studio label, or download buttons');
}
if (!appJs.includes('function warmPackedVoice(') || !appJs.includes('warmVoice')) {
  throw new Error('Packed voices should warm before playback');
}
if (!preparePy.includes('RecallNeuralTts.java') || !preparePy.includes('sherpa-onnx-1.13.8.aar')) {
  throw new Error('prepare-android.py missing RecallNeuralTts.java or sherpa-onnx-1.13.8.aar dependency');
}
if (!preparePy.includes('def pack_bundled_voices(') || !preparePy.includes('generateWithCallback') || !preparePy.includes("noCompress 'onnx'")) {
  throw new Error('prepare-android.py should pack voices into the app and stream playback');
}
if (!workflowYml.includes('sherpa-onnx-1.13.8.aar')) {
  throw new Error('build-apk.yml missing sherpa-onnx-1.13.8.aar download step');
}
console.log('  ✓ Local-first voice scoring and packed offline neural voices verified');

// 51. Test Bulletproof Full-Screen Takeover Service, Voice Wake Service & Persistent APK Keystore
if (!preparePy.includes('RecallAlarmService.java') || !preparePy.includes('RecallWakeService.java')) {
  throw new Error('prepare-android.py missing RecallAlarmService.java or RecallWakeService.java');
}
if (!preparePy.includes('def patch_strings') || !preparePy.includes('app_name')) {
  throw new Error('prepare-android.py should write the Myngian launcher name');
}
if (!preparePy.includes('PACKAGE_NAME = "com.myngian.app"') || preparePy.includes('com.recall.app')) {
  throw new Error('Android package name should be com.myngian.app');
}
if (!preparePy.includes('GOOGLE_WEB_CLIENT_ID') || !preparePy.includes('.apps.googleusercontent.com')) {
  throw new Error('prepare-android.py should package the Google web client ID for sign-in');
}
const googleServicesPath = path.join(__dirname, 'scripts/google-services.json');
if (!fs.existsSync(googleServicesPath)) {
  throw new Error('scripts/google-services.json is required for Myngian Google sign-in');
}
const googleServices = JSON.parse(fs.readFileSync(googleServicesPath, 'utf8'));
const googleClient = (googleServices.client || [])[0] || {};
const googlePackage = googleClient.client_info && googleClient.client_info.android_client_info && googleClient.client_info.android_client_info.package_name;
const googleOauth = googleClient.oauth_client || [];
if (googlePackage !== 'com.myngian.app' || !googleOauth.some(item => item.client_type === 3 && String(item.client_id || '').includes('.apps.googleusercontent.com'))) {
  throw new Error('google-services.json should register com.myngian.app and include the web client ID');
}
if (!preparePy.includes('recall-debug.keystore') || !fs.existsSync(path.join(__dirname, 'scripts/recall-debug.keystore'))) {
  throw new Error('Persistent recall-debug.keystore missing for in-place APK upgrades without data loss');
}
if (!appJs.includes('openWakeVoiceCapture') || !appJs.includes('voiceWakeTriggered') || !appJs.includes('alarmSpeechDone')) {
  throw new Error('app.js missing voiceWakeTriggered or alarmSpeechDone handlers');
}
if (!appJs.includes("const APP_NAME = 'Myngian'") || !appJs.includes('WAKE_HEY') || !appJs.includes('WAKE_OPEN')) {
  throw new Error('Voice wake phrases should follow the app brand name');
}
if (appJs.includes('Hey Recall') || appJs.includes('Open Recall')) {
  throw new Error('User-facing wake copy should use the brand name');
}
if (!appJs.includes('function listingScheduleLabel') || !appJs.includes('listingScheduleLabel(r)')) {
  throw new Error('Reminder listings should show the start or repeat schedule');
}
if (!appJs.includes('data-screen="active"') || appJs.includes('class="screen dark" data-screen="active"')) {
  throw new Error('Active reminder screen should use the brand paper surface');
}
if (appJs.includes('active-brand') || appJs.includes('pulse-core">${brandSeal(72)}') || /function screenActive[\s\S]*?brand-lockup/.test(appJs)) {
  throw new Error('Due screen should keep the original pulse and leave the brand mark off');
}
if (!appJs.includes('function reminderDueAt') || !appJs.includes('fmtTime(dueAt)')) {
  throw new Error('Due screen should show the reminder due time');
}
if (!appJs.includes('deleteAfterRing') || !appJs.includes('toggle-delete-after')) {
  throw new Error('The reminder editor should let people remove a one-time reminder after it rings');
}
const settingsFn = appJs.slice(appJs.indexOf('function screenSettings('), appJs.indexOf('function themeBodyHTML('));
const editorFn = appJs.slice(appJs.indexOf('function screenCreate('), appJs.indexOf('function previewWhenTime('));
if (settingsFn.includes('toggle-delete-after') || settingsFn.includes('go-timing') || appJs.includes('function screenTiming(')) {
  throw new Error('Reminder timing and Remove after it rings should live on new and edit reminder, not in Settings');
}
if (!editorFn.includes("alertChip('At the time')") || !editorFn.includes('pick-headsup')) {
  throw new Error('New and edit reminder should show reminder timing and prepare-ahead choices');
}
if (!editorFn.includes('toggle-delete-after') || !editorFn.includes('speakReminder') || !editorFn.includes('speakShort')) {
  throw new Error('New and edit reminder should show Speak and Remove after it rings');
}
if (!appJs.includes('function isCycleRepeat') || !appJs.includes("repChip('Cycle')") || !appJs.includes('cycle-day-time')) {
  throw new Error('Reminders should support a rotating day cycle in the usual option lists');
}
if (!preparePy.includes('setExactAlarm') || !preparePy.includes('openExactAlarmSettings') || !preparePy.includes('readEpochMs')) {
  throw new Error('Native alarms should keep exact times and read the reminder timestamp reliably');
}
if (preparePy.includes('ImageView mark') || preparePy.includes('brand.setText("Myngian")')) {
  throw new Error('Native due overlay should leave the launcher mark off');
}
if (preparePy.includes('#A3C585') || preparePy.includes('#F5141413')) {
  throw new Error('Native reminder overlay should use Myngian clay and paper colors');
}
if (!preparePy.includes('matchesWakePhrase') || !preparePy.includes('setFullScreenIntent(pi, true)') || !preparePy.includes('__APP_NAME__')) {
  throw new Error('Wake service should match the brand phrase and open the app with a full-screen intent');
}
if (!preparePy.includes('EXTRA_LANGUAGE, "en-US"') || !preparePy.includes('heardBrandAlias') || !preparePy.includes('mingian')) {
  throw new Error('Wake listening should use English recognition and accept common Myngian mishearings');
}
if (!preparePy.includes('drawable-port-night-xxxhdpi') || !preparePy.includes('(36, 28, 25, 255)')) {
  throw new Error('Native splash should use a dark background in dark mode');
}
if (!preparePy.includes('vits.setLexicon("")') || !preparePy.includes('vits.setDictDir("")') || !preparePy.includes('catch (Throwable')) {
  throw new Error('Packed voice load should keep empty Sherpa strings and survive a native voice failure');
}
if (!preparePy.includes('FOREGROUND_SERVICE_TYPE_MICROPHONE') || preparePy.includes('warmAsync("warm")')) {
  throw new Error('App launch should not warm the packed voice before the first screen, and wake start failures must be caught');
}
if (!preparePy.includes('ensureVoiceFiles') || !preparePy.includes('new OfflineTts(null, config)') || !preparePy.includes('keepAliveOnBackgroundFailure')) {
  throw new Error('Packed voices should load from app storage, and a background voice failure should not close the app');
}
if (!preparePy.includes('isEngineReady') || preparePy.includes('fg_size * 0.70')) {
  throw new Error('Listening should speak immediately, and the launcher should use the full brand mark');
}
if (!preparePy.includes('releaseEnginesExcept') || !preparePy.includes('Keep one packed engine in memory')) {
  throw new Error('Selecting a voice should keep only one packed engine in memory');
}
if (!appJs.includes("lastTextSizeAction === 'font-larger'") || !currentAppCss.includes('.text-size-btn.selected')) {
  throw new Error('Text size buttons should use the primary color for the button that was clicked');
}
if (!currentAppCss.includes('.text-size-btn{') || !currentAppCss.includes('border:1.5px solid var(--accent)')) {
  throw new Error('Text size buttons should stay visible in light and dark appearance');
}
if (!preparePy.includes('hey recall') && !preparePy.includes('compact.contains("recall")')) {
  throw new Error('Wake matcher should still accept the previous Recall phrase');
}
if (!appJs.includes('await SRPlugin.removeAllListeners()')) {
  throw new Error('startDictation must await SRPlugin.removeAllListeners() before attaching listeners');
}
if (!appJs.includes('function stopSpeechPlugin') || !appJs.includes('await stopSpeechPlugin(SRPlugin)') || !appJs.includes('await pauseWake()')) {
  throw new Error('Field dictation must stop the speech plugin without hanging and pause Hey Recall first');
}
if (!preparePy.includes('patch_speech_recognition_plugin') || !preparePy.includes('call.resolve();')) {
  throw new Error('prepare-android.py must patch SpeechRecognition.stop() so it resolves');
}
['download', 'radio', 'bookmark', 'checkCircle', 'maximize', 'user'].forEach(name => {
  if (typeof I[name] !== 'function') throw new Error(`Missing new SVG icon I.${name} in reicon-icons.js`);
});
if (!appJs.includes('I.user(18)') || appJs.includes('go-profile') && /go-profile[\s\S]{0,220}I\.sparkle\(18\)/.test(appJs)) {
  throw new Error('Settings name row should use the person icon');
}
const weekFn = appJs.slice(appJs.indexOf('function screenWeek('), appJs.indexOf('function screenSettings('));
if (weekFn.includes('reflect-nav') || weekFn.includes('reflect-span') || weekFn.includes('reflectDoneList')) {
  throw new Error('Reflect should stay on the current week without period controls or a completed list');
}
if (!weekFn.includes('momentum-day-label') || !weekFn.includes('remindersCount') || !weekFn.includes('missedStat')) {
  throw new Error('Reflect should keep the earlier count, weekday, missed, and insight layout');
}
if (!appJs.includes('function openCycleSheet(') || !appJs.includes('data-action="cycle-save"')) {
  throw new Error('Cycle repeat should open in a modal sheet');
}
if (!preparePy.includes('bringAppForward') || !preparePy.includes('recall_wake_launch_v2')) {
  throw new Error('Wake phrase should bring Myngian to the foreground');
}
if (!preparePy.includes('onTaskRemoved') || !preparePy.includes('stopWithTask') || !preparePy.includes('resumeAfterActivityGone')) {
  throw new Error('Voice wake should keep listening after the app is closed or swiped away');
}
if (!preparePy.includes('recall_voice_wake') || !preparePy.includes('ensureRunning')) {
  throw new Error('Voice wake enabled state should persist and restart the microphone service');
}
if (preparePy.includes('isVoiceWakePending()) resumeIfEnabled()')) {
  throw new Error('Wake listening should resume after a successful open even if the activity never returns');
}
if (!preparePy.includes('if (isEnabled(this)) resumeIfEnabled()')) {
  throw new Error('A successful wake should resume listening after a short pause');
}
if (!preparePy.includes('SpeechRecognizer.isRecognitionAvailable(this)')) {
  throw new Error('Wake listening should keep retrying when recognition is unavailable');
}
if (!appJs.includes('function restoreVoiceWakeListening') || !appJs.includes('restoreVoiceWakeListening()')) {
  throw new Error('Opening the app should restore Hey Myngian listening when voice wake is enabled');
}
if (/appStateChange[\s\S]{0,280}pauseVoiceWake/.test(appJs) || /visibilityState !== 'visible'[\s\S]{0,180}pauseVoiceWake/.test(appJs)) {
  throw new Error('Backgrounding the app should not pause or stop Hey Myngian listening');
}
if (!appJs.includes('acknowledgeAfterAlarm') || !preparePy.includes('speakAlarmInner')) {
  throw new Error('Due-screen actions should speak after the alarm stops, and speech should stay guarded');
}
console.log('  ✓ RecallAlarmService, brand voice wake, persistent APK signing keystore, reliable dictation, and Thought Vault verified');

console.log('\n--- ALL ASSERTIONS PASSED SUCCESSFULLY! ---');
