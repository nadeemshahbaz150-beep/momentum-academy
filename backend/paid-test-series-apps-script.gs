/**
 * The Momentum Academy — Class 10th CBSE Board Paid Test Series (Jan–Feb 2027)
 * Google Apps Script Backend for 1-Student = 1-Passcode (TMA-XXXX) & 1-Attempt Lock
 *
 * Sheet 1 name: "Students"
 * Columns: Passcode | Student_Name | Phone | School | ALL_21 | T1..T21 | BSEB_ALL | B01..B32 | BSEB12_ALL | B12-01..B12-20
 *   - CBSE: Put "PAID" in ALL_21 (or specific T1..T21).
 *   - BSEB Class 10: Put "PAID" in BSEB_ALL (or specific B01..B32).
 *   - BSEB Class 12: Put "PAID" in BSEB12_ALL (or specific B12-01..B12-20).
 *
 * Sheet 2 name: "Submissions"
 * Columns: Timestamp | Passcode | Student_Name | Phone | Test_ID | Test_Title | Score | Max_Score | Time_Taken_Sec | Answers_JSON | Copy_Link | Tab_Switches
 *
 * Deploy: Deploy -> New deployment -> Web app -> Execute as: Me, Who has access: Anyone.
 * Works both as a script bound to the Sheet (Extensions -> Apps Script) and as a standalone script,
 * because the Sheet is opened by ID below.
 */

// Google Sheet "TMA Class 10 CBSE 2027 Test Series"
const SHEET_ID = "10ukuM-ooqDYLz7LA2U7VflNffhEbwRSykA9OKJIQAaw";

const STUDENTS_SHEET = "Students";
const SUBMISSIONS_SHEET = "Submissions";
const COPIES_ROOT_FOLDER = "TMA_Handwritten_Copies";

const MAX_COPY_FILES = 8;
const MAX_COPY_FILE_BYTES = 5 * 1024 * 1024; // matches the 5 MB per-file limit on the website

const STUDENT_HEADERS = (function () {
  const h = ["Passcode", "Student_Name", "Phone", "School", "ALL_21"];
  for (let i = 1; i <= 21; i++) h.push("T" + i);
  h.push("BSEB_ALL");
  for (let i = 1; i <= 32; i++) h.push("B" + (i < 10 ? "0" + i : i));
  h.push("BSEB12_ALL");
  for (let i = 1; i <= 20; i++) h.push("B12-" + (i < 10 ? "0" + i : i));
  return h;
})();

const SUBMISSION_HEADERS = [
  "Timestamp", "Passcode", "Student_Name", "Phone",
  "Test_ID", "Test_Title", "Score", "Max_Score", "Time_Taken_Sec", "Answers_JSON", "Copy_Link", "Tab_Switches"
];

// ---------------------------------------------------------------------------
// DATE GATE: every test opens only from 00:00 IST on its scheduled date.
// Dates are copied exactly from the website schedules:
//   CBSE Class 10  js/class10-test-series.js      (T1..T21)
//   BSEB Class 10  js/bseb-class10-test-series.js (B01..B32)
//   BSEB Class 12  js/bseb-class12-test-series.js (B12-01..B12-20)
// The demo passcodes TMA-DEMO and TMA-2027 are exempt (demo preview before the date).
// ---------------------------------------------------------------------------
const TEST_SCHEDULE = {
  "T1": "2 Jan 2027", "T2": "4 Jan 2027", "T3": "6 Jan 2027", "T4": "8 Jan 2027",
  "T5": "10 Jan 2027", "T6": "12 Jan 2027", "T7": "15 Jan 2027", "T8": "17 Jan 2027",
  "T9": "19 Jan 2027", "T10": "21 Jan 2027", "T11": "23 Jan 2027", "T12": "25 Jan 2027",
  "T13": "27 Jan 2027", "T14": "29 Jan 2027", "T15": "30 Jan 2027", "T16": "1 Feb 2027",
  "T17": "3 Feb 2027", "T18": "4 Feb 2027", "T19": "6 Feb 2027", "T20": "8 Feb 2027",
  "T21": "10 Feb 2027",

  "B01": "2 Jan 2027", "B02": "4 Jan 2027", "B03": "5 Jan 2027", "B04": "6 Jan 2027",
  "B05": "7 Jan 2027", "B06": "8 Jan 2027", "B07": "9 Jan 2027", "B08": "11 Jan 2027",
  "B09": "12 Jan 2027", "B10": "13 Jan 2027", "B11": "14 Jan 2027", "B12": "15 Jan 2027",
  "B13": "16 Jan 2027", "B14": "18 Jan 2027", "B15": "19 Jan 2027", "B16": "23 Jan 2027",
  "B17": "25 Jan 2027", "B18": "27 Jan 2027", "B19": "28 Jan 2027", "B20": "29 Jan 2027",
  "B21": "30 Jan 2027", "B22": "1 Feb 2027", "B23": "2 Feb 2027", "B24": "3 Feb 2027",
  "B25": "4 Feb 2027", "B26": "5 Feb 2027", "B27": "6 Feb 2027", "B28": "8 Feb 2027",
  "B29": "9 Feb 2027", "B30": "10 Feb 2027", "B31": "11 Feb 2027", "B32": "12 Feb 2027",

  "B12-01": "2 Jan 2027", "B12-02": "2 Jan 2027", "B12-03": "4 Jan 2027", "B12-04": "5 Jan 2027",
  "B12-05": "6 Jan 2027", "B12-06": "6 Jan 2027", "B12-07": "7 Jan 2027", "B12-08": "8 Jan 2027",
  "B12-09": "9 Jan 2027", "B12-10": "9 Jan 2027", "B12-11": "22 Jan 2027", "B12-12": "22 Jan 2027",
  "B12-13": "23 Jan 2027", "B12-14": "23 Jan 2027", "B12-15": "25 Jan 2027", "B12-16": "25 Jan 2027",
  "B12-17": "27 Jan 2027", "B12-18": "28 Jan 2027", "B12-19": "29 Jan 2027", "B12-20": "30 Jan 2027"
};

const DG_MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

/** Milliseconds (UTC epoch) of 00:00 IST on the given "d Mon yyyy" date. */
function testUnlockMs(dateLabel) {
  const m = /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/.exec(String(dateLabel || "").trim());
  if (!m || DG_MONTHS[m[2]] === undefined) return null;
  return Date.UTC(Number(m[3]), DG_MONTHS[m[2]], Number(m[1])) - 5.5 * 3600 * 1000;
}

/**
 * Returns the scheduled date label if the test is still locked at `nowMs`
 * (before 00:00 IST on its date), otherwise null. Uses the script clock.
 */
function dateGateLockedUntil(testId, nowMs) {
  const label = TEST_SCHEDULE[testId];
  if (!label) return null;
  const unlock = testUnlockMs(label);
  if (unlock === null) return null;
  const now = (typeof nowMs === "number") ? nowMs : new Date().getTime();
  return now < unlock ? label : null;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Open the spreadsheet: bound spreadsheet if available, otherwise by SHEET_ID. */
function getSpreadsheet() {
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { ss = null; }
  if (!ss && SHEET_ID) ss = SpreadsheetApp.openById(SHEET_ID);
  if (!ss) throw new Error("Spreadsheet not found. Set SHEET_ID in the script.");
  return ss;
}

/** Simple health check: open the /exec URL in a browser. */
function doGet(e) {
  const out = { ok: true, service: "TMA Class 10 CBSE/BSEB & Class 12 BSEB 2027 Paid Test Series backend" };
  try {
    const ss = getSpreadsheet();
    out.sheet = ss.getName();
    out.studentsTab = Boolean(ss.getSheetByName(STUDENTS_SHEET));
    out.submissionsTab = Boolean(ss.getSheetByName(SUBMISSIONS_SHEET));
  } catch (err) {
    out.ok = false;
    out.message = "Server error: " + err.message;
  }
  return jsonOut(out);
}

const PRACTICE_SHEET = "Practice_Results";
const PRACTICE_COPIES_SHEET = "Practice_Copies";
const PRACTICE_COPIES_ROOT = "Practice Copies";
const PRACTICE_COPIES_HEADERS = ["Timestamp IST", "Test", "Student", "Phone", "Photos", "Folder link", "File links"];
const PRACTICE_HEADERS = ["Timestamp IST", "Test", "Student", "Phone", "Part A score /30", "Time taken", "Answers"];

function getSheetOrInit(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sheet;
}

/** Read a POST body: JSON sent as text/plain (website) or application/json, or form fields. */
function parsePayload(e) {
  if (!e) return {};
  const raw = e.postData && e.postData.contents ? String(e.postData.contents) : "";
  if (raw.trim().charAt(0) === "{") {
    return JSON.parse(raw);
  }
  if (e.parameter && e.parameter.payload) {
    return JSON.parse(String(e.parameter.payload));
  }
  if (e.parameter && e.parameter.action) {
    return e.parameter;
  }
  if (raw) {
    return JSON.parse(raw); // will throw -> caught -> JSON error
  }
  return {};
}

function cellText(v) {
  if (v === null || v === undefined) return "";
  if (Object.prototype.toString.call(v) === "[object Date]") return v.toISOString();
  return String(v).trim();
}

/** Keep user-typed text literal in Sheets (no formula evaluation of names starting with = + - @). */
function literalText(v) {
  const s = String(v === null || v === undefined ? "" : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function findStudentRow(studentsSheet, passcode) {
  const values = studentsSheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map(h => cellText(h).toUpperCase());
  const codeCol = headers.indexOf("PASSCODE");
  if (codeCol === -1) return null;

  for (let r = 1; r < values.length; r++) {
    if (cellText(values[r][codeCol]).toUpperCase() === passcode) {
      const record = {};
      headers.forEach((h, i) => { record[h] = cellText(values[r][i]); });
      return record;
    }
  }
  return null;
}

function isPaidValue(v) {
  const s = String(v || "").trim().toUpperCase();
  return s === "PAID" || s === "YES" || s === "TRUE";
}

function safeName(value) {
  return String(value || "student").replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "student";
}

function getOrCreateFolder(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function ensureCopyLinkColumn(sheet) {
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(h => cellText(h));
  let idx = headers.findIndex(h => h.toUpperCase() === "COPY_LINK");
  if (idx === -1) {
    idx = headers.length;
    sheet.getRange(1, idx + 1).setValue("Copy_Link");
  }
  return idx + 1;
}

/** Column (1-based) of "Tab_Switches" in Submissions; adds the header at the END (after Copy_Link) if missing. */
function ensureTabSwitchesColumn(sheet) {
  ensureCopyLinkColumn(sheet); // make sure Copy_Link (column 11) exists first, so Tab_Switches lands after it
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(h => cellText(h));
  let idx = headers.findIndex(h => h.toUpperCase() === "TAB_SWITCHES");
  if (idx === -1) {
    idx = headers.length;
    sheet.getRange(1, idx + 1).setValue("Tab_Switches");
  }
  return idx + 1;
}

/** tabSwitches from the submit payload: a whole number >= 0, default 0 (older pages don't send it). */
function tabSwitchesValue(v) {
  const n = Number(v);
  if (v === undefined || v === null || v === "" || !isFinite(n) || n < 0) return 0;
  return Math.floor(n);
}

function findSubmissionRowIndex(sheet, passcode, testId) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return -1;
  const headers = values[0].map(h => cellText(h).toUpperCase());
  const codeCol = headers.indexOf("PASSCODE");
  const testCol = headers.indexOf("TEST_ID");
  if (codeCol === -1 || testCol === -1) return -1;
  for (let r = 1; r < values.length; r++) {
    if (cellText(values[r][codeCol]).toUpperCase() === passcode && cellText(values[r][testCol]).toUpperCase() === testId) {
      return r + 1;
    }
  }
  return -1;
}

/**
 * 1-attempt lock: true when a row for this passcode + test has a recorded Score.
 * A row created only by an early handwritten-copy upload (blank Score) does not count.
 * Score 0 counts as submitted.
 */
function hasSubmitted(submissionsSheet, passcode, testId) {
  const values = submissionsSheet.getDataRange().getValues();
  if (values.length < 2) return false;
  const headers = values[0].map(h => cellText(h).toUpperCase());
  const codeCol = headers.indexOf("PASSCODE");
  const testCol = headers.indexOf("TEST_ID");
  const scoreCol = headers.indexOf("SCORE");
  if (codeCol === -1 || testCol === -1) return false;

  for (let r = 1; r < values.length; r++) {
    const rowCode = cellText(values[r][codeCol]).toUpperCase();
    const rowTest = cellText(values[r][testCol]).toUpperCase();
    const scoreVal = scoreCol === -1 ? "1" : cellText(values[r][scoreCol]);
    if (rowCode === passcode && rowTest === testId && scoreVal !== "") {
      return true;
    }
  }
  return false;
}

function normalizeMime(file) {
  let mime = String(file.mimeType || "").toLowerCase().trim();
  if (mime === "image/jpg") mime = "image/jpeg";
  if (!mime || mime === "application/octet-stream") {
    const n = String(file.name || "").toLowerCase();
    if (/\.pdf$/.test(n)) mime = "application/pdf";
    else if (/\.jpe?g$/.test(n)) mime = "image/jpeg";
    else if (/\.png$/.test(n)) mime = "image/png";
    else if (/\.webp$/.test(n)) mime = "image/webp";
  }
  return mime;
}

function decodeBase64File(file, mime) {
  let data = String(file.data || "");
  const comma = data.indexOf(",");
  if (/^data:/i.test(data) && comma >= 0) data = data.slice(comma + 1); // strip "data:...;base64," prefix if present
  data = data.replace(/\s+/g, "");
  if (!data) return null;
  const bytes = Utilities.base64Decode(data);
  if (!bytes.length || bytes.length > MAX_COPY_FILE_BYTES) return null;
  return Utilities.newBlob(bytes, mime, safeName(file.name || "copy"));
}

function handleUploadCopy(payload, submissionsSheet, student, passcode, testId) {
  const files = Array.isArray(payload.files) ? payload.files : [];
  if (!files.length) {
    return jsonOut({ ok: false, message: "Please attach at least one PDF or image of the handwritten copy." });
  }
  if (files.length > MAX_COPY_FILES) {
    return jsonOut({ ok: false, message: "You can upload up to " + MAX_COPY_FILES + " files." });
  }
  const studentName = String(payload.studentName || student["STUDENT_NAME"] || "Student");
  const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

  // Decode first so we don't create empty folders for unsupported uploads.
  const blobs = [];
  files.forEach(function (file) {
    const mime = normalizeMime(file || {});
    if (allowed.indexOf(mime) === -1) return;
    try {
      const blob = decodeBase64File(file, mime);
      if (blob) blobs.push(blob);
    } catch (err) {
      // skip unreadable file
    }
  });
  if (!blobs.length) {
    return jsonOut({ ok: false, message: "No supported PDF, JPG, PNG or WEBP file (max 5 MB each) was received." });
  }

  const root = getOrCreateFolder(DriveApp.getRootFolder(), COPIES_ROOT_FOLDER);
  const testFolder = getOrCreateFolder(root, safeName(testId));
  const studentFolder = getOrCreateFolder(testFolder, safeName(passcode) + "_" + safeName(studentName));
  const stamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd_HHmmss");
  const saved = [];
  blobs.forEach(function (blob, i) {
    blob.setName(stamp + "_" + (i + 1) + "_" + blob.getName());
    saved.push(studentFolder.createFile(blob).getUrl());
  });

  const folderUrl = studentFolder.getUrl();
  const copyCol = ensureCopyLinkColumn(submissionsSheet);
  const rowIndex = findSubmissionRowIndex(submissionsSheet, passcode, testId);
  if (rowIndex > 0) {
    const existing = cellText(submissionsSheet.getRange(rowIndex, copyCol).getValue());
    const links = existing ? existing.split(" | ") : [];
    if (links.indexOf(folderUrl) === -1) links.push(folderUrl);
    submissionsSheet.getRange(rowIndex, copyCol).setValue(links.join(" | "));
  } else {
    // Copy uploaded before the score row exists: create a row with blank Score (does not trigger the lock).
    submissionsSheet.appendRow([
      new Date().toISOString(),
      passcode,
      literalText(studentName),
      literalText(payload.phone || student["PHONE"] || ""),
      testId,
      literalText(payload.testTitle || testId),
      "",
      "",
      "",
      "",
      folderUrl,
    ]);
  }
  return jsonOut({ ok: true, message: "Handwritten copy saved.", copyLink: folderUrl, files: saved });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    locked = lock.tryLock(20000);
    if (!locked) {
      return jsonOut({ ok: false, message: "Server is busy. Please try again in a few seconds." });
    }

    let payload;
    try {
      payload = parsePayload(e);
    } catch (parseErr) {
      return jsonOut({ ok: false, message: "Invalid request data." });
    }
    const action = String(payload.action || "").trim().toLowerCase();
    const passcode = String(payload.passcode || "").trim().toUpperCase();
    const testId = String(payload.testId || "").trim().toUpperCase();

    // Free practice tests: Part B copy photos -> Drive "Practice Copies/<Test>/<Student>" + Practice_Copies tab.
    if (action === "practice_upload") {
      const files = Array.isArray(payload.files) ? payload.files : [];
      if (!files.length) return jsonOut({ ok: false, message: "Kripya kam se kam ek photo chuniye." });
      if (files.length > 20) return jsonOut({ ok: false, message: "Ek baar mein maximum 20 photos." });
      const allowedP = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
      const blobsP = [];
      files.forEach(function (file) {
        const mime = normalizeMime(file || {});
        if (allowedP.indexOf(mime) === -1) return;
        try { const b = decodeBase64File(file, mime); if (b) blobsP.push(b); } catch (err) {}
      });
      if (!blobsP.length) return jsonOut({ ok: false, message: "Photo upload nahi hui. Kripya JPG/PNG photo dobara chuniye." });
      const pTest = String(payload.test || "Practice Test").slice(0, 200);
      const pStudent = String(payload.student || "Student").slice(0, 120);
      const pPhone = String(payload.phone || "").slice(0, 30);
      const proot = getOrCreateFolder(DriveApp.getRootFolder(), PRACTICE_COPIES_ROOT);
      const ptest = getOrCreateFolder(proot, safeName(pTest));
      const pstud = getOrCreateFolder(ptest, safeName(pStudent) + (pPhone ? "_" + safeName(pPhone) : ""));
      const pstamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd_HHmmss");
      const plinks = [];
      blobsP.forEach(function (blob, i) {
        blob.setName(pstamp + "_" + (i + 1) + "_" + blob.getName());
        plinks.push(pstud.createFile(blob).getUrl());
      });
      const csheet = getSheetOrInit(getSpreadsheet(), PRACTICE_COPIES_SHEET, PRACTICE_COPIES_HEADERS);
      csheet.appendRow([
        Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss"),
        literalText(pTest), literalText(pStudent), literalText(pPhone),
        plinks.length, pstud.getUrl(), plinks.join(" | ")
      ]);
      SpreadsheetApp.flush();
      return jsonOut({ ok: true, message: "Copy upload ho gayi.", count: plinks.length, folder: pstud.getUrl() });
    }

    // Free practice tests (Class 11 Bio etc.): save result, no passcode or date lock.
    if (action === "practice_submit") {
      const pss = getSpreadsheet();
      const psheet = getSheetOrInit(pss, PRACTICE_SHEET, PRACTICE_HEADERS);
      psheet.appendRow([
        Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss"),
        literalText(String(payload.test || "").slice(0, 200)),
        literalText(String(payload.student || "").slice(0, 120)),
        literalText(String(payload.phone || "").slice(0, 30)),
        literalText(String(payload.score == null ? "" : payload.score).slice(0, 20)),
        literalText(String(payload.timeTaken || "").slice(0, 40)),
        literalText(String(payload.answers || "").slice(0, 5000))
      ]);
      SpreadsheetApp.flush();
      return jsonOut({ ok: true, message: "Result saved." });
    }

    if (!passcode || !testId) {
      return jsonOut({ ok: false, message: "Passcode and Test ID are required." });
    }
    const isCbseTest = /^T([1-9]|1[0-9]|2[01])$/.test(testId);
    const isBsebTest = /^B(0[1-9]|[12][0-9]|3[0-2])$/.test(testId);
    const isBseb12Test = /^B12-(0[1-9]|1[0-9]|20)$/.test(testId);
    if (!isCbseTest && !isBsebTest && !isBseb12Test) {
      return jsonOut({ ok: false, message: "Unknown Test ID." });
    }

    const ss = getSpreadsheet();
    const studentsSheet = getSheetOrInit(ss, STUDENTS_SHEET, STUDENT_HEADERS);
    const submissionsSheet = getSheetOrInit(ss, SUBMISSIONS_SHEET, SUBMISSION_HEADERS);

    const student = findStudentRow(studentsSheet, passcode);
    if (!student) {
      return jsonOut({ ok: false, message: "Invalid Passcode. Please check your TMA-XXXX code or contact Sir on WhatsApp 96533 18038." });
    }

    const seriesAllKey = isBseb12Test ? "BSEB12_ALL" : (isBsebTest ? "BSEB_ALL" : "ALL_21");
    const isPaidAll = isPaidValue(student[seriesAllKey]);
    const isPaidTest = isPaidValue(student[testId]);
    if (!isPaidAll && !isPaidTest) {
      const feeMsg = isBseb12Test
        ? "This test (" + testId + ") is not unlocked for your passcode yet. Please contact Sir on WhatsApp 96533 18038 to activate your Class 12 BSEB series."
        : "This test (" + testId + ") is not unlocked for your passcode yet. Please pay ₹100 and share screenshot on WhatsApp 96533 18038.";
      return jsonOut({ ok: false, message: feeMsg });
    }

    // Date gate for real passcodes (verify / submit / upload_copy). TMA-DEMO and TMA-2027 stay usable for demos.
    if (passcode !== "TMA-DEMO" && passcode !== "TMA-2027" && (action === "verify" || action === "submit" || action === "upload_copy")) {
      const lockedUntil = dateGateLockedUntil(testId);
      if (lockedUntil) {
        return jsonOut({ ok: false, message: "Ye test " + lockedUntil + " ko khulega. Abhi attempt nahi kar sakte." });
      }
    }

    if (action === "upload_copy") {
      return handleUploadCopy(payload, submissionsSheet, student, passcode, testId);
    }

    if (action !== "verify" && action !== "submit") {
      return jsonOut({ ok: false, message: "Unknown action." });
    }

    if (hasSubmitted(submissionsSheet, passcode, testId)) {
      return jsonOut({ ok: false, alreadySubmitted: true, message: "You have already attempted this test with passcode " + passcode + ". Only 1 attempt is allowed for each test." });
    }

    if (action === "verify") {
      return jsonOut({
        ok: true,
        studentName: student["STUDENT_NAME"] || payload.studentName || "",
        testId: testId,
      });
    }

    // action === "submit"
    const score = Number(payload.score);
    const row = [
      new Date().toISOString(),
      passcode,
      literalText(payload.studentName || student["STUDENT_NAME"] || ""),
      literalText(payload.phone || student["PHONE"] || ""),
      testId,
      literalText(payload.testTitle || testId),
      isFinite(score) ? score : 0,
      Number(payload.maxScore) || 0,
      Number(payload.timeTakenSec) || 0,
      literalText(payload.answersJson || "[]"),
    ];
    const existingRow = findSubmissionRowIndex(submissionsSheet, passcode, testId);
    if (existingRow > 0) {
      // Row created earlier by a copy upload (blank Score): fill it, keep Copy_Link (column 11).
      submissionsSheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
    } else {
      submissionsSheet.appendRow(row);
    }
    // Tab_Switches: written by header name into its own column (after Copy_Link), so columns 1-11 are untouched.
    const tabRow = existingRow > 0 ? existingRow : findSubmissionRowIndex(submissionsSheet, passcode, testId);
    if (tabRow > 0) {
      submissionsSheet.getRange(tabRow, ensureTabSwitchesColumn(submissionsSheet)).setValue(tabSwitchesValue(payload.tabSwitches));
    }
    SpreadsheetApp.flush();
    return jsonOut({ ok: true, message: "Submission saved successfully." });
  } catch (err) {
    return jsonOut({ ok: false, message: "Server error: " + err.message });
  } finally {
    if (locked) lock.releaseLock();
  }
}
