import { Solar, Lunar } from 'lunar-javascript';

export interface HeavenlyStem {
	name: string;
	element: 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
	yinYang: 'Yin' | 'Yang';
	meaning: string;
}

export interface EarthlyBranch {
	name: string;
	animal: string;
	element: 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
	yinYang: 'Yin' | 'Yang';
	meaning: string;
}

export interface TenGods {
	name: string;
	chinese: string;
	description: string;
	type: 'Beneficial' | 'Challenging' | 'Neutral';
}

export interface BaziPreview {
	element: string;
	fourPillars: {
		year: { stem: string; branch: string; animal: string; stemElement: string; branchElement: string };
		month: { stem: string; branch: string; animal: string; stemElement: string; branchElement: string };
		day: { stem: string; branch: string; animal: string; stemElement: string; branchElement: string };
		hour: { stem: string; branch: string; animal: string; stemElement: string; branchElement: string };
	};
	dayMaster: string;
	tenGods: {
		year: TenGods;
		month: TenGods;
		day: TenGods;
		hour: TenGods;
	};
	personality: string[];
}

const elementDescriptions: Record<string, string[]> = {
	Wood: ['Compassionate', 'Creative', 'Growth-oriented', 'Flexible', 'Idealistic'],
	Fire: ['Passionate', 'Energetic', 'Charismatic', 'Expressive', 'Impulsive'],
	Earth: ['Stable', 'Practical', 'Nurturing', 'Reliable', 'Patient'],
	Metal: ['Disciplined', 'Organized', 'Principled', 'Focused', 'Determined'],
	Water: ['Intuitive', 'Adaptable', 'Wise', 'Reflective', 'Sensitive']
};

// Map Chinese characters to our format
const elementMap: Record<string, 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water'> = {
	'木': 'Wood',
	'火': 'Fire',
	'土': 'Earth',
	'金': 'Metal',
	'水': 'Water'
};

const animalMap: Record<string, string> = {
	'鼠': 'Rat',
	'牛': 'Ox',
	'虎': 'Tiger',
	'兔': 'Rabbit',
	'龙': 'Dragon',
	'蛇': 'Snake',
	'马': 'Horse',
	'羊': 'Goat',
	'猴': 'Monkey',
	'鸡': 'Rooster',
	'狗': 'Dog',
	'猪': 'Pig'
};

// Heavenly Stems with their elements
const stemElementMap: Record<string, 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water'> = {
	'甲': 'Wood', '乙': 'Wood',
	'丙': 'Fire', '丁': 'Fire',
	'戊': 'Earth', '己': 'Earth',
	'庚': 'Metal', '辛': 'Metal',
	'壬': 'Water', '癸': 'Water'
};

// Earthly Branches with their elements and animals
const branchInfo: Record<string, { element: 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water'; animal: string }> = {
	'子': { element: 'Water', animal: 'Rat' },
	'丑': { element: 'Earth', animal: 'Ox' },
	'寅': { element: 'Wood', animal: 'Tiger' },
	'卯': { element: 'Wood', animal: 'Rabbit' },
	'辰': { element: 'Earth', animal: 'Dragon' },
	'巳': { element: 'Fire', animal: 'Snake' },
	'午': { element: 'Fire', animal: 'Horse' },
	'未': { element: 'Earth', animal: 'Goat' },
	'申': { element: 'Metal', animal: 'Monkey' },
	'酉': { element: 'Metal', animal: 'Rooster' },
	'戌': { element: 'Earth', animal: 'Dog' },
	'亥': { element: 'Water', animal: 'Pig' }
};

// Yin/Yang for Heavenly Stems
const stemYinYang: Record<string, 'Yin' | 'Yang'> = {
	'甲': 'Yang', '乙': 'Yin',
	'丙': 'Yang', '丁': 'Yin',
	'戊': 'Yang', '己': 'Yin',
	'庚': 'Yang', '辛': 'Yin',
	'壬': 'Yang', '癸': 'Yin'
};

// 10 Gods calculation based on Day Master and other stems
const tenGodsDefinitions: Record<string, Record<string, { name: string; chinese: string; description: string; type: 'Beneficial' | 'Challenging' | 'Neutral' }>> = {
	// Day Master: 甲 (Wood - Yang)
	'甲': {
		'甲': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'乙': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'丙': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'丁': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'戊': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'己': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'庚': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'辛': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'壬': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'癸': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' }
	},
	// Day Master: 乙 (Wood - Yin)
	'乙': {
		'甲': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'乙': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'丙': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'丁': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'戊': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'己': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'庚': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'辛': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'壬': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'癸': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' }
	},
	// Day Master: 丙 (Fire - Yang)
	'丙': {
		'甲': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'乙': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'丙': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'丁': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'戊': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'己': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'庚': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'辛': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'壬': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'癸': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' }
	},
	// Day Master: 丁 (Fire - Yin)
	'丁': {
		'甲': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'乙': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'丙': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'丁': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'戊': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'己': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'庚': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'辛': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'壬': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'癸': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' }
	},
	// Day Master: 戊 (Earth - Yang)
	'戊': {
		'甲': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'乙': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'丙': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'丁': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'戊': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'己': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'庚': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'辛': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'壬': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'癸': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' }
	},
	// Day Master: 己 (Earth - Yin)
	'己': {
		'甲': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'乙': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'丙': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'丁': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'戊': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'己': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'庚': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'辛': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'壬': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'癸': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' }
	},
	// Day Master: 庚 (Metal - Yang)
	'庚': {
		'甲': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'乙': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'丙': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'丁': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'戊': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'己': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'庚': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'辛': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'壬': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'癸': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' }
	},
	// Day Master: 辛 (Metal - Yin)
	'辛': {
		'甲': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'乙': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'丙': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'丁': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'戊': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'己': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'庚': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'辛': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'壬': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'癸': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' }
	},
	// Day Master: 壬 (Water - Yang)
	'壬': {
		'甲': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'乙': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'丙': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'丁': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'戊': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'己': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'庚': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'辛': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'壬': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' },
		'癸': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' }
	},
	// Day Master: 癸 (Water - Yin)
	'癸': {
		'甲': { name: 'Hurting Officer', chinese: '伤官', description: 'Innovation, rebellion, expression', type: 'Challenging' },
		'乙': { name: 'Eating God', chinese: '食神', description: 'Creativity, talent, expression', type: 'Beneficial' },
		'丙': { name: 'Indirect Wealth', chinese: '偏财', description: 'Windfall, business, investment', type: 'Neutral' },
		'丁': { name: 'Direct Wealth', chinese: '正财', description: 'Steady income, practicality', type: 'Beneficial' },
		'戊': { name: 'Direct Officer', chinese: '正官', description: 'Discipline, career, responsibility', type: 'Beneficial' },
		'己': { name: 'Seven Killings', chinese: '七杀', description: 'Pressure, challenges, authority', type: 'Challenging' },
		'庚': { name: 'Direct Resource', chinese: '正印', description: 'Wisdom, education, protection', type: 'Beneficial' },
		'辛': { name: 'Indirect Resource', chinese: '偏印', description: 'Unconventional learning, intuition', type: 'Neutral' },
		'壬': { name: 'Rob Wealth', chinese: '劫财', description: 'Rivals, spending, impulsiveness', type: 'Challenging' },
		'癸': { name: 'Friend', chinese: '比肩', description: 'Peers, siblings, competition', type: 'Neutral' }
	}
};

function calculateTenGods(dayMaster: string, stem: string): TenGods {
	const god = tenGodsDefinitions[dayMaster]?.[stem];
	if (god) return { ...god };
	// Default for Day Master itself
	if (dayMaster === stem) {
		return { name: 'Day Master', chinese: '日元', description: 'Self', type: 'Neutral' };
	}
	return { name: 'Unknown', chinese: '未知', description: 'Unknown', type: 'Neutral' };
}

export function calculateBaziPreview(birthDate: string, birthTime: string): BaziPreview | null {
	if (!birthDate || !birthTime) return null;

	try {
		const date = new Date(birthDate);
		const [hours, minutes] = birthTime.split(':').map(Number);
		
		// Create Solar date
		const solar = Solar.fromDate(
			new Date(
				date.getFullYear(),
				date.getMonth(),
				date.getDate(),
				hours,
				minutes,
				0
			)
		);

		// Convert to Lunar
		const lunar = solar.getLunar();

		// Get EightChar from Lunar
		const baZi = lunar.getEightChar();

		// Get the four pillars (Gan = Stem, Zhi = Branch)
		const yearGan = baZi.getYearGan();
		const yearZhi = baZi.getYearZhi();
		const monthGan = baZi.getMonthGan();
		const monthZhi = baZi.getMonthZhi();
		const dayGan = baZi.getDayGan();
		const dayZhi = baZi.getDayZhi();
		const timeGan = baZi.getTimeGan();
		const timeZhi = baZi.getTimeZhi();

		// Get animals from Earthly Branches
		const yearAnimal = branchInfo[yearZhi]?.animal || 'Rat';
		const monthAnimal = branchInfo[monthZhi]?.animal || 'Ox';
		const dayAnimal = branchInfo[dayZhi]?.animal || 'Tiger';
		const timeAnimal = branchInfo[timeZhi]?.animal || 'Rabbit';

		// Get elements from Heavenly Stems
		const yearStemElement = stemElementMap[yearGan] || 'Wood';
		const monthStemElement = stemElementMap[monthGan] || 'Fire';
		const dayStemElement = stemElementMap[dayGan] || 'Earth';
		const timeStemElement = stemElementMap[timeGan] || 'Metal';

		// Get elements from Earthly Branches
		const yearBranchElement = branchInfo[yearZhi]?.element || 'Wood';
		const monthBranchElement = branchInfo[monthZhi]?.element || 'Fire';
		const dayBranchElement = branchInfo[dayZhi]?.element || 'Earth';
		const timeBranchElement = branchInfo[timeZhi]?.element || 'Metal';

		// Map to our format
		const fourPillars = {
			year: {
				stem: yearGan,
				branch: yearZhi,
				animal: yearAnimal,
				stemElement: yearStemElement,
				branchElement: yearBranchElement
			},
			month: {
				stem: monthGan,
				branch: monthZhi,
				animal: monthAnimal,
				stemElement: monthStemElement,
				branchElement: monthBranchElement
			},
			day: {
				stem: dayGan,
				branch: dayZhi,
				animal: dayAnimal,
				stemElement: dayStemElement,
				branchElement: dayBranchElement
			},
			hour: {
				stem: timeGan,
				branch: timeZhi,
				animal: timeAnimal,
				stemElement: timeStemElement,
				branchElement: timeBranchElement
			}
		};

		// Get Day Master
		const dayMaster = dayGan;

		// Get element from year stem
		const element = yearStemElement;

		// Get personality traits
		const personality = elementDescriptions[element] || [];

		// Calculate 10 Gods based on Day Master and each pillar's stem
		const tenGods = {
			year: calculateTenGods(dayGan, yearGan),
			month: calculateTenGods(dayGan, monthGan),
			day: calculateTenGods(dayGan, dayGan),
			hour: calculateTenGods(dayGan, timeGan)
		};

		return {
			element,
			fourPillars,
			dayMaster,
			tenGods,
			personality
		};
	} catch (error) {
		console.error('Error calculating Bazi:', error);
		return null;
	}
}

export function getElementByYear(year: number): string {
	const lastDigit = year % 10;
	const elements = ['Metal', 'Metal', 'Water', 'Water', 'Wood', 'Wood', 'Fire', 'Fire', 'Earth', 'Earth'];
	return elements[lastDigit];
}

export function getElementColor(element: string): string {
	const colors: Record<string, string> = {
		Wood: '#22c55e',
		Fire: '#ef4444',
		Earth: '#a855f7',
		Metal: '#eab308',
		Water: '#3b82f6'
	};
	return colors[element] || '#666';
}
