const { google } = require('googleapis');
require('dotenv').config();

const SHEET_ID = process.env.SPREADSHEET_ID;
const CART_SHEET_NAME = 'Cart';

// Initialize auth the same way as in user.js
const auth = new google.auth.GoogleAuth({
  keyFile: 'credentials.json',
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

// 📥 Get cart items by email
async function getCartByEmail(email) {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${CART_SHEET_NAME}!A2:D`,
  });

  const rows = res.data.values || [];

  return rows
    .filter((row) => row[0] === email)
    .map(([userEmail, perfumeId, size, quantity]) => ({
      perfumeId,
      size,
      quantity: parseInt(quantity),
    }));
}

// ➕ Add a cart item
// ➕ Add a cart item with timestamp

  

async function saveCartItem(email, perfumeId, size, quantity) {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  // ✅ Get IST time directly
  const now = new Date();
  const timestamp = now.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }); // e.g., "30 Jul 2025, 12:55 AM"

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: `${CART_SHEET_NAME}!A2`,
    valueInputOption: 'USER_ENTERED',
    resource: {
      values: [[email, perfumeId, size, quantity, timestamp]],
    },
  });
}



// ❌ Clear a user's cart
async function clearCart(email) {
  const sheets = google.sheets({ version: 'v4', auth: await auth.getClient() });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: `${CART_SHEET_NAME}!A2:D`,
  });

  const rows = res.data.values || [];

  // Filter out user-specific rows
  const remaining = rows.filter((row) => row[0] !== email);

  // Overwrite the sheet starting from A2
  await sheets.spreadsheets.values.clear({
    spreadsheetId: SHEET_ID,
    range: `${CART_SHEET_NAME}!A2:D`,
  });

  if (remaining.length > 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: SHEET_ID,
      range: `${CART_SHEET_NAME}!A2`,
      valueInputOption: 'USER_ENTERED',
      resource: { values: remaining },
    });
  }
}

module.exports = {
  getCartByEmail,
  saveCartItem,
  clearCart,
};
