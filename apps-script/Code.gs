/**
 * English Quest: Google Sheet helper.
 * Paste this whole file into Extensions > Apps Script in your Google Sheet.
 * 1. Run "setup" once (it makes the tabs and fills in examples).
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Copy the web app address and send it to Claude.
 */
const TABS = {
  Lessons: ['Book', 'Unit', 'Lesson', 'Title', 'Level', 'Type', 'Listen', 'Question', 'Choices', 'Answer'],
  Classes: ['Class', 'Books'],
  Students: ['Class', 'Name'],
  Results: ['Time', 'Class', 'Student', 'Book', 'Unit', 'Lesson', 'Title', 'Stars', 'Max stars', 'Score', 'Stars per exercise']
};

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(TABS[name]);
      sh.getRange(1, 1, 1, TABS[name].length).setFontWeight('bold').setBackground('#d6eeff');
      sh.setFrozenRows(1);
    }
  });
  const les = ss.getSheetByName('Lessons');
  if (les.getLastRow() === 1) {
    les.getRange(2, 1, 5, 10).setValues([
      ['Family and Friends 3', '4', '4', 'At the zoo', 'Starters', 'choose', 'What is it? It is small and yellow. It can fly.', 'Which animal is it?', 'cat | bird | fish', 'bird'],
      ['Family and Friends 3', '4', '4', '', '', 'fill', 'The cat is in the box.', 'The cat is ___ the box.', '', 'in'],
      ['Family and Friends 3', '4', '4', '', '', 'true false', 'Lucy has got a big brown dog.', 'Lucy has got a cat.', '', 'false'],
      ['Family and Friends 3', '4', '4', '', '', 'order', 'I like playing with my red ball.', '', '', ''],
      ['Family and Friends 3', '4', '4', '', '', 'dictation', 'We go to school by bus.', '', '', '']
    ]);
  }
  const cls = ss.getSheetByName('Classes');
  if (cls.getLastRow() === 1) cls.appendRow(['3A', 'Family and Friends 3']);
  const st = ss.getSheetByName('Students');
  if (st.getLastRow() === 1) st.getRange(2, 1, 2, 2).setValues([['3A', 'An'], ['3A', 'Binh']]);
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
    sh.appendRow([new Date(d.time || Date.now()), clean_(d.cls), clean_(d.name), clean_(d.book), clean_(d.unit),
      clean_(d.lesson), clean_(d.title), stars, max, max ? stars / max : 0, clean_(d.detail)]);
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
