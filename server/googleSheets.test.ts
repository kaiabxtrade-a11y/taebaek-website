import { describe, it, expect } from 'vitest';
import { google } from 'googleapis';

describe('Google Sheets Authentication', () => {
  it('should successfully authenticate with service account credentials', async () => {
    const base64Credentials = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_BASE64;
    
    expect(base64Credentials).toBeDefined();
    expect(base64Credentials).not.toBe('');
    
    // Decode and parse credentials
    const credentialsJson = Buffer.from(base64Credentials!, 'base64').toString('utf-8');
    const credentials = JSON.parse(credentialsJson);
    
    // Verify required fields exist
    expect(credentials.client_email).toBeDefined();
    expect(credentials.private_key).toBeDefined();
    expect(credentials.project_id).toBeDefined();
    
    // Try to create auth client
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    
    const authClient = await auth.getClient();
    expect(authClient).toBeDefined();
    
    // Verify we can get an access token
    const accessToken = await authClient.getAccessToken();
    expect(accessToken.token).toBeDefined();
    expect(accessToken.token).not.toBe('');
  }, 15000); // 15 second timeout for network request
});
