import type { BaziPreview } from './bazi';

export interface BaziInterpretation {
	overview: string;
	personality: string;
	strengths: string[];
	weaknesses: string[];
	career: string;
	health: string;
	elementBalance: string;
	animalInsights: string[];
}

const animalTranslations: Record<string, string> = {
	Rat: 'หนู',
	Ox: 'วัว',
	Tiger: 'เสือ',
	Rabbit: 'กระต่าย',
	Dragon: 'มังกร',
	Snake: 'งู',
	Horse: 'ม้า',
	Goat: 'แพะ',
	Monkey: 'ลิง',
	Rooster: 'ไก่',
	Dog: 'หมา',
	Pig: 'หมู'
};

const animalMeanings: Record<string, { positive: string; negative: string }> = {
	Rat: {
		positive: 'มีไหวพริบ ปรับตัวเก่ง',
		negative: 'คิดมากเกินไป จนไม่สบายใจ'
	},
	Ox: {
		positive: 'ขยัน อดทน มั่นคง',
		negative: 'ดื้อเกินไป ไม่ยอมเปลี่ยนแปลง'
	},
	Tiger: {
		positive: 'กล้าหาญ มีความเป็นผู้นำ',
		negative: 'ใจร้อน กล้าได้กล้าเสียเกินไป'
	},
	Rabbit: {
		positive: 'สุภาพ เงียบสงบ มีเสน่ห์',
		negative: 'หลีกเลี่ยงความขัดแย้ง จนเสียโอกาส'
	},
	Dragon: {
		positive: 'มีบารมี มั่นใจ ดึงดูดความสำเร็จ',
		negative: 'ถือตัวเกินไป ไม่ฟังคนอื่น'
	},
	Snake: {
		positive: 'มีสัญชาตญาณดี ลึกซึ้ง',
		negative: 'คิดมาก ลึกลับจนคนอื่นเข้าไม่ถึง'
	},
	Horse: {
		positive: 'กระตือรือร้น รักอิสระ',
		negative: 'อยู่ไม่นิ่ง เบื่อง่าย ไม่อดทน'
	},
	Goat: {
		positive: 'ใจเย็น สว่างสร้าง มีศิลปะ',
		negative: 'ใจเย็นเกินไป จนไม่ลงมือทำ'
	},
	Monkey: {
		positive: 'ฉลาด ช่างสงสัย แก้ปัญหาเก่ง',
		negative: 'อยู่ไม่นิ่ง คิดตลอดเวลา จนเหนื่อย'
	},
	Rooster: {
		positive: 'สังเกตการณ์ดี ขยัน มีความสามารถ',
		negative: 'จู้จี้เกินไป วิพากษ์วิจารณ์มาก'
	},
	Dog: {
		positive: 'ซื่อสัตย์ ระวังตัว เป็นมิตร',
		negative: 'กังวลเกินไป ระแวงคนรอบข้าง'
	},
	Pig: {
		positive: 'ใจดี เอื้อเฟื้อ มองโลกในแง่ดี',
		negative: 'ไว้ใจคนง่าย ถูกเอาเปรียบ'
	}
};

const elementDescriptions: Record<string, { positive: string; negative: string; advice: string }> = {
	Wood: {
		positive: 'สร้างสรรค์ เมตตา เติบโต',
		negative: 'ดื้อเกินไป ยึดติดความคิดตัวเอง',
		advice: 'เรียนรู้ที่จะฟังและยอมรับความเห็นคนอื่น'
	},
	Fire: {
		positive: 'มี Passion กระตือรือร้น นำพลัง',
		negative: 'ใจร้อน วู่วาม ควบคุมอารมณ์ยาก',
		advice: 'ฝึกสติ ก่อนพูดหรือทำอะไร'
	},
	Earth: {
		positive: 'มั่นคง  практиติ อ่อนน้อม',
		negative: 'เปลี่ยนแปลงยาก ใจเย็นเกินไปจนไม่ลงมือทำ',
		advice: 'ลองทำอะไรใหม่ๆ บ้าง อย่ากลัวการเปลี่ยนแปลง'
	},
	Metal: {
		positive: 'มีหลักการ เด็ดขาด มุ่งมั่น',
		negative: 'แข็งเกินไป ไม่ยืดหยุ่น วิพากษ์วิจารณ์มาก',
		advice: 'เรียนรู้ที่จะอ่อนโยนและให้อภัย'
	},
	Water: {
		positive: 'ปรับตัวเก่ง มีปัญญา ลื่นไหล',
		negative: 'คิดมาก เปลี่ยนแปลง太快 ไม่มั่นคง',
		advice: 'ฝึกความมั่นคงในความคิดและการกระทำ'
	}
};

function countElements(bazi: BaziPreview): Record<string, number> {
	const counts: Record<string, number> = {
		Wood: 0,
		Fire: 0,
		Earth: 0,
		Metal: 0,
		Water: 0
	};

	// นับจาก Stems (天干) - 4 ตัวบน
	const stemElements = [
		bazi.fourPillars.year.stemElement,
		bazi.fourPillars.month.stemElement,
		bazi.fourPillars.day.stemElement,
		bazi.fourPillars.hour.stemElement
	];

	// นับจาก Branches (地支) - 4 ตัวล่าง
	const branchElements = [
		bazi.fourPillars.year.branchElement,
		bazi.fourPillars.month.branchElement,
		bazi.fourPillars.day.branchElement,
		bazi.fourPillars.hour.branchElement
	];

	// นับ Stems
	stemElements.forEach(el => {
		counts[el]++;
	});

	// นับ Branches
	branchElements.forEach(el => {
		counts[el]++;
	});

	return counts;
}

function countAnimals(bazi: BaziPreview): Record<string, number> {
	const counts: Record<string, number> = {};

	const animals = [
		bazi.fourPillars.year.animal,
		bazi.fourPillars.month.animal,
		bazi.fourPillars.day.animal,
		bazi.fourPillars.hour.animal
	];

	animals.forEach(animal => {
		counts[animal] = (counts[animal] || 0) + 1;
	});

	return counts;
}

function generateAnimalInsight(animal: string, count: number): string {
	const meanings = animalMeanings[animal];
	const thaiName = animalTranslations[animal] || animal;
	
	if (!meanings) return '';

	if (count === 1) {
		return `มี${thaiName} 1 ตัว - คุณ${meanings.positive}`;
	} else if (count === 2) {
		return `มี${thaiName} 2 ตัว - คุณ${meanings.positive} **แต่ระวัง!** บางครั้งก็${meanings.negative}`;
	} else if (count >= 3) {
		return `มี${thaiName} ${count} ตัว - คุณ${meanings.positive} **แต่ระวังมาก!** ${meanings.negative}`;
	}
	return '';
}

function generateElementInterpretation(counts: Record<string, number>): {
	dominant: string;
	missing: string[];
	balance: string;
	weakness: string;
	advice: string;
} {
	const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
	const dominantElement = sorted[0][0];
	const dominantCount = sorted[0][1];
	const missingElements = sorted.filter(([_, count]) => count === 0).map(([el]) => el);

	const elementInfo = elementDescriptions[dominantElement];

	const elementThai: Record<string, string> = {
		Wood: 'ไม้',
		Fire: 'ไฟ',
		Earth: 'ดิน',
		Metal: 'ทอง',
		Water: 'น้ำ'
	};

	let balance = '';
	if (dominantCount >= 6) {
		balance = `คุณมีธาตุ${elementThai[dominantElement]} ${dominantCount} ตัว - **ธาตุแรงมาก!** ${elementInfo.positive} **แต่!** ${elementInfo.negative} อย่างรุนแรง`;
	} else if (dominantCount === 5) {
		balance = `คุณมีธาตุ${elementThai[dominantElement]} ${dominantCount} ตัว - **ธาตุแรง!** ${elementInfo.positive} **แต่!** ${elementInfo.negative}`;
	} else if (dominantCount === 4) {
		balance = `คุณมีธาตุ${elementThai[dominantElement]} ${dominantCount} ตัว - ${elementInfo.positive} **แต่!** ${elementInfo.negative}`;
	} else if (dominantCount === 3) {
		balance = `คุณมีธาตุ${elementThai[dominantElement]} ${dominantCount} ตัว - ${elementInfo.positive} แต่อาจ${elementInfo.negative} บ้าง`;
	} else {
		balance = `ธาตุ${elementThai[dominantElement]} เป็นธาตุหลักของคุณ (${dominantCount} ตัว) - ${elementInfo.positive}`;
	}

	const missingText = missingElements.length > 0 
		? ` คุณขาดธาตุ${missingElements.map(el => elementThai[el]).join(' และ ')} - อาจขาด${missingElements.map(el => elementDescriptions[el].positive.split(' ')[0]).join(' และ ')}`
		: '';

	return {
		dominant: dominantElement,
		missing: missingElements,
		balance: balance + missingText,
		weakness: elementInfo.negative,
		advice: elementInfo.advice
	};
}

export function interpretBazi(bazi: BaziPreview): BaziInterpretation {
	const elementCounts = countElements(bazi);
	const animalCounts = countAnimals(bazi);

	const elementInfo = generateElementInterpretation(elementCounts);

	// Generate animal insights
	const animalInsights: string[] = [];
	Object.entries(animalCounts).forEach(([animal, count]) => {
		const thaiName = animalTranslations[animal];
		const meanings = animalMeanings[animal];

		const insight = generateAnimalInsight(animal, count);

		if (insight) {
			animalInsights.push(insight);
		}
	});

	// Generate overview
	const dayMaster = bazi.dayMaster;
	const overview = `คุณเป็นคนที่เกิดวัน${dayMaster} ${elementInfo.balance}`;

	// Generate personality from animals
	const personality = animalInsights.length > 0 
		? animalInsights.join('\n\n') 
		: 'คุณมีความสมดุลของสัตว์ทั้ง 4 ทิศ - ปรับตัวได้ดีในหลายสถานการณ์';

	// Generate weaknesses from element imbalance
	const weaknesses: string[] = [];
	if (elementInfo.weakness) {
		weaknesses.push(elementInfo.weakness);
	}
	if (elementInfo.missing.length > 0) {
		const elementThai: Record<string, string> = {
			Wood: 'ความคิดสร้างสรรค์',
			Fire: 'Passion',
			Earth: 'ความมั่นคง',
			Metal: 'หลักการ',
			Water: 'การปรับตัว'
		};
		elementInfo.missing.forEach(el => {
			weaknesses.push(`ขาด${elementThai[el]}`);
		});
	}

	return {
		overview,
		personality,
		strengths: bazi.personality.slice(0, 3),
		weaknesses,
		career: `เหมาะกับงานที่ใช้${elementInfo.dominant === 'Wood' ? 'ความคิดสร้างสรรค์' : elementInfo.dominant === 'Fire' ? 'ความเป็นผู้นำ' : elementInfo.dominant === 'Earth' ? 'ความมั่นคง' : elementInfo.dominant === 'Metal' ? 'หลักการ' : 'การเจรจา'} - ${elementInfo.advice.toLowerCase()}`,
		relationships: 'คุณเป็นคนในความสัมพันธ์แบบ... (ต้องวิเคราะห์เพิ่ม)',
		health: `ควรดูแลสุขภาพส่วนที่${elementInfo.dominant === 'Wood' ? 'ตับและตา' : elementInfo.dominant === 'Fire' ? 'หัวใจและเลือด' : elementInfo.dominant === 'Earth' ? 'กระเพาะและม้าม' : elementInfo.dominant === 'Metal' ? 'ปอดและผิวหนัง' : 'ไตและหู'}`,
		elementBalance: elementInfo.balance,
		animalInsights
	};
}
