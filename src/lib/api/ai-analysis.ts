import type { UserInfo } from '$lib/stores/user';

export interface AIAnalysisResponse {
	summary: string;
	personality: string;
	strengths: string[];
	weaknesses: string[];
	career: string;
	relationships: string;
	health: string;
	luckyElements: {
		colors: string[];
		numbers: number[];
		directions: string[];
	};
	yearlyForecast: string;
	advice: string[];
}

// API Configuration - Google Gemini (ฟรี)
const API_CONFIG = {
	endpoint:
		'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
	apiKey: import.meta.env.VITE_GEMINI_API_KEY || ''
};

/**
 * สร้าง prompt สำหรับส่งไป AI
 */
function createAIPrompt(userInfo: UserInfo): string {
	const { birthDate, birthTime, birthPlace, baziRaw, thaiRaw, vedicRaw } = userInfo;

	return `คุณเป็นผู้เชี่ยวชาญโหราศาสตร์ระดับโลก วิเคราะห์ข้อมูลต่อไปนี้:

## ข้อมูลส่วนตัว
- วันเกิด: ${birthDate}
- เวลาเกิด: ${birthTime}
- สถานที่เกิด: ${birthPlace}

วิเคราะห์อย่างละเอียด`;
}

/**
 * ส่งข้อมูลไปวิเคราะห์กับ AI API
 */
export async function analyzeWithAI(userInfo: UserInfo): Promise<AIAnalysisResponse | null> {
	if (!API_CONFIG.apiKey) {
		throw new Error('ไม่มี API Key กรุณาตั้งค่า VITE_GEMINI_API_KEY ใน .env.local');
	}

	const prompt = createAIPrompt(userInfo);

	const requestBody = {
		contents: [
			{
				parts: [
					{
						text: prompt
					}
				]
			}
		],
		generationConfig: {
			temperature: 0.7,
			maxOutputTokens: 8000
		}
	};

	const endpoint = `${API_CONFIG.endpoint}?key=${API_CONFIG.apiKey}`;

	const response = await fetch(endpoint, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(requestBody)
	});

	if (!response.ok) {
		if (response.status === 429) {
			throw new Error('API ถูกจำกัดการใช้งาน (Rate Limit) กรุณารอสักครู่แล้วลองใหม่');
		}
		throw new Error(`API Error: ${response.status}`);
	}

	const data = await response.json();

	// รวบรวม text จากทุก parts และทุก candidates
	const aiContent = data.candidates?.map((candidate: any) => 
		candidate.content?.parts?.map((part: any) => part.text).join(' ')
	).join(' ') || '';

	// Parse AI response to structured format
	return parseAIResponse(aiContent);
}

/**
 * แปลงข้อความจาก AI เป็น structured data
 */
function parseAIResponse(content: string): AIAnalysisResponse {
	// หาแต่ละส่วนจาก content
	const sections = {
		summary: extractSection(content, ['สรุป', 'ภาพรวม']) || content.slice(0, 500),
		personality: extractSection(content, ['นิสัย', 'บุคลิก']) || '',
		strengths: extractList(content, ['จุดแข็ง', 'ข้อดี']),
		weaknesses: extractList(content, ['จุดอ่อน', 'ข้อเสีย']),
		career: extractSection(content, ['การงาน', 'อาชีพ', 'งาน']) || '',
		relationships: extractSection(content, ['ความรัก', 'ความสัมพันธ์', 'คู่ครอง']) || '',
		health: extractSection(content, ['สุขภาพ']) || '',
		luckyElements: {
			colors: extractList(content, ['สี']),
			numbers: extractNumbers(content),
			directions: extractList(content, ['ทิศ'])
		},
		yearlyForecast: extractSection(content, ['ปี', 'คำทำนายประจำปี', 'ดวงปี']) || '',
		advice: extractList(content, ['คำแนะนำ', 'ข้อควรระวัง', 'พัฒนา'])
	};

	return sections;
}

function extractSection(content: string, keywords: string[]): string {
	for (const keyword of keywords) {
		// ลองหลาย pattern
		const patterns = [
			new RegExp(`${keyword}[:\\s\\*]*([\\s\\S]*?)(?=\\n\\d+\\.|\\n\\*\\*|\\n#{1,3}|$)`, 'i'),
			new RegExp(
				`\\*\\*${keyword}\\*\\*[:\\s]*([\\s\\S]*?)(?=\\n\\d+\\.|\\n\\*\\*|\\n#{1,3}|$)`,
				'i'
			),
			new RegExp(
				`\\d+\\.\\s*\\*\\*${keyword}\\*\\*[:\\s]*([\\s\\S]*?)(?=\\n\\d+\\.|\\n\\*\\*|$)`,
				'i'
			)
		];

		for (const pattern of patterns) {
			const match = content.match(pattern);
			if (match && match[1].trim()) {
				return match[1].trim();
			}
		}
	}
	return '';
}

function extractList(content: string, keywords: string[]): string[] {
	for (const keyword of keywords) {
		// หา list หลัง keyword
		const patterns = [
			new RegExp(`${keyword}[:\\s\\*]*([\\s\\S]*?)(?=\\n\\d+\\.|\\n\\*\\*|\\n#{1,3}|$)`, 'i'),
			new RegExp(
				`\\*\\*${keyword}\\*\\*[:\\s]*([\\s\\S]*?)(?=\\n\\d+\\.|\\n\\*\\*|\\n#{1,3}|$)`,
				'i'
			)
		];

		for (const pattern of patterns) {
			const match = content.match(pattern);
			if (match && match[1]) {
				// แยกข้อๆ
				const items = match[1]
					.split(/[\n\d\.\-\*]+/)
					.map((item) => item.trim())
					.filter((item) => item.length > 0 && item.length < 200);

				if (items.length > 0) {
					return items;
				}
			}
		}
	}
	return [];
}

function extractNumbers(content: string): number[] {
	// หาเลขจากส่วน "เลขนำโชค" หรือ "เลข"
	const luckySection = content.match(/เลข[:\\s]*([^\n]+)/i);
	if (luckySection) {
		const numbers = luckySection[1].match(/\d+/g);
		if (numbers) {
			return numbers.map((n) => parseInt(n)).filter((n) => n >= 0 && n <= 99);
		}
	}

	// ถ้าไม่เจอ ให้หาทั้ง content
	const numbers = content.match(/\b\d+\b/g);
	return numbers
		? numbers
				.map((n) => parseInt(n))
				.filter((n) => n >= 0 && n <= 99)
				.slice(0, 5)
		: [];
}

/**
 * ส่งข้อมูลไปถาม AI แบบ custom question
 */
export async function askAI(userInfo: UserInfo, question: string): Promise<string | null> {
	if (!API_CONFIG.apiKey) {
		throw new Error('ไม่มี API Key กรุณาตั้งค่า VITE_GEMINI_API_KEY ใน .env.local');
	}

	const prompt = `${createAIPrompt(userInfo)}\n\nคำถาม: ${question}`;

	const requestBody = {
		contents: [
			{
				parts: [
					{
						text: prompt
					}
				]
			}
		],
		generationConfig: {
			temperature: 0.7,
			maxOutputTokens: 4000
		}
	};

	const endpoint = `${API_CONFIG.endpoint}?key=${API_CONFIG.apiKey}`;

	const response = await fetch(endpoint, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(requestBody)
	});

	if (!response.ok) {
		if (response.status === 429) {
			throw new Error('API ถูกจำกัดการใช้งาน (Rate Limit) กรุณารอสักครู่แล้วลองใหม่');
		}
		throw new Error(`API Error: ${response.status}`);
	}

	const data = await response.json();
	return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
}
