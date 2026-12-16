// Vera – Klick-Prototyp «Zweiter Blick» für den iPhone-Ablauftest (Phase 0, Schritt 9).
// Keine KI, kein Server, keine Speicherung: Text und Bild bleiben im Arbeitsspeicher
// und verlassen das Gerät nie. Alle Ergebnisse sind Platzhalter.
'use strict';

const T = {
  de: {
    protoBand: 'Prototyp für einen Test. Es wird nichts geprüft und nichts gespeichert.',
    installTitle: 'Vera auf den Home-Bildschirm legen',
    installIntro: 'So findest du Vera immer wieder, wie eine normale App:',
    installStepsIos: [
      'Tippe unten (oder oben rechts) auf das Teilen-Symbol: ein Quadrat mit Pfeil nach oben. Siehst du es nicht, tippe zuerst auf «…».',
      'Wähle «Zum Home-Bildschirm». Eventuell musst du dafür nach unten wischen oder «Mehr» antippen.',
      'Lass «Als Web-App öffnen» eingeschaltet und tippe auf «Hinzufügen».',
      'Schliesse Safari und öffne Vera über das neue Symbol auf dem Home-Bildschirm.'
    ],
    installStepsOther: [
      'Öffne das Menü des Browsers (drei Punkte).',
      'Wähle «App installieren» oder «Zum Startbildschirm hinzufügen».',
      'Öffne Vera über das neue Symbol.'
    ],
    installHint: 'Für den Test kannst du auch ohne Installation weitermachen.',
    installSkip: 'Ohne Installation weiter',
    homeTitle: 'Zweiter Blick',
    homeIntro: 'Hast du eine Nachricht bekommen, die dir komisch vorkommt? Vera schaut sie mit dir an.',
    homeCheck: 'Nachricht prüfen',
    homeHowto: 'Wie kopiere ich eine Nachricht?',
    homeLead: 'Testleitung',
    back: '‹ Zurück',
    checkTitle: 'Was möchtest du prüfen?',
    textTitle: '1. Text einfügen',
    pasteBtn: 'Einfügen',
    pasteHint: 'Erscheint «Einfügen» als kleine Blase, tippe sie an. Oder halte den Finger ins Feld und wähle «Einfügen».',
    pasteEmpty: 'In der Zwischenablage ist kein Text. Kopiere zuerst die Nachricht.',
    pasteFailed: 'Das hat nicht geklappt. Halte den Finger ins Feld und wähle «Einfügen».',
    or: 'oder',
    shotTitle: '2. Screenshot wählen',
    shotBtn: 'Screenshot aus Fotos wählen',
    shotRemove: 'Bild entfernen',
    runCheck: 'Prüfen',
    waiting: 'Vera schaut genau hin …',
    vScam: 'Betrug',
    vSuspicious: 'Verdächtig',
    vNone: 'Keine Warnzeichen gefunden',
    resultProtoNote: 'Prototyp: Dieses Ergebnis ist ein Beispiel und keine echte Prüfung.',
    whyTitle: 'Warum?',
    nextTitle: 'Was jetzt?',
    callbackTitle: 'Geht es um Geld, ein Passwort oder Eile?',
    callbackText: 'Dann ruf die Person oder Firma selbst an, über eine Nummer, die du schon kennst (z. B. auf deiner Karte oder im Telefonbuch). Nie über eine Nummer oder einen Link aus der Nachricht.',
    again: 'Weitere Nachricht prüfen',
    toHome: 'Zur Startseite',
    howtoTitle: 'So holst du eine Nachricht in Vera',
    howtoCopyTitle: 'Text kopieren (WhatsApp, SMS, Mail)',
    howtoCopy: [
      'Halte den Finger auf die Nachricht, bis ein Menü erscheint.',
      'Tippe auf «Kopieren».',
      'Öffne Vera, tippe auf «Nachricht prüfen» und dann auf «Einfügen».'
    ],
    howtoShotTitle: 'Screenshot machen',
    howtoShot: [
      'Drücke gleichzeitig kurz die Seitentaste und die Lauter-Taste.',
      'Der Screenshot landet in der Fotos-App.',
      'Öffne Vera, tippe auf «Nachricht prüfen» und dann auf «Screenshot aus Fotos wählen».'
    ],
    leadTitle: 'Testleitung',
    leadIntro: 'Nur für die Person, die den Test leitet. Nichts davon wird gespeichert; beim Schliessen der App ist alles weg.',
    leadNext: 'Nächstes Ergebnis',
    leadAuto: 'Automatisch (einfache Stichwörter, nur Beispiel)',
    leadStyle: 'Sprache der Antwort',
    leadSimple: 'Einfach',
    leadNormal: 'Normal',
    leadLog: 'Ablauf dieser Sitzung',
    leadLogHint: 'Zeiten in Sekunden seit dem Öffnen der App. Zum Abschreiben ins Protokoll.',
    leadClear: 'Ablauf löschen',
    standalone: 'Installierte App',
    browser: 'Im Browser',
    results: {
      scam: {
        simple: {
          why: ['Die Nachricht will, dass du schnell etwas tust.', 'Sie fragt nach Geld oder einem Code.', 'Der Link führt nicht zur echten Firma.'],
          next: 'Antworte nicht und tippe nichts an. Lösche die Nachricht. Wenn du unsicher bist, frag deine Eltern oder jemanden, dem du vertraust.'
        },
        normal: {
          why: ['Starker Zeitdruck («heute noch», «sofort»).', 'Aufforderung, Geld zu senden oder einen Code weiterzugeben.', 'Der Absender oder Link passt nicht zur genannten Firma.'],
          next: 'Nicht antworten, keinen Link öffnen, nichts bezahlen. Nachricht löschen und Absender blockieren. Wurde schon etwas eingegeben oder bezahlt, sofort die Bank anrufen und den Notfall-Assistenten öffnen.'
        }
      },
      suspicious: {
        simple: {
          why: ['Vera ist nicht sicher, wer die Nachricht geschickt hat.', 'Es gibt einen Link oder eine Bitte, die komisch ist.'],
          next: 'Tippe nichts an. Frag bei der Person oder Firma selbst nach, aber nicht über die Nachricht.'
        },
        normal: {
          why: ['Der Absender lässt sich nicht bestätigen.', 'Die Nachricht enthält einen Link oder eine Bitte, die zu typischen Betrugsmustern passt.'],
          next: 'Link nicht öffnen. Über einen bekannten Weg (eigene App, bekannte Nummer, offizielle Webseite) beim angeblichen Absender nachfragen.'
        }
      },
      none: {
        simple: {
          why: ['Vera hat nichts Auffälliges gefunden.', 'Das heisst nicht, dass die Nachricht sicher ist.'],
          next: 'Bleib aufmerksam. Wenn jemand Geld, ein Passwort oder einen Code will, frag immer zuerst nach.'
        },
        normal: {
          why: ['Keine bekannten Warnzeichen gefunden.', 'Das ist keine Garantie: neue Betrugsmaschen erkennt keine Prüfung sicher.'],
          next: 'Normal weitermachen, aber wachsam bleiben. Bei Bitten um Geld, Zugangsdaten oder bei Zeitdruck immer über eine bekannte Nummer zurückrufen.'
        }
      }
    }
  },
  en: {
    protoBand: 'Prototype for a test. Nothing is checked and nothing is stored.',
    installTitle: 'Add Vera to your Home Screen',
    installIntro: 'That way you can always find Vera, like a normal app:',
    installStepsIos: [
      'Tap the Share icon at the bottom (or top right): a square with an arrow pointing up. If you don’t see it, tap “…” first.',
      'Choose “Add to Home Screen”. You may need to swipe down or tap “More”.',
      'Leave “Open as Web App” switched on and tap “Add”.',
      'Close Safari and open Vera from the new icon on your Home Screen.'
    ],
    installStepsOther: [
      'Open the browser menu (three dots).',
      'Choose “Install app” or “Add to Home screen”.',
      'Open Vera from the new icon.'
    ],
    installHint: 'For the test you can also continue without installing.',
    installSkip: 'Continue without installing',
    homeTitle: 'Second Look',
    homeIntro: 'Got a message that feels odd? Vera takes a look at it with you.',
    homeCheck: 'Check a message',
    homeHowto: 'How do I copy a message?',
    homeLead: 'Test lead',
    back: '‹ Back',
    checkTitle: 'What would you like to check?',
    textTitle: '1. Paste text',
    pasteBtn: 'Paste',
    pasteHint: 'If “Paste” appears as a small bubble, tap it. Or press and hold in the box and choose “Paste”.',
    pasteEmpty: 'There is no text on the clipboard. Copy the message first.',
    pasteFailed: 'That didn’t work. Press and hold in the box and choose “Paste”.',
    or: 'or',
    shotTitle: '2. Choose a screenshot',
    shotBtn: 'Choose screenshot from Photos',
    shotRemove: 'Remove picture',
    runCheck: 'Check',
    waiting: 'Vera is taking a close look …',
    vScam: 'Scam',
    vSuspicious: 'Suspicious',
    vNone: 'No warning signs found',
    resultProtoNote: 'Prototype: this result is an example, not a real check.',
    whyTitle: 'Why?',
    nextTitle: 'What now?',
    callbackTitle: 'Is it about money, a password or a rush?',
    callbackText: 'Then call the person or company yourself, using a number you already know (e.g. on your card or in your contacts). Never a number or link from the message.',
    again: 'Check another message',
    toHome: 'Back to start',
    howtoTitle: 'How to get a message into Vera',
    howtoCopyTitle: 'Copy text (WhatsApp, SMS, email)',
    howtoCopy: [
      'Press and hold the message until a menu appears.',
      'Tap “Copy”.',
      'Open Vera, tap “Check a message”, then “Paste”.'
    ],
    howtoShotTitle: 'Take a screenshot',
    howtoShot: [
      'Briefly press the side button and the volume up button at the same time.',
      'The screenshot is saved in the Photos app.',
      'Open Vera, tap “Check a message”, then “Choose screenshot from Photos”.'
    ],
    leadTitle: 'Test lead',
    leadIntro: 'Only for the person running the test. Nothing here is stored; closing the app clears everything.',
    leadNext: 'Next result',
    leadAuto: 'Automatic (simple keywords, example only)',
    leadStyle: 'Wording of the answer',
    leadSimple: 'Simple',
    leadNormal: 'Normal',
    leadLog: 'Steps in this session',
    leadLogHint: 'Times in seconds since the app was opened. Copy them into the test sheet.',
    leadClear: 'Clear steps',
    standalone: 'Installed app',
    browser: 'In browser',
    results: {
      scam: {
        simple: {
          why: ['The message wants you to act fast.', 'It asks for money or a code.', 'The link does not go to the real company.'],
          next: 'Don’t answer and don’t tap anything. Delete the message. If you are unsure, ask your parents or someone you trust.'
        },
        normal: {
          why: ['Strong time pressure (“today”, “immediately”).', 'Request to send money or pass on a code.', 'The sender or link does not match the company named.'],
          next: 'Don’t reply, don’t open links, don’t pay. Delete the message and block the sender. If you already entered or paid something, call your bank right away and open the emergency assistant.'
        }
      },
      suspicious: {
        simple: {
          why: ['Vera isn’t sure who sent the message.', 'There is a link or a request that seems odd.'],
          next: 'Don’t tap anything. Ask the person or company yourself, but not through the message.'
        },
        normal: {
          why: ['The sender cannot be confirmed.', 'The message contains a link or request that matches common scam patterns.'],
          next: 'Don’t open the link. Check with the supposed sender through a known channel (their own app, a known number, the official website).'
        }
      },
      none: {
        simple: {
          why: ['Vera found nothing unusual.', 'That does not mean the message is safe.'],
          next: 'Stay alert. If someone wants money, a password or a code, always check first.'
        },
        normal: {
          why: ['No known warning signs found.', 'This is no guarantee: no check reliably detects new scams.'],
          next: 'Carry on, but stay alert. For requests for money or login details, or under time pressure, always call back on a known number.'
        }
      }
    }
  }
};

// Zustand nur im Arbeitsspeicher. Nichts in localStorage, IndexedDB oder Cookies.
const state = {
  lang: (navigator.language || 'de').toLowerCase().startsWith('en') ? 'en' : 'de',
  screen: null,
  prev: 'home',
  imageUrl: null,
  t0: performance.now(),
  log: []
};

const $ = (sel) => document.querySelector(sel);
const t = (key) => T[state.lang][key];

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const isIos = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function logStep(what) {
  const s = ((performance.now() - state.t0) / 1000).toFixed(1);
  state.log.push(`${s.padStart(6)} s  ${what}`);
  const pre = $('#log');
  if (pre) pre.textContent = state.log.join('\n');
}

function fillList(el, items) {
  el.replaceChildren(...items.map((txt) => {
    const li = document.createElement('li');
    li.textContent = txt;
    return li;
  }));
}

function render() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-t]').forEach((el) => {
    const v = t(el.dataset.t);
    if (typeof v === 'string') el.textContent = v;
  });
  $('#lang-toggle').textContent = state.lang === 'de' ? 'EN' : 'DE';
  fillList($('#install-steps'), isIos() ? t('installStepsIos') : t('installStepsOther'));
  fillList($('#howto-copy'), t('howtoCopy'));
  fillList($('#howto-shot'), t('howtoShot'));
  $('#msg').placeholder = state.lang === 'de' ? 'Nachricht hier einfügen …' : 'Paste the message here …';
  $('#env').textContent = `${isStandalone() ? t('standalone') : t('browser')} · ${navigator.userAgent}`;
  if (state.lastResult) showResult(state.lastResult, false);
}

function go(name) {
  if (name === 'back') name = state.prev || 'home';
  if (state.screen && state.screen !== name) state.prev = state.screen;
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== `s-${name}`; });
  state.screen = name;
  window.scrollTo(0, 0);
  logStep(`Bildschirm: ${name}`);
}

function updateRunButton() {
  $('#run-check').disabled = !($('#msg').value.trim() || state.imageUrl);
}

async function pasteFromClipboard() {
  logStep('Einfügen-Knopf getippt');
  const hint = $('#paste-hint');
  try {
    // Safari zeigt dazu eine eigene «Einfügen»-Blase, die die Person bestätigen muss.
    const text = await navigator.clipboard.readText();
    if (!text) { hint.textContent = t('pasteEmpty'); logStep('Zwischenablage leer'); return; }
    $('#msg').value = text;
    logStep(`Text eingefügt (${text.length} Zeichen)`);
  } catch (e) {
    hint.textContent = t('pasteFailed');
    $('#msg').focus();
    logStep('Einfügen über Knopf fehlgeschlagen');
  }
  updateRunButton();
}

function setImage(file) {
  clearImage();
  if (!file) return;
  // Das Bild wird nur lokal angezeigt (blob:-Adresse) und nie gesendet.
  state.imageUrl = URL.createObjectURL(file);
  $('#shot-img').src = state.imageUrl;
  $('#shot-preview').hidden = false;
  logStep('Screenshot gewählt');
  updateRunButton();
}

function clearImage() {
  if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
  state.imageUrl = null;
  $('#shot-img').removeAttribute('src');
  $('#shot-preview').hidden = true;
  $('#shot').value = '';
  updateRunButton();
}

// Platzhalter: ein paar Stichwörter, damit der Ablauf glaubwürdig wirkt. Keine echte Prüfung.
const MONEY = /(geld|zahl|bezahl|twint|überweis|konto|karte|code|passwort|password|pay|money|bank|card|transfer|gebühr|fee|zoll|customs)/i;
const RUSH = /(sofort|dringend|heute|gesperrt|letzte|immediately|urgent|today|blocked|last chance|innert|within)/i;
const LINK = /(https?:\/\/|www\.|\.[a-z]{2,}\/)/i;

function placeholderVerdict(text, hasImage) {
  const forced = document.querySelector('input[name="forced"]:checked').value;
  const risky = MONEY.test(text) || RUSH.test(text);
  // Geht es um Geld, Zugangsdaten oder Eile, kommt der Rückruf-Rat immer, auch bei «Keine Warnzeichen».
  if (forced !== 'auto') return { kind: forced, callback: forced !== 'none' || risky };
  if (MONEY.test(text) && (RUSH.test(text) || LINK.test(text))) return { kind: 'scam', callback: true };
  if (hasImage || LINK.test(text) || risky) return { kind: 'suspicious', callback: true };
  return { kind: 'none', callback: false };
}

function runCheck() {
  const text = $('#msg').value;
  const res = placeholderVerdict(text, !!state.imageUrl);
  logStep(`Prüfen getippt (${text.trim() ? 'Text' : ''}${text.trim() && state.imageUrl ? ' + ' : ''}${state.imageUrl ? 'Bild' : ''})`);
  go('wait');
  setTimeout(() => {
    showResult(res, true);
    go('result');
    logStep(`Ergebnis angezeigt: ${res.kind}`);
  }, 1800);
}

function showResult(res, fresh) {
  state.lastResult = res;
  const style = document.querySelector('input[name="style"]:checked').value;
  const r = t('results')[res.kind][style];
  const v = $('#verdict');
  v.className = `verdict v-${res.kind}`;
  $('#verdict-label').textContent = t({ scam: 'vScam', suspicious: 'vSuspicious', none: 'vNone' }[res.kind]);
  fillList($('#why'), r.why);
  $('#next').textContent = r.next;
  $('#callback').hidden = !res.callback;
  if (fresh) {
    // Eingaben sofort verwerfen, wie in der echten App nach der Prüfung.
    $('#msg').value = '';
    clearImage();
  }
}

function init() {
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
  $('#lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'de' ? 'en' : 'de';
    logStep(`Sprache: ${state.lang}`);
    render();
  });
  $('#paste-btn').addEventListener('click', pasteFromClipboard);
  $('#msg').addEventListener('input', updateRunButton);
  $('#msg').addEventListener('paste', () => logStep('Text über System-Menü eingefügt'));
  $('#shot').addEventListener('change', (e) => setImage(e.target.files && e.target.files[0]));
  $('#shot').addEventListener('click', () => logStep('Screenshot-Knopf getippt'));
  $('#shot-remove').addEventListener('click', () => { clearImage(); logStep('Bild entfernt'); });
  $('#run-check').addEventListener('click', runCheck);
  $('#again').addEventListener('click', () => { state.lastResult = null; go('check'); });
  $('#log-clear').addEventListener('click', () => { state.log = []; state.t0 = performance.now(); logStep('Ablauf gelöscht'); });
  document.addEventListener('visibilitychange', () =>
    logStep(document.hidden ? 'App verlassen' : 'App wieder geöffnet'));

  render();
  logStep(isStandalone() ? 'Start als installierte App' : 'Start im Browser');
  go(isStandalone() ? 'home' : 'install');

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
