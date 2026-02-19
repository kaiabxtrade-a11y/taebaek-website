const b64 = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_BASE64;
const decoded = Buffer.from(b64, 'base64').toString('utf-8');
const trimmed = decoded.trim();

console.log('Original length:', decoded.length);
console.log('Trimmed length:', trimmed.length);
console.log('Last 20 chars:', JSON.stringify(decoded.slice(-20)));

try {
  JSON.parse(trimmed);
  console.log('Trimmed JSON is valid!');
} catch(e) {
  console.log('Error:', e.message);
  console.log('Position:', e.message.match(/position (\d+)/)?.[1]);
}
