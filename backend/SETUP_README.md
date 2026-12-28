# Class 10th CBSE Board Paid Test Series — Google Sheet + Apps Script Setup

## 1. Create the Google Sheet
Create a new Google Sheet named **TMA Class 10 Paid Test Series (Jan–Feb 2027)** with two tabs:

1. **Students** — Row 1 headers:
   Passcode | Student_Name | Phone | School | ALL_21 | T1 | T2 | T3 | ... | T21
   - Give each registered student a unique passcode like TMA-1001, TMA-1002, etc.
   - For Full 21-Test Series students: type PAID in the ALL_21 column.
   - ₹100 covers the Complete 21-Test Series. Type PAID in the ALL_21 column for each registered student.

2. **Submissions** — Row 1 headers (auto-created if missing):
   Timestamp | Passcode | Student_Name | Phone | Test_ID | Test_Title | Score | Max_Score | Time_Taken_Sec | Answers_JSON | Copy_Link

## 2. Deploy the Apps Script
1. In the Google Sheet, click **Extensions -> Apps Script**.
2. Paste the full contents of paid-test-series-apps-script.gs and click **Save**.
3. Click **Deploy -> New deployment -> Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Authorize and copy the **Web App URL** (ends with /exec).

## 3. Connect to the Website
1. Open js/class10-test-series.js.
2. Paste your Web App URL into const APPS_SCRIPT_URL = "YOUR_URL_HERE";.
3. To unlock upcoming tests on their scheduled date, change status: "LOCKED" to status: "LIVE" in TEST_CONFIG inside js/class10-test-series.js.

## Demo Testing (Works Immediately Without Setup)
While APPS_SCRIPT_URL is empty, passcode **TMA-DEMO** (or **TMA-2027**) works on any LIVE test so you can test the full passcode gate, countdown timer, auto-submit, 1-attempt lock, and answer review immediately.

## Handwritten Copy Upload
The web app accepts action "upload_copy". It saves PDF/JPG/PNG/WEBP files in Google Drive under TMA_Handwritten_Copies/<Test_ID>/<Passcode>_<Student_Name> and writes the folder link in the Copy_Link column of Submissions. Files stay private to the Drive owner unless you choose to share them.
When authorizing the Web App, allow Google Drive access once so handwritten copies can be saved.
