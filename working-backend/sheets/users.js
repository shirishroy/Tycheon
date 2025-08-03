const { google } = require('googleapis');
require('dotenv').config();

const auth = new google.auth.GoogleAuth({
  keyFile: 'credentials.json',
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const SHEET_ID = process.env.SPREADSHEET_ID;
const USER_SHEET_NAME = 'Users';

// ✅ Add a new user to the Google Sheet
const addUserToSheet = async (user) => {
  console.log("📝 Called addUserToSheet");

  // 🔍 Validations
  if (!user.name || typeof user.name !== 'string') {
    throw new Error("❌ Name is required and must be a string");
  }

  if (!user.email || typeof user.email !== 'string' || !user.email.includes('@') || !user.email.endsWith('.com')) {
    throw new Error("❌ Invalid email: must include '@' and end with '.com'");
  }

  if (!user.phone || !/^[0-9]{10}$/.test(user.phone)) {
    throw new Error("❌ Invalid phone number: must be 10 digits");
  }

  const address = user.address;
  if (!address || !address.line1 || !address.district || !address.state || !address.country || !address.pincode) {
    throw new Error("❌ Incomplete address");
  }

  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const values = [[
    user.name,
    user.email,
    user.phone,
    address.line1,
    address.line2 || '',
    address.district,
    address.state,
    address.country,
    address.pincode,
  ]];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: `${USER_SHEET_NAME}!A2`,
    valueInputOption: 'USER_ENTERED',
    resource: { values },
  });

  console.log("✅ Data written to Google Sheet");
};

// ✅ Check if user already exists (by email)
const isRegistered = async (email) => {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${USER_SHEET_NAME}!A2:B`,
  });

  const rows = response.data.values || [];

  return rows.some(row => row[1] === email); // email is column B
};

// ✅ Update existing user by email
const updateUserInSheet = async (user) => {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${USER_SHEET_NAME}!A2:I`,
  });

  const rows = response.data.values || [];

  // Find row index (offset +2 because A2 is row 2)
  const rowIndex = rows.findIndex(row => row[1] === user.email);
  if (rowIndex === -1) throw new Error("❌ User not found");

  const updatedRow = [
    user.name,
    user.email,
    user.phone,
    user.address.line1,
    user.address.line2 || '',
    user.address.district,
    user.address.state,
    user.address.country,
    user.address.pincode,
  ];

  const range = `${USER_SHEET_NAME}!A${rowIndex + 2}:I${rowIndex + 2}`;

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range,
    valueInputOption: 'USER_ENTERED',
    resource: { values: [updatedRow] },
  });

  console.log("✅ User updated in Google Sheet");
};
// ✅ Get user by email
const getUserByEmail = async (email) => {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${USER_SHEET_NAME}!A2:I`,
  });

  const rows = response.data.values || [];

  const match = rows.find(row => row[1] === email); // email is column B
  if (!match) return null;

  return {
    name: match[0],
    email: match[1],
    phone: match[2],
    address: {
      line1: match[3],
      line2: match[4],
      district: match[5],
      state: match[6],
      country: match[7],
      pincode: match[8],
    }
  };
};


module.exports = {
  addUserToSheet,
  isRegistered,
  updateUserInSheet,
  getUserByEmail,
};
