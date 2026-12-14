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
  if (cls.getLastRow() === 1) cls.appendRow(['Sample class', 'Starters practice, Sample book']);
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

// The lessons the site starts with: the bedroom Part 1 test and one of each exercise type.
const START_LESSONS = [
  ["Starters practice","","1","Part 1: In the bedroom","Starters","part1","bedroom/audio/","bedroom","teddy = on the bed (example) | cake = on the bookcase | robot = between the lamp and the window | banana = in the box | ice cream | doll = in front of the cupboard | ball = under the chair",""],
  ["Sample book","1","1","Pets and animals","Starters","choose","What is it? It is small and yellow. It can fly and sing.","Which animal is it?","cat | bird | fish","bird"],
  ["Sample book","1","1","","","lines","Tom has got a dog. Anna has got a fish. And Ben? Ben has got a cat.","Who has got which pet?","Tom = dog | Anna = fish | Ben = cat",""],
  ["Sample book","1","1","","","true false","My name is Lucy. I have got a big brown dog. His name is Max. Max likes running in the park.","Lucy has got a dog.","","true"],
  ["Sample book","1","1","","","true false","My name is Lucy. I have got a big brown dog. His name is Max. Max likes running in the park.","Max is small.","","false"],
  ["Sample book","1","1","","","choose","Sam is seven years old. His sister is five.","How old is Sam?","five | six | seven","seven"],
  ["Sample book","1","2","Colours in the park","Starters","colour","Look at the park. Colour the balloon on the left red. Colour the middle balloon yellow. Now the car. The car is blue. Can you see the kite? Colour the kite green.","Listen and colour.","","left balloon = red | middle balloon = yellow | car = blue | kite = green"],
  ["Sample book","1","2","","","fill","The cat is in the box.","The cat is ___ the box.","","in"],
  ["Sample book","1","2","","","fill","I have got two red apples and a green pear.","I have got ___ red apples and a ___ pear.","","two / 2 ; green"],
  ["Sample book","1","2","","","order","I like playing with my red ball.","","",""],
  ["Sample book","2","1","My day","Movers","true false not given","Hi, I am Ben. I get up at seven o'clock. I have eggs for breakfast. Then I go to school by bus with my sister.","Ben gets up at seven o'clock.","","true"],
  ["Sample book","2","1","","","true false not given","Hi, I am Ben. I get up at seven o'clock. I have eggs for breakfast. Then I go to school by bus with my sister.","Ben walks to school.","","false"],
  ["Sample book","2","1","","","true false not given","Hi, I am Ben. I get up at seven o'clock. I have eggs for breakfast. Then I go to school by bus with my sister.","Ben's sister is ten years old.","","not given"],
  ["Sample book","2","1","","","dictation","We go to school by bus.","","",""],
  ["Sample book","2","1","","","order","After school I do my homework.","","",""],
  ["Sample book","2","1","","","say it","I get up at seven o'clock. | I have breakfast with my family. | Then I go to school.","","",""]
];
