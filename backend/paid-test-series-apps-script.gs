/**
 * The Momentum Academy — Class 10th CBSE Board Paid Test Series (Jan–Feb 2027)
 * Google Apps Script Backend for 1-Student = 1-Passcode (TMA-XXXX) & 1-Attempt Lock
 *
 * Sheet 1 name: "Students"
 * Columns: Passcode | Student_Name | Phone | School | ALL_21 | T1 | T2 | ... | T21
 *   - Put "PAID" in ALL_21 for Full 21-Test Series students, OR put "PAID" in specific test columns (T1..T21).
 *
 * Sheet 2 name: "Submissions"
 * Columns: Timestamp | Passcode | Student_Name | Phone | Test_ID | Test_Title | Score | Max_Score | Time_Taken_Sec | Answers_JSON
 */

const STUDENTS_SHEET = "Students";
const SUBMISSIONS_SHEET = "Submissions";

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheetOrInit(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function findStudentRow(studentsSheet, passcode) {
  const values = studentsSheet.getDataRange().getValues();
  if (values.length < 2) return null;
  const headers = values[0].map(h => String(h).trim().toUpperCase());
  const codeCol = headers.indexOf("PASSCODE");
  if (codeCol === -1) return null;

  for (let r = 1; r < values.length; r++) {
    if (String(values[r][codeCol]).trim().toUpperCase() === passcode) {
      const record = {};
      headers.forEach((h, i) => { record[h] = String(values[r][i]).trim(); });
      return record;
    }
  }
  return null;
}

function hasSubmitted(submissionsSheet, passcode, testId) {
  const values = submissionsSheet.getDataRange().getValues();
  if (values.length < 2) return false;
  const headers = values[0].map(h => String(h).trim().toUpperCase());
  const codeCol = headers.indexOf("PASSCODE");
  const testCol = headers.indexOf("TEST_ID");
  if (codeCol === -1 || testCol === -1) return false;

  for (let r = 1; r < values.length; r++) {
    const rowCode = String(values[r][codeCol]).trim().toUpperCase();
    const rowTest = String(values[r][testCol]).trim().toUpperCase();
    if (rowCode === passcode && rowTest === testId) {
      return true;
    }
  }
  return false;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const action = String(payload.action || "").trim().toLowerCase();
    const passcode = String(payload.passcode || "").trim().toUpperCase();
    const testId = String(payload.testId || "").trim().toUpperCase();

    if (!passcode || !testId) {
      return jsonOut({ ok: false, message: "Passcode and Test ID are required." });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const studentHeaders = ["Passcode", "Student_Name", "Phone", "School", "ALL_21"];
    for (let i = 1; i <= 21; i++) studentHeaders.push("T" + i);
    const submissionHeaders = [
      "Timestamp", "Passcode", "Student_Name", "Phone",
      "Test_ID", "Test_Title", "Score", "Max_Score", "Time_Taken_Sec", "Answers_JSON"
    ];

    const studentsSheet = getSheetOrInit(ss, STUDENTS_SHEET, studentHeaders);
    const submissionsSheet = getSheetOrInit(ss, SUBMISSIONS_SHEET, submissionHeaders);

    const student = findStudentRow(studentsSheet, passcode);
    if (!student) {
      return jsonOut({ ok: false, message: "Invalid Passcode. Please check your TMA-XXXX code or contact Sir on WhatsApp 96533 18038." });
    }

    const isPaidAll = String(student["ALL_21"] || "").toUpperCase() === "PAID";
    const isPaidTest = String(student[testId] || "").toUpperCase() === "PAID";
    if (!isPaidAll && !isPaidTest) {
      return jsonOut({ ok: false, message: "This test (" + testId + ") is not unlocked for your passcode yet. Please pay ₹100 and share screenshot on WhatsApp 96533 18038." });
    }

    if (hasSubmitted(submissionsSheet, passcode, testId)) {
      return jsonOut({ ok: false, message: "You have already attempted this test with passcode " + passcode + ". Only 1 attempt is allowed for each test." });
    }

    if (action === "verify") {
      return jsonOut({
        ok: true,
        studentName: student["STUDENT_NAME"] || payload.studentName || "",
        testId: testId,
      });
    }

    if (action === "submit") {
      submissionsSheet.appendRow([
        new Date().toISOString(),
        passcode,
        String(payload.studentName || student["STUDENT_NAME"] || ""),
        String(payload.phone || student["PHONE"] || ""),
        testId,
        String(payload.testTitle || testId),
        Number(payload.score || 0),
        Number(payload.maxScore || 0),
        Number(payload.timeTakenSec || 0),
        String(payload.answersJson || "[]"),
      ]);
      return jsonOut({ ok: true, message: "Submission saved successfully." });
    }

    return jsonOut({ ok: false, message: "Unknown action." });
  } catch (err) {
    return jsonOut({ ok: false, message: "Server error: " + err.message });
  } finally {
    lock.releaseLock();
  }
}
