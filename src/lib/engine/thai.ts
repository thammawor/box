import type { BaziPreview } from './bazi';

export interface ThaiZodiac {
	name: string;
	animal: string;
	direction: string;
	element: string;
	luckyNumbers: number[];
}

export interface ThaiDay {
	name: string;
	day_en: string;
	day_th: string;
	planet: string;
	color: string;
	lucky_color: string;
	unlucky_color: string;
	lucky_numbers: number[];
	direction: string;
	personality: string;
}

export interface ThaiPreview {
	zodiac: ThaiZodiac;
	birthDay: ThaiDay;
	age: number;
	brief: string[];
	personality: string;
	lucky_color: string;
	unlucky_color: string;
	lucky_numbers: number[];
	animal_meaning: { th: string; en: string };
}

const thaiZodiac: ThaiZodiac[] = [
	{ name: 'ชวด', animal: 'Rat', direction: 'North', element: 'Water', luckyNumbers: [1, 7, 9] },
	{ name: 'ฉลู', animal: 'Ox', direction: 'Northeast', element: 'Earth', luckyNumbers: [2, 8, 10] },
	{ name: 'ขาล', animal: 'Tiger', direction: 'East', element: 'Wood', luckyNumbers: [3, 9, 11] },
	{ name: 'เถาะ', animal: 'Rabbit', direction: 'East', element: 'Wood', luckyNumbers: [4, 10, 12] },
	{
		name: 'มะโรง',
		animal: 'Dragon',
		direction: 'Southeast',
		element: 'Earth',
		luckyNumbers: [5, 11, 1]
	},
	{
		name: 'มะเส็ง',
		animal: 'Snake',
		direction: 'Southeast',
		element: 'Fire',
		luckyNumbers: [6, 12, 2]
	},
	{ name: 'มะเมีย', animal: 'Horse', direction: 'South', element: 'Fire', luckyNumbers: [7, 1, 3] },
	{
		name: 'มะแม',
		animal: 'Goat',
		direction: 'Southwest',
		element: 'Earth',
		luckyNumbers: [8, 2, 4]
	},
	{ name: 'วอก', animal: 'Monkey', direction: 'West', element: 'Metal', luckyNumbers: [9, 3, 5] },
	{
		name: 'ระกา',
		animal: 'Rooster',
		direction: 'West',
		element: 'Metal',
		luckyNumbers: [10, 4, 6]
	},
	{ name: 'จอ', animal: 'Dog', direction: 'Northwest', element: 'Earth', luckyNumbers: [11, 5, 7] },
	{ name: 'กุน', animal: 'Pig', direction: 'Northwest', element: 'Water', luckyNumbers: [12, 6, 8] }
];

// ข้อมูลวันเกิด 7 วัน (รวมพุธกลางคืน)
const thaiDays: Record<string, ThaiDay> = {
	Sunday: {
		name: 'วันอาทิตย์',
		day_en: 'Sunday',
		day_th: 'วันอาทิตย์',
		planet: 'Sun (อาทิตย์)',
		color: '#ef4444',
		lucky_color: 'แดง',
		unlucky_color: 'ฟ้า, น้ำเงิน',
		lucky_numbers: [1, 9],
		direction: 'ทิศตะวันออก',
		personality: 'ฉลาด มั่นใจสูง มีความเป็นผู้นำ ใจร้อนแต่โกรธง่ายหายเร็ว'
	},
	Monday: {
		name: 'วันจันทร์',
		day_en: 'Monday',
		day_th: 'วันจันทร์',
		planet: 'Moon (จันทร์)',
		color: '#fbbf24',
		lucky_color: 'เหลือง',
		unlucky_color: 'แดง',
		lucky_numbers: [2, 5],
		direction: 'ทิศตะวันออกเฉียงเหนือ',
		personality: 'อ่อนโยน ช่างเอาใจ ขี้น้อยใจ ลังเลบ่อยแต่ปรับตัวเก่ง'
	},
	Tuesday: {
		name: 'วันอังคาร',
		day_en: 'Tuesday',
		day_th: 'วันอังคาร',
		planet: 'Mars (อังคาร)',
		color: '#f43f5e',
		lucky_color: 'ชมพู',
		unlucky_color: 'ขาว, ครีม',
		lucky_numbers: [3, 8],
		direction: 'ทิศใต้',
		personality: 'กล้าหาญ ขยัน มุ่งมั่น พูดจาตรงไปตรงมา รักพวกพ้อง'
	},
	Wednesday_Day: {
		name: 'วันพุธ (กลางวัน)',
		day_en: 'Wednesday (Day)',
		day_th: 'วันพุธ (กลางวัน)',
		planet: 'Mercury (พุธ)',
		color: '#22c55e',
		lucky_color: 'เขียว',
		unlucky_color: 'ชมพู, แสด',
		lucky_numbers: [4, 17],
		direction: 'ทิศตะวันตก',
		personality: 'สื่อสารเก่ง เจรจาพริ้วไหว ปรับตัวเข้ากับผู้อื่นได้ดีมาก'
	},
	Wednesday_Night: {
		name: 'วันพุธ (กลางคืน)',
		day_en: 'Wednesday (Night)',
		day_th: 'วันพุธ (กลางคืน)',
		planet: 'Rahu (ราหู)',
		color: '#1e293b',
		lucky_color: 'ดำ, ม่วงเข้ม',
		unlucky_color: 'ส้ม, ทอง',
		lucky_numbers: [8, 12],
		direction: 'ทิศตะวันตกเฉียงเหนือ',
		personality: 'มีไหวพริบทันคน รักอิสระ ชอบเรียนรู้เรื่องแปลกใหม่'
	},
	Thursday: {
		name: 'วันพฤหัสบดี',
		day_en: 'Thursday',
		day_th: 'วันพฤหัสบดี',
		planet: 'Jupiter (พฤหัสบดี)',
		color: '#f97316',
		lucky_color: 'ส้ม, แสด',
		unlucky_color: 'ดำ, ม่วง',
		lucky_numbers: [5, 19],
		direction: 'ทิศเหนือ',
		personality: 'มีเหตุผล รักความถูกต้อง ชอบเรียนรู้ เป็นที่ปรึกษาที่ดี'
	},
	Friday: {
		name: 'วันศุกร์',
		day_en: 'Friday',
		day_th: 'วันศุกร์',
		planet: 'Venus (ศุกร์)',
		color: '#3b82f6',
		lucky_color: 'ฟ้า, น้ำเงิน',
		unlucky_color: 'เทา, น้ำตาลเข้ม',
		lucky_numbers: [6, 21],
		direction: 'ทิศตะวันตก',
		personality: 'รักสวยรักงาม มีเสน่ห์ อ่อนหวาน รสนิยมดี ลางสังหรณ์แม่น'
	},
	Saturday: {
		name: 'วันเสาร์',
		day_en: 'Saturday',
		day_th: 'วันเสาร์',
		planet: 'Saturn (เสาร์)',
		color: '#8b5cf6',
		lucky_color: 'ม่วง, ดำ',
		unlucky_color: 'เขียว',
		lucky_numbers: [7, 10],
		direction: 'ทิศตะวันตกเฉียงใต้',
		personality: 'อดทนสูง จริงจัง รักศักดิ์ศรี ดวงแข็ง และมีสัมผัสพิเศษ'
	}
};

// Color hex codes for display
const colorHexMap: Record<string, string> = {
	'แดง': '#ef4444',
	'เหลือง': '#fbbf24',
	'ชมพู': '#f43f5e',
	'เขียว': '#22c55e',
	'ดำ': '#1e293b',
	'ม่วง': '#8b5cf6',
	'ม่วงเข้ม': '#6b21a8',
	'ส้ม': '#f97316',
	'แสด': '#fb923c',
	'ฟ้า': '#3b82f6',
	'น้ำเงิน': '#1e40af',
	'ขาว': '#ffffff',
	'ครีม': '#fef3c7',
	'เทา': '#6b7280',
	'น้ำตาล': '#8b4513',
	'น้ำตาลเข้ม': '#451a03',
	'ทอง': '#eab308'
};

function getColorHex(color: string): string {
	// Handle multiple colors (e.g., "ฟ้า, น้ำเงิน")
	const colors = color.split(',').map(c => c.trim());
	const hexColors = colors.map(c => colorHexMap[c] || '#999');
	return hexColors[0] || '#999';
}

// Map English day names to our format
function getThaiDay(date: Date, birthTime?: string): ThaiDay {
	const dayIndex = date.getDay();
	const hour = date.getHours();
	
	// Check if Wednesday night (after 6 PM on Wednesday or before 6 AM on Thursday)
	const isWednesdayNight = dayIndex === 3 && hour >= 18;
	
	if (dayIndex === 0) return thaiDays.Sunday;
	if (dayIndex === 1) return thaiDays.Monday;
	if (dayIndex === 2) return thaiDays.Tuesday;
	if (dayIndex === 3) {
		// Wednesday - check if day or night
		if (isWednesdayNight || (birthTime && parseInt(birthTime.split(':')[0]) >= 18)) {
			return thaiDays.Wednesday_Night;
		}
		return thaiDays.Wednesday_Day;
	}
	if (dayIndex === 4) return thaiDays.Thursday;
	if (dayIndex === 5) return thaiDays.Friday;
	if (dayIndex === 6) return thaiDays.Saturday;
	
	return thaiDays.Sunday;
}

const thaiZodiacBrief: Record<string, string[]> = {
	Rat: ['Quick-witted', 'Resourceful', 'Versatile', 'Charming'],
	Ox: ['Diligent', 'Dependable', 'Strong', 'Determined'],
	Tiger: ['Brave', 'Confident', 'Competitive', 'Unpredictable'],
	Rabbit: ['Quiet', 'Elegant', 'Kind', 'Responsible'],
	Dragon: ['Confident', 'Intelligent', 'Enthusiastic', 'Charismatic'],
	Snake: ['Wise', 'Intuitive', 'Elegant', 'Mysterious'],
	Horse: ['Active', 'Energetic', 'Independent', 'Warm-hearted'],
	Goat: ['Calm', 'Gentle', 'Sympathetic', 'Creative'],
	Monkey: ['Sharp', 'Smart', 'Curious', 'Mischievous'],
	Rooster: ['Observant', 'Hardworking', 'Courageous', 'Talented'],
	Dog: ['Lovely', 'Honest', 'Prudent', 'Loyal'],
	Pig: ['Compassionate', 'Generous', 'Diligent', 'Optimistic']
};

const thaiZodiacMeanings: Record<string, { th: string; en: string }> = {
	Rat: {
		th: 'ฉลาด ปรับตัวเก่ง หาเงินดี มีเสน่ห์ แต่คิดมาก',
		en: 'Quick-witted, adaptable, good with money, charming but overthinks'
	},
	Ox: {
		th: 'ขยัน อดทน ซื่อสัตย์ มั่นคง แต่ดื้อ',
		en: 'Hardworking, patient, loyal, stable but stubborn'
	},
	Tiger: {
		th: 'กล้าหาญ เป็นผู้นำ รักอิสระ แต่ใจร้อน',
		en: 'Brave, natural leader, loves freedom but impatient'
	},
	Rabbit: {
		th: 'สุภาพ มีเสน่ห์ ละเอียดอ่อน แต่หลีกเลี่ยงปัญหา',
		en: 'Gentle, charming, sensitive but avoids conflict'
	},
	Dragon: {
		th: 'มีบารมี มั่นใจ ดึงดูดความสำเร็จ แต่ถือตัว',
		en: 'Charismatic, confident, attracts success but proud'
	},
	Snake: {
		th: 'ลึกซึ้ง มีสัญชาตญาณดี ลึกลับ แต่คิดมาก',
		en: 'Deep, intuitive, mysterious but overthinks'
	},
	Horse: {
		th: 'กระตือรือร้น รักอิสระ เดินทางเก่ง แต่อยู่ไม่นิ่ง',
		en: 'Energetic, loves freedom, good at travel but restless'
	},
	Goat: {
		th: 'ใจเย็น สร้างสรรค์ รักศิลปะ แต่ไม่ตัดสินใจ',
		en: 'Calm, creative, artistic but indecisive'
	},
	Monkey: {
		th: 'มีไหวพริบ ฉลาด แก้ปัญหาเก่ง แต่ซน',
		en: 'Smart, curious, problem-solver but mischievous'
	},
	Rooster: {
		th: 'ขยัน ระวังตัว มีความสามารถ แต่จู้จี้',
		en: 'Hardworking, observant, talented but critical'
	},
	Dog: {
		th: 'ซื่อสัตย์ ระวังตัว เป็นมิตร แต่กังวล',
		en: 'Loyal, cautious, friendly but anxious'
	},
	Pig: {
		th: 'ใจดี เอื้อเฟื้อ มองโลกดี แต่ไว้ใจง่าย',
		en: 'Kind, generous, optimistic but too trusting'
	}
};

export function calculateThai(
	bazi: BaziPreview,
	birthDate: string,
	birthTime?: string
): ThaiPreview | null {
	if (!bazi || !birthDate) return null;

	const date = new Date(birthDate);
	const year = date.getFullYear();

	// Use Year Branch animal from Bazi (more accurate than Thai year)
	const yearBranchAnimal = bazi.fourPillars.year.animal;

	// Find Thai zodiac by animal name
	const zodiac = thaiZodiac.find((z) => z.animal === yearBranchAnimal) || thaiZodiac[0];
	
	// Get Thai day with Wednesday night detection
	const birthDay = getThaiDay(date, birthTime);

	const today = new Date();
	const age = today.getFullYear() - year;

	return {
		zodiac,
		birthDay,
		age,
		brief: thaiZodiacBrief[zodiac.animal],
		personality: birthDay.personality,
		lucky_color: birthDay.lucky_color,
		unlucky_color: birthDay.unlucky_color,
		lucky_numbers: birthDay.lucky_numbers,
		animal_meaning: thaiZodiacMeanings[zodiac.animal] || { th: '', en: '' }
	};
}

export function getThaiDayByIndex(dayIndex: number, hour?: number): ThaiDay {
	const isWednesdayNight = dayIndex === 3 && (hour !== undefined && hour >= 18);
	
	if (dayIndex === 0) return thaiDays.Sunday;
	if (dayIndex === 1) return thaiDays.Monday;
	if (dayIndex === 2) return thaiDays.Tuesday;
	if (dayIndex === 3) {
		return isWednesdayNight ? thaiDays.Wednesday_Night : thaiDays.Wednesday_Day;
	}
	if (dayIndex === 4) return thaiDays.Thursday;
	if (dayIndex === 5) return thaiDays.Friday;
	if (dayIndex === 6) return thaiDays.Saturday;
	
	return thaiDays.Sunday;
}

export function getAllThaiDays(): ThaiDay[] {
	return Object.values(thaiDays);
}
