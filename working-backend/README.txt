📘 HOW TO USE THIS BACKEND

1. Run: npm install
2. Rename your downloaded GCP credentials file to 'credentials.json' and place it in this folder.
3. Fill your .env file with: SPREADSHEET_ID=<your_sheet_id>
4. Run: npm run dev
5. POST to http://localhost:5000/api/register with user JSON data
6. It will append user info into the 'Users' tab of your Google Sheet.
