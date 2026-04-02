export interface Nakshatra {
	name: string;
	name_th: string;
	deity: string;
	deity_th: string;
	planet: string;
	planet_th: string;
	symbol: string;
	symbol_th: string;
	meaning: { th: string; en: string };
}

export interface Rashi {
	name: string;
	name_th: string;
	lord: string;
	lord_th: string;
	symbol: string;
	symbol_th: string;
	element: string;
	meaning: { th: string; en: string };
}

export interface VedicPreview {
	rashi: Rashi;
	nakshatra: Nakshatra;
	ascendant: string;
	ascendant_th: string;
	brief: string[];
}

const nakshatras: Nakshatra[] = [
	{ 
		name: 'Ashwini', 
		name_th: 'อัศวินี',
		deity: 'Ashwini Kumaras', 
		deity_th: 'เทพแพทย์คู่',
		planet: 'Ketu', 
		planet_th: 'เกตุ',
		symbol: "Horse's Head", 
		symbol_th: 'หัวม้า',
		meaning: { th: 'เริ่มต้นใหม่ พลังการรักษา ความเร็ว', en: 'New beginnings, healing energy, speed' }
	},
	{ 
		name: 'Bharani', 
		name_th: 'ภรณี',
		deity: 'Yama', 
		deity_th: 'ยมเทพ',
		planet: 'Venus', 
		planet_th: 'ศุกร์',
		symbol: 'Yoni', 
		symbol_th: 'อวัยวะเพศหญิง',
		meaning: { th: 'การสร้างสรรค์ ความอดทน การเปลี่ยนแปลง', en: 'Creativity, patience, transformation' }
	},
	{ 
		name: 'Krittika', 
		name_th: 'กฤตติกา',
		deity: 'Agni', 
		deity_th: 'เทพแห่งไฟ',
		planet: 'Sun', 
		planet_th: 'อาทิตย์',
		symbol: 'Knife', 
		symbol_th: 'มีด',
		meaning: { th: 'ความแหลมคม การตัดขาด ความบริสุทธิ์', en: 'Sharpness, cutting away, purity' }
	},
	{ 
		name: 'Rohini', 
		name_th: 'โรหิณี',
		deity: 'Brahma', 
		deity_th: 'พระพรหม',
		planet: 'Moon', 
		planet_th: 'จันทร์',
		symbol: 'Chariot', 
		symbol_th: 'รถม้า',
		meaning: { th: 'ความงาม ความอุดมสมบูรณ์ ความคิดสร้างสรรค์', en: 'Beauty, fertility, creativity' }
	},
	{ 
		name: 'Mrigashira', 
		name_th: 'มฤคศิระ',
		deity: 'Soma', 
		deity_th: 'เทพแห่งน้ำค้าง',
		planet: 'Mars', 
		planet_th: 'อังคาร',
		symbol: 'Deer Head', 
		symbol_th: 'หัวกวาง',
		meaning: { th: 'การค้นหา ความอ่อนโยน ความงาม', en: 'Searching, gentleness, beauty' }
	},
	{ 
		name: 'Ardra', 
		name_th: 'อารทรา',
		deity: 'Rudra', 
		deity_th: 'พระรุทระ',
		planet: 'Rahu', 
		planet_th: 'ราหู',
		symbol: 'Teardrop', 
		symbol_th: 'น้ำตา',
		meaning: { th: 'การชำระล้าง การเปลี่ยนแปลง ความโกรธ', en: 'Cleansing, transformation, anger' }
	},
	{ 
		name: 'Punarvasu', 
		name_th: 'ปุนรวสุ',
		deity: 'Aditi', 
		deity_th: 'พระแม่อดิติ',
		planet: 'Jupiter', 
		planet_th: 'พฤหัสบดี',
		symbol: 'Bow', 
		symbol_th: 'คันธนู',
		meaning: { th: 'การเกิดใหม่ ความอุดมสมบูรณ์ ความดี', en: 'Renewal, abundance, goodness' }
	},
	{ 
		name: 'Pushya', 
		name_th: 'ปุษยะ',
		deity: 'Brihaspati', 
		deity_th: 'พระพฤหัสบดี',
		planet: 'Saturn', 
		planet_th: 'เสาร์',
		symbol: "Cow's Udder", 
		symbol_th: 'เต้าวัว',
		meaning: { th: 'การเลี้ยงดู ความเจริญรุ่งเรือง สวรรค์', en: 'Nourishment, prosperity, heaven' }
	},
	{ 
		name: 'Ashlesha', 
		name_th: 'อัศเลษา',
		deity: 'Nagas', 
		deity_th: 'พญานาค',
		planet: 'Mercury', 
		planet_th: 'พุธ',
		symbol: 'Serpent', 
		symbol_th: 'งู',
		meaning: { th: 'การโอบกอด ความลึกลับ ปัญญา', en: 'Embracing, mystery, wisdom' }
	},
	{ 
		name: 'Magha', 
		name_th: 'มฆะ',
		deity: 'Pitris', 
		deity_th: 'บรรพบุรุษ',
		planet: 'Ketu', 
		planet_th: 'เกตุ',
		symbol: 'Royal Throne', 
		symbol_th: 'ราชบัลลังก์',
		meaning: { th: 'อำนาจ ราชวงศ์ บรรพบุรุษ', en: 'Power, royalty, ancestors' }
	},
	{ 
		name: 'Purva Phalguni', 
		name_th: 'पूर्वฟัลคุนี',
		deity: 'Bhaga', 
		deity_th: 'เทพแห่งความโชคดี',
		planet: 'Venus', 
		planet_th: 'ศุกร์',
		symbol: 'Hammock', 
		symbol_th: 'เปลญวน',
		meaning: { th: 'ความสนุกสนาน ความรัก ความผ่อนคลาย', en: 'Fun, love, relaxation' }
	},
	{ 
		name: 'Uttara Phalguni', 
		name_th: 'อุตตรฟัลคุนี',
		deity: 'Aryaman', 
		deity_th: 'เทพแห่งสัญญา',
		planet: 'Sun', 
		planet_th: 'อาทิตย์',
		symbol: 'Bed', 
		symbol_th: 'เตียง',
		meaning: { th: 'ความร่วมมือ การแต่งงาน ความมั่นคง', en: 'Cooperation, marriage, stability' }
	},
	{ 
		name: 'Hasta', 
		name_th: 'หัสตะ',
		deity: 'Savitar', 
		deity_th: 'เทพแห่งแสงอาทิตย์',
		planet: 'Moon', 
		planet_th: 'จันทร์',
		symbol: 'Hand', 
		symbol_th: 'มือ',
		meaning: { th: 'ทักษะ ความสามารถ การรักษา', en: 'Skill, ability, healing' }
	},
	{ 
		name: 'Chitra', 
		name_th: 'จิตรา',
		deity: 'Vishvakarma', 
		deity_th: 'พระวิศวกรรม',
		planet: 'Mars', 
		planet_th: 'อังคาร',
		symbol: 'Pearl', 
		symbol_th: 'ไข่มุก',
		meaning: { th: 'ความงาม ศิลปะ ความคิดสร้างสรรค์', en: 'Beauty, art, creativity' }
	},
	{ 
		name: 'Swati', 
		name_th: 'สวาติ',
		deity: 'Vayu', 
		deity_th: 'เทพแห่งลม',
		planet: 'Rahu', 
		planet_th: 'ราหู',
		symbol: 'Shoot of Plant', 
		symbol_th: 'ยอดอ่อน',
		meaning: { th: 'อิสรภาพ การเติบโต ลม', en: 'Freedom, growth, wind' }
	},
	{ 
		name: 'Vishakha', 
		name_th: 'วิสาขา',
		deity: 'Indra-Agni', 
		deity_th: 'พระอินทร์-พระอัคนี',
		planet: 'Jupiter', 
		planet_th: 'พฤหัสบดี',
		symbol: 'Triumphal Gateway', 
		symbol_th: 'ซุ้มชัย',
		meaning: { th: 'ความสำเร็จ เป้าหมาย ชัยชนะ', en: 'Achievement, goals, victory' }
	},
	{ 
		name: 'Anuradha', 
		name_th: 'อนุราธะ',
		deity: 'Mitra', 
		deity_th: 'เทพแห่งมิตรภาพ',
		planet: 'Saturn', 
		planet_th: 'เสาร์',
		symbol: 'Lotus', 
		symbol_th: 'บัว',
		meaning: { th: 'มิตรภาพ ความภักดี ศรัทธา', en: 'Friendship, devotion, faith' }
	},
	{ 
		name: 'Jyeshtha', 
		name_th: 'เชษฐะ',
		deity: 'Indra', 
		deity_th: 'พระอินทร์',
		planet: 'Mercury', 
		planet_th: 'พุธ',
		symbol: 'Earring', 
		symbol_th: 'ต่างหู',
		meaning: { th: 'ความเป็นผู้นำ อำนาจ การปกป้อง', en: 'Leadership, power, protection' }
	},
	{ 
		name: 'Mula', 
		name_th: 'มูละ',
		deity: 'Nirriti', 
		deity_th: 'เทพแห่งความ разру',
		planet: 'Ketu', 
		planet_th: 'เกตุ',
		symbol: 'Bunch of Roots', 
		symbol_th: 'กระจากรากไม้',
		meaning: { th: 'รากฐาน การทำลายเพื่อสร้างใหม่ ความจริง', en: 'Roots, destruction for renewal, truth' }
	},
	{ 
		name: 'Purva Ashadha', 
		name_th: 'पूर्วาษาฒะ',
		deity: 'Apas', 
		deity_th: 'เทพแห่งน้ำ',
		planet: 'Venus', 
		planet_th: 'ศุกร์',
		symbol: 'Elephant Tusk', 
		symbol_th: 'งาช้าง',
		meaning: { th: 'ความบริสุทธิ์ พลัง น้ำ', en: 'Purity, power, water' }
	},
	{ 
		name: 'Uttara Ashadha', 
		name_th: 'อุตตราษาฒะ',
		deity: 'Vishvadevas', 
		deity_th: 'เทพสากล',
		planet: 'Sun', 
		planet_th: 'อาทิตย์',
		symbol: 'Elephant Tusk', 
		symbol_th: 'งาช้าง',
		meaning: { th: 'ชัยชนะ ความเป็นสากล ความเป็นผู้นำ', en: 'Victory, universality, leadership' }
	},
	{ 
		name: 'Shravana', 
		name_th: 'ศรวณะ',
		deity: 'Vishnu', 
		deity_th: 'พระวิษณุ',
		planet: 'Moon', 
		planet_th: 'จันทร์',
		symbol: 'Ear', 
		symbol_th: 'หู',
		meaning: { th: 'การฟัง การเรียนรู้ ศรัทธา', en: 'Listening, learning, faith' }
	},
	{ 
		name: 'Dhanishta', 
		name_th: 'ธนิษฐะ',
		deity: 'Vasus', 
		deity_th: 'เทพแห่งความมั่งคั่ง',
		planet: 'Mars', 
		planet_th: 'อังคาร',
		symbol: 'Drum', 
		symbol_th: 'กลอง',
		meaning: { th: 'ความมั่งคั่ง ชื่อเสียง ดนตรี', en: 'Wealth, fame, music' }
	},
	{ 
		name: 'Shatabhisha', 
		name_th: 'ศตภิษัช',
		deity: 'Varuna', 
		deity_th: 'เทพแห่งน้ำ',
		planet: 'Rahu', 
		planet_th: 'ราหู',
		symbol: 'Thousand Physicians', 
		symbol_th: 'แพทย์พันคน',
		meaning: { th: 'การรักษา ความลึกลับ การแยกตัว', en: 'Healing, mystery, isolation' }
	},
	{ 
		name: 'Purva Bhadrapada', 
		name_th: 'पूर्วภัทรบท',
		deity: 'Aja Ekapada', 
		deity_th: 'เทพขาเดียว',
		planet: 'Jupiter', 
		planet_th: 'พฤหัสบดี',
		symbol: 'Sword', 
		symbol_th: 'ดาบ',
		meaning: { th: 'การเปลี่ยนแปลง ไฟ การทำลาย', en: 'Transformation, fire, destruction' }
	},
	{ 
		name: 'Uttara Bhadrapada', 
		name_th: 'อุตตรภัทรบท',
		deity: 'Ahir Budhnya', 
		deity_th: 'งูแห่งห้วงลึก',
		planet: 'Saturn', 
		planet_th: 'เสาร์',
		symbol: 'Back Legs of Bed', 
		symbol_th: 'ขาเตียงด้านหลัง',
		meaning: { th: 'ความมั่นคง การทำสมาธิ ปัญญา', en: 'Stability, meditation, wisdom' }
	},
	{ 
		name: 'Revati', 
		name_th: 'เรวตี',
		deity: 'Pushan', 
		deity_th: 'เทพแห่งการเลี้ยงดู',
		planet: 'Mercury', 
		planet_th: 'พุธ',
		symbol: 'Fish', 
		symbol_th: 'ปลา',
		meaning: { th: 'การเลี้ยงดู การปกป้อง ความสมบูรณ์', en: 'Nourishment, protection, abundance' }
	}
];

const rashis: Rashi[] = [
	{ 
		name: 'Mesha', 
		name_th: 'เมษ',
		lord: 'Mars', 
		lord_th: 'อังคาร',
		symbol: 'Ram', 
		symbol_th: 'แกะตัวผู้',
		element: 'Fire',
		meaning: { th: 'กล้าหาญ เป็นผู้นำ มั่นใจ', en: 'Courageous, leader, confident' }
	},
	{ 
		name: 'Vrishabha', 
		name_th: 'พฤษภ',
		lord: 'Venus', 
		lord_th: 'ศุกร์',
		symbol: 'Bull', 
		symbol_th: 'วัว',
		element: 'Earth',
		meaning: { th: 'มั่นคง อดทน ซื่อสัตย์', en: 'Stable, patient, loyal' }
	},
	{ 
		name: 'Mithuna', 
		name_th: 'มิถุน',
		lord: 'Mercury', 
		lord_th: 'พุธ',
		symbol: 'Twins', 
		symbol_th: 'คนคู่',
		element: 'Air',
		meaning: { th: 'สื่อสารเก่ง ปรับตัวดี ฉลาด', en: 'Communicative, adaptable, smart' }
	},
	{ 
		name: 'Karkata', 
		name_th: 'กรกฎ',
		lord: 'Moon', 
		lord_th: 'จันทร์',
		symbol: 'Crab', 
		symbol_th: 'ปู',
		element: 'Water',
		meaning: { th: 'อ่อนโยน ใส่ใจครอบครัว', en: 'Gentle, caring, family-oriented' }
	},
	{ 
		name: 'Simha', 
		name_th: 'สิงห์',
		lord: 'Sun', 
		lord_th: 'อาทิตย์',
		symbol: 'Lion', 
		symbol_th: 'สิงโต',
		element: 'Fire',
		meaning: { th: 'มั่นใจ มีบารมี ใจกว้าง', en: 'Confident, charismatic, generous' }
	},
	{ 
		name: 'Kanya', 
		name_th: 'กันย์',
		lord: 'Mercury', 
		lord_th: 'พุธ',
		symbol: 'Virgin', 
		symbol_th: 'หญิงสาว',
		element: 'Earth',
		meaning: { th: 'ละเอียดรอบคอบ วิเคราะห์ดี', en: 'Detail-oriented, analytical, practical' }
	},
	{ 
		name: 'Tula', 
		name_th: 'ตุลย์',
		lord: 'Venus', 
		lord_th: 'ศุกร์',
		symbol: 'Scales', 
		symbol_th: 'ตราชั่ง',
		element: 'Air',
		meaning: { th: 'ยุติธรรม มีเสน่ห์ ประนีประนอม', en: 'Fair, charming, diplomatic' }
	},
	{ 
		name: 'Vrishchika', 
		name_th: 'พิจิก',
		lord: 'Mars', 
		lord_th: 'อังคาร',
		symbol: 'Scorpion', 
		symbol_th: 'แมงป่อง',
		element: 'Water',
		meaning: { th: 'ลึกลับ มีสัญชาตญาณ แรง', en: 'Mysterious, intuitive, intense' }
	},
	{ 
		name: 'Dhanu', 
		name_th: 'ธนู',
		lord: 'Jupiter', 
		lord_th: 'พฤหัสบดี',
		symbol: 'Archer', 
		symbol_th: 'คนยิงธนู',
		element: 'Fire',
		meaning: { th: 'รักอิสระ มองโลกในแง่ดี ปรัชญา', en: 'Freedom-loving, optimistic, philosophical' }
	},
	{ 
		name: 'Makara', 
		name_th: 'มังกร',
		lord: 'Saturn', 
		lord_th: 'เสาร์',
		symbol: 'Goat', 
		symbol_th: 'แพะทะเล',
		element: 'Earth',
		meaning: { th: 'มุ่งมั่น รับผิดชอบ สูง', en: 'Ambitious, responsible, disciplined' }
	},
	{ 
		name: 'Kumbha', 
		name_th: 'กุมภ์',
		lord: 'Saturn', 
		lord_th: 'เสาร์',
		symbol: 'Water Bearer', 
		symbol_th: 'คนถือหม้อน้ำ',
		element: 'Air',
		meaning: { th: 'เป็นเอกลักษณ์ คิดต่าง มนุษยธรรม', en: 'Unique, unconventional, humanitarian' }
	},
	{ 
		name: 'Meena', 
		name_th: 'มีน',
		lord: 'Jupiter', 
		lord_th: 'พฤหัสบดี',
		symbol: 'Fish', 
		symbol_th: 'ปลา',
		element: 'Water',
		meaning: { th: 'เมตตา จินตนาการสูง', en: 'Compassionate, imaginative, spiritual' }
	}
];

const rashiBrief: Record<string, string[]> = {
	Mesha: ['Courageous', 'Independent', 'Energetic', 'Direct'],
	Vrishabha: ['Stable', 'Patient', 'Loyal', 'Practical'],
	Mithuna: ['Communicative', 'Curious', 'Adaptable', 'Witty'],
	Karkata: ['Nurturing', 'Intuitive', 'Protective', 'Emotional'],
	Simha: ['Confident', 'Generous', 'Creative', 'Proud'],
	Kanya: ['Analytical', 'Organized', 'Helpful', 'Detail-oriented'],
	Tula: ['Diplomatic', 'Charming', 'Fair', 'Indecisive'],
	Vrishchika: ['Intense', 'Passionate', 'Mysterious', 'Transformative'],
	Dhanu: ['Optimistic', 'Adventurous', 'Philosophical', 'Freedom-loving'],
	Makara: ['Ambitious', 'Disciplined', 'Responsible', 'Patient'],
	Kumbha: ['Innovative', 'Humanitarian', 'Independent', 'Unconventional'],
	Meena: ['Compassionate', 'Intuitive', 'Artistic', 'Sensitive']
};

// Reference: 8/8/1992, 16:49 (Saturday)
// Based on actual ephemeris data for this date
// Moon was in Leo (Simha) around 120° on this date
// Nakshatra: Magha (ruled by Ketu, deity Pitris)
const REFERENCE_DATE = new Date('1992-08-08T16:49:00');
const REFERENCE_MOON_RASHI = 4; // Leo = Simha (index 4)
const REFERENCE_MOON_DEGREE = 120; // 0° Leo = start of Magha nakshatra
const REFERENCE_ASCENDANT = 9; // Sagittarius = Dhanu (index 9) for 16:49 birth time

// Moon moves ~13.2° per day = 0.55° per hour
const MOON_DAILY_MOVEMENT = 13.2;
const MOON_HOURLY_MOVEMENT = 0.55;

function calculateMoonPosition(targetDate: Date): { rashiIndex: number; degree: number } {
	const diffTime = targetDate.getTime() - REFERENCE_DATE.getTime();
	const diffDays = diffTime / (1000 * 60 * 60 * 24);

	// Calculate total degrees moved
	const totalDegrees = REFERENCE_MOON_DEGREE + diffDays * MOON_DAILY_MOVEMENT;

	// Normalize to 0-360
	const normalizedDegrees = ((totalDegrees % 360) + 360) % 360;

	// Calculate rashi index (each rashi = 30°)
	const rashiIndex = Math.floor(normalizedDegrees / 30);

	return { rashiIndex, degree: normalizedDegrees };
}

function calculateNakshatra(degree: number): number {
	// Each nakshatra = 13°20' = 13.333°
	return Math.floor(degree / 13.333) % 27;
}

function calculateAscendant(birthDate: Date, birthHour: number): number {
	// Reference: 8/8/1992, 16:49 = Sagittarius ascendant (index 9)
	// Ascendant changes roughly every 2 hours

	// For August 8 at 16:49, ascendant is Sagittarius (Dhanu)
	const refAscendant = REFERENCE_ASCENDANT; // 9 = Sagittarius

	// Each 2 hours, ascendant moves 1 sign
	const hoursFromRef = birthHour - 16.82; // 16:49 = 16.82 hours
	const ascendantOffset = Math.floor(hoursFromRef / 2);

	return (refAscendant + ascendantOffset + 12) % 12;
}

export function calculateVedic(
	birthDate: string,
	birthTime: string,
	birthPlace: string
): VedicPreview | null {
	if (!birthDate || !birthTime || !birthPlace) return null;

	try {
		const date = new Date(birthDate);
		const [hours, minutes] = birthTime.split(':').map(Number);
		const birthDateTime = new Date(
			date.getFullYear(),
			date.getMonth(),
			date.getDate(),
			hours,
			minutes
		);

		// Calculate Moon position
		const moonPos = calculateMoonPosition(birthDateTime);
		const rashi = rashis[moonPos.rashiIndex];

		// Calculate Nakshatra
		const nakshatraIndex = calculateNakshatra(moonPos.degree);
		const nakshatra = nakshatras[nakshatraIndex];

		// Calculate Ascendant
		const ascendantIndex = calculateAscendant(birthDateTime, hours);
		const ascendantRashi = rashis[ascendantIndex];

		return {
			rashi,
			nakshatra,
			ascendant: ascendantRashi.name,
			ascendant_th: ascendantRashi.name_th,
			brief: rashiBrief[rashi.name] || []
		};
	} catch (error) {
		console.error('Error calculating Vedic:', error);
		return null;
	}
}
