import nodemailer from 'nodemailer';

export interface InquiryData {
  company: string;
  contact: string;
  category: string;
  targetType?: string;
  size?: string;
  filmWidth?: string;
  options?: string[];
  entranceWidth?: string;
  message?: string;
}

export async function sendInquiryEmail(data: InquiryData): Promise<boolean> {
  try {
    // Create transporter using Gmail SMTP
    // Note: This requires SMTP credentials to be configured
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const subject = `[견적문의] ${data.company} - ${data.category}`;
    
    const body = `
회사명: ${data.company}
연락처: ${data.contact}
관심 설비: ${data.category}
포장 대상: ${data.targetType || '선택 안함'}
포장 크기: ${data.size || '입력 안함'}
롤필름 폭: ${data.filmWidth || '입력 안함'}
추가 옵션: ${data.options && data.options.length > 0 ? data.options.join(', ') : '선택 안함'}
현장 설치 입구 폭: ${data.entranceWidth ? data.entranceWidth + 'cm' : '입력 안함'}

기타 문의(요청) 사항:
${data.message || '없음'}
    `.trim();

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: 'ella@bxtrade.kr',
      subject,
      text: body,
    });

    return true;
  } catch (error) {
    console.error('[Email] Failed to send inquiry email:', error);
    return false;
  }
}
