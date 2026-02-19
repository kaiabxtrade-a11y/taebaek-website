import { google } from 'googleapis';

export async function appendToGoogleSheet(data: {
  timestamp: string;
  company: string;
  contact: string;
  category: string;
  targetType: string;
  size: string;
  filmWidth: string;
  options: string;
  entranceWidth: string;
  message: string;
}) {
  try {
    const spreadsheetId = process.env.VITE_GOOGLE_SHEET_ID;

    if (!spreadsheetId) {
      throw new Error('Missing Google Sheets configuration');
    }

    // Read service account credentials from base64 encoded environment variable
    const credentialsBase64 = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_BASE64;
    if (!credentialsBase64) {
      throw new Error('Missing GOOGLE_SERVICE_ACCOUNT_KEY_BASE64 environment variable');
    }
    const credentialsJson = Buffer.from(credentialsBase64, 'base64').toString('utf-8');
    const credentials = JSON.parse(credentialsJson);

    // Create auth client
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Prepare row data
    const values = [[
      data.timestamp,
      data.company,
      data.contact,
      data.category,
      data.targetType,
      data.size,
      data.filmWidth,
      data.options,
      data.entranceWidth,
      data.message,
    ]];

    // Append to sheet
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'A:J',
      valueInputOption: 'RAW',
      requestBody: {
        values,
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to append to Google Sheets:', error);
    throw error;
  }
}
