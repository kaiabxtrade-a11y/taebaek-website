import { describe, it, expect } from 'vitest';
import { appendToGoogleSheet } from './googleSheets';

describe('Google Sheets Integration with Base64 Credentials', () => {
  it('should successfully append data to Google Sheets', async () => {
    const testData = {
      timestamp: new Date().toISOString(),
      company: 'Vitest테스트회사',
      contact: '010-9999-9999',
      category: '로터리',
      targetType: '분말',
      size: '100*200',
      filmWidth: '300mm',
      options: '날인기(먹지), 아이마커',
      entranceWidth: '150cm',
      message: 'Base64 인증 테스트',
    };

    const result = await appendToGoogleSheet(testData);
    expect(result.success).toBe(true);
  });
});
