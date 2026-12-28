/**
 * The Momentum Academy — Class 10th CBSE Board Paid Test Series (Jan–Feb 2027)
 * Google Apps Script Backend for 1-Student = 1-Passcode (TMA-XXXX) & 1-Attempt Lock
 *
 * Sheet 1 name: "Students"
 * Columns: Passcode | Student_Name | Phone | School | ALL_21 | T1 | T2 | ... | T21
 *   - Put "PAID" in ALL_21 for Full 21-Test Series students, OR put "PAID" in specific test columns (T1..T21).
 *
 * Sheet 2 name: "Submissions"
 * Columns: Timestamp | Passcode | Student_Name | Phone | Test_ID | Test_Title | Score | Max_Score | Time_Taken_Sec | Answers_JSON | Copy_Link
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


function safeName(value) {
  return String(value || "student").replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "student";
}

function getOrCreateFolder(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function ensureCopyLinkColumn(sheet) {
  const lastCol = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h).trim());
  let idx = headers.findIndex(h => h.toUpperCase() === "COPY_LINK");
  if (idx === -1) {
    idx = headers.length;
    sheet.getRange(1, idx + 1).setValue("Copy_Link");
  }
  return idx + 1;
}

function findSubmissionRowIndex(sheet, passcode, testId) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return -1;
  const headers = values[0].map(h => String(h).trim().toUpperCase());
  const codeCol = headers.indexOf("PASSCODE");
  const testCol = headers.indexOf("TEST_ID");
  if (codeCol === -1 || testCol === -1) return -1;
  for (let r = 1; r < values.length; r++) {
    if (String(values[r][codeCol]).trim().toUpperCase() === passcode && String(values[r][testCol]).trim().toUpperCase() === testId) {
      return r + 1;
    }
  }
  return -1;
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
    const scoreCol = headers.indexOf("SCORE");
    const scoreVal = scoreCol === -1 ? "1" : String(values[r][scoreCol]).trim();
    if (rowCode === passcode && rowTest === testId && scoreVal !== "") {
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
      "Test_ID", "Test_Title", "Score", "Max_Score", "Time_Taken_Sec", "Answers_JSON", "Copy_Link"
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


    if (action === "upload_copy") {
      const files = Array.isArray(payload.files) ? payload.files : [];
      if (!files.length) {
        return jsonOut({ ok: false, message: "Please attach at least one PDF or image of the handwritten copy." });
      }
      const studentName = String(payload.studentName || student["STUDENT_NAME"] || "Student");
      const root = getOrCreateFolder(DriveApp.getRootFolder(), "TMA_Handwritten_Copies");
      const testFolder = getOrCreateFolder(root, safeName(testId));
      const studentFolder = getOrCreateFolder(testFolder, safeName(passcode) + "_" + safeName(studentName));
      const saved = [];
      files.forEach(function (file) {
        const mime = String(file.mimeType || "application/octet-stream");
        const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
        if (allowed.indexOf(mime) === -1) return;
        const bytes = Utilities.base64Decode(String(file.data || ""));
        const blob = Utilities.newBlob(bytes, mime, safeName(file.name || "copy"));
        const created = studentFolder.createFile(blob);
        saved.push(created.getUrl());
      });
      if (!saved.length) {
        return jsonOut({ ok: false, message: "No supported PDF, JPG, PNG or WEBP file was received." });
      }
      const folderUrl = studentFolder.getUrl();
      const copyCol = ensureCopyLinkColumn(submissionsSheet);
      const rowIndex = findSubmissionRowIndex(submissionsSheet, passcode, testId);
      if (rowIndex > 0) {
        const existing = String(submissionsSheet.getRange(rowIndex, copyCol).getValue() || "");
        submissionsSheet.getRange(rowIndex, copyCol).setValue(existing ? existing + " | " + folderUrl : folderUrl);
      } else {
        submissionsSheet.appendRow([
          new Date().toISOString(),
          passcode,
          studentName,
          String(payload.phone || student["PHONE"] || ""),
          testId,
          String(payload.testTitle || testId),
          "",
          "",
          "",
          "",
          folderUrl,
        ]);
      }
      return jsonOut({ ok: true, message: "Handwritten copy saved.", copyLink: folderUrl, files: saved });
    }

    if (action !== "upload_copy" && hasSubmitted(submissionsSheet, passcode, testId)) {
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
      const row = [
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
      ];
      const existingRow = findSubmissionRowIndex(submissionsSheet, passcode, testId);
      if (existingRow > 0) {
        submissionsSheet.getRange(existingRow, 1, 1, row.length).setValues([row]);
      } else {
        submissionsSheet.appendRow(row);
      }
      return jsonOut({ ok: true, message: "Submission saved successfully." });
    }

    return jsonOut({ ok: false, message: "Unknown action." });
  } catch (err) {
    return jsonOut({ ok: false, message: "Server error: " + err.message });
  } finally {
    lock.releaseLock();
  }
}
