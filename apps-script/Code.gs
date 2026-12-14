/**
 * English Quest: Google Sheet helper.
 * Paste this whole file into Extensions > Apps Script in your Google Sheet.
 * 1. Run "setup" once (it makes the tabs and fills in the same lessons the site shows now,
 *    including the bedroom Part 1 test).
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Copy the web app address and send it to Claude.
 *
 * @OnlyCurrentDoc  (the helper can only open this one spreadsheet)
 */
const TABS = {
  Lessons: ['Book', 'Unit', 'Lesson', 'Title', 'Level', 'Type', 'Listen', 'Question', 'Choices', 'Answer'],
  Classes: ['Class', 'Books'],
  Students: ['Class', 'Name'],
  Results: ['Time', 'Class', 'Student', 'Book', 'Unit', 'Lesson', 'Title', 'Stars', 'Max stars', 'Score (first try)', 'Stars per exercise', 'Right first time']
};

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    // Write the headings every time, so a new column appears in an older sheet too.
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#d6eeff');
    sh.setFrozenRows(1);
  });
  const les = ss.getSheetByName('Lessons');
  if (les.getLastRow() === 1) les.getRange(2, 1, START_LESSONS.length, 10).setValues(START_LESSONS);
  const cls = ss.getSheetByName('Classes');
  if (cls.getLastRow() === 1) cls.appendRow(['Sample class', 'Starters practice']);
  ss.getSheetByName('Results').getRange('J:J').setNumberFormat('0%');
  let prog = ss.getSheetByName('Progress');
  if (!prog) {
    prog = ss.insertSheet('Progress');
    prog.getRange('A1').setFormula('=QUERY(Results!A:K,"select B, C, count(J), avg(J), max(A) where C is not null group by B, C order by B, C label count(J) \'Lessons done\', avg(J) \'Average score\', max(A) \'Last played\'",1)');
    prog.getRange('D:D').setNumberFormat('0%');
  }
}

function doGet() {
  const out = { classes: rows_('Classes'), students: rows_('Students'), lessons: rows_('Lessons') };
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Results');
    const stars = Number(d.stars) || 0, max = Number(d.max) || 0;
    // The score counts an answer as right only if it was right the first time.
    // Stars are what the child sees: full stars once they correct a mistake.
    const right = Number(d.right), total = Number(d.total);
    const score = total > 0 ? right / total : (max ? stars / max : 0);
    sh.appendRow([new Date(d.time || Date.now()), clean_(d.cls), clean_(d.name), clean_(d.book), clean_(d.unit),
      clean_(d.lesson), clean_(d.title), stars, max, score, clean_(d.detail), clean_(d.first)]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

function rows_(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getDataRange().getDisplayValues();
  const head = v.shift().map(h => String(h).trim());
  return v.map(r => { const o = {}; head.forEach((h, i) => { if (h) o[h] = r[i]; }); return o; });
}

// Stops a typed name from being read as a sheet formula.
function clean_(s) {
  s = String(s == null ? '' : s).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// The lessons the site starts with: the bedroom Part 1 test and the bedroom Part 1 test.
const START_LESSONS = [
  ["Starters practice","","1","Part 1: In the bedroom","Starters","part1","bedroom/audio/","bedroom","teddy = on the bed (example) | cake = on the bookcase | robot = between the lamp and the window | banana = in the box | ice cream | doll = in front of the cupboard | ball = under the chair",""],
];
