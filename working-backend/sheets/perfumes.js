// sheets/perfumes.js
const { google } = require('googleapis');
require('dotenv').config();

const auth = new google.auth.GoogleAuth({
  keyFile: 'credentials.json',
  scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

const getPerfumes = async () => {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SPREADSHEET_ID,
    range: 'Perfumes!A2:Z1000', // Skip header (start from A2)
  });

  const rows = response.data.values;

  if (!rows || rows.length === 0) {
    return [];
  }

  const perfumes = rows.map((row) => ({
    name: row[0] || '',
    photoUrl: row[1] || '',
    description: row[2] || '',
    olfactoryNotes: row[3] || '',
    ingredients: row[4] || '',
    reviews: row[5] || '',
    price: row[6] || '',
    size: row[7] || '',
    category: row[8] || '',
    keywords: row[9] || '', // new column at index 9 (J column)
  }));
  

  return perfumes;
};

module.exports = { getPerfumes };
