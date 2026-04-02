export interface RashiInfo {
	name: string;
	symbol: string;
	thaiName: string;
	keywords: string;
	description: string;
}

export interface NakshatraInfo {
	name: string;
	thaiName: string;
	keywords: string;
	description: string;
	karmaNote: string;
}

export interface AscendantInfo {
	name: string;
	symbol: string;
	thaiName: string;
	keywords: string;
	description: string;
}

export const RASHIS: Record<string, RashiInfo> = {
	Mesha: {
		name: 'Mesha',
		symbol: '♈',
		thaiName: 'เมษ',
		keywords: 'ผู้นำ กล้าหาญ',
		description: 'คุณมีจิตใจที่เข้มแข็ง กล้าได้กล้าเสีย เป็นผู้นำโดยธรรมชาติ'
	},
	Vrishabha: {
		name: 'Vrishabha',
		symbol: '♉',
		thaiName: 'พฤษภ',
		keywords: 'มั่นคง อดทน',
		description: 'คุณมีความมั่นคง อดทนสูง รักความสวยงามและความสะดวกสบาย'
	},
	Mithuna: {
		name: 'Mithuna',
		symbol: '♊',
		thaiName: 'เมถุน',
		keywords: 'สื่อสารดี ฉลาด',
		description: 'คุณมีทักษะการสื่อสารดี ฉลาดหลักแหลม เข้าสังคมเก่ง'
	},
	Karkata: {
		name: 'Karkata',
		symbol: '♋',
		thaiName: 'กรกฎ',
		keywords: 'ใส่ใจครอบครัว',
		description: 'คุณใส่ใจครอบครัวและคนใกล้ชิด มีสัญชาตญาณดี'
	},
	Simha: {
		name: 'Simha',
		symbol: '♌',
		thaiName: 'สิงห์',
		keywords: 'ความเป็นผู้นำ บารมี',
		description:
			'คุณมีจิตใจที่เข้มแข็ง ความเป็นผู้นำโดยธรรมชาติ รักเกียรติรักศักดิ์ศรี มีบารมีดึงดูดคนอื่น มักได้รับความเคารพจากผู้คน แต่อาจมีอัตตาสูงบ้าง'
	},
	Kanya: {
		name: 'Kanya',
		symbol: '♍',
		thaiName: 'กันย์',
		keywords: 'วิเคราะห์ดี ละเอียด',
		description: 'คุณมีทักษะการวิเคราะห์ดี ละเอียดรอบคอบ ชอบช่วยเหลือ'
	},
	Tula: {
		name: 'Tula',
		symbol: '♎',
		thaiName: 'ตุลย์',
		keywords: 'ดุลยภาพ เสน่ห์',
		description: 'คุณรักความยุติธรรม มีเสน่ห์ เข้าสังคมดี'
	},
	Vrishchika: {
		name: 'Vrishchika',
		symbol: '♏',
		thaiName: 'พิจิก',
		keywords: 'ลึกลับ มีพลัง',
		description: 'คุณมีพลังลึกลับ ซ่อนเร้น มีสัญชาตญาณแหลมคม'
	},
	Dhanu: {
		name: 'Dhanu',
		symbol: '♐',
		thaiName: 'ธนู',
		keywords: 'อิสระ ปรัชญา',
		description: 'คุณรักอิสระ ชอบเรียนรู้สิ่งใหม่ๆ มีจิตวิญญาณแห่งการค้นหาความจริง'
	},
	Makara: {
		name: 'Makara',
		symbol: '♑',
		thaiName: 'มังกร',
		keywords: 'มุ่งมั่น สำเร็จ',
		description: 'คุณมีความมุ่งมั่นสูง รับผิดชอบดี มุ่งสู่ความสำเร็จ'
	},
	Kumbha: {
		name: 'Kumbha',
		symbol: '♒',
		thaiName: 'กุมภ์',
		keywords: 'นวัตกรรม แตกต่าง',
		description: 'คุณมีความคิดสร้างสรรค์ นวัตกรรม รักความแตกต่าง'
	},
	Meena: {
		name: 'Meena',
		symbol: '♓',
		thaiName: 'มีน',
		keywords: 'จิตวิญญาณ เมตตา',
		description: 'คุณมีจิตวิญญาณสูง เมตตา กรุณา จินตนาการกว้างไกล'
	}
};

export const NAKSHATRAS: Record<string, NakshatraInfo> = {
	Ashwini: {
		name: 'Ashwini',
		thaiName: 'อัศวินี',
		keywords: 'รักษา เร็ว ว่องไว',
		description: 'นักษัตรแห่งการรักษา คุณมีความว่องไว รวดเร็ว มีพลังรักษา',
		karmaNote: 'คุณอาจเคยเป็นผู้รักษาหรือหมอในชาติก่อน'
	},
	Bharani: {
		name: 'Bharani',
		thaiName: 'ภรณี',
		keywords: 'สร้างสรรค์ เปลี่ยนแปลง',
		description: 'นักษัตรแห่งการสร้างสรรค์และการเปลี่ยนแปลง',
		karmaNote: 'คุณมีพลังสร้างสรรค์จากชาติก่อน'
	},
	Krittika: {
		name: 'Krittika',
		thaiName: 'กฤติกา',
		keywords: 'ตัดสินใจ เด็ดขาด',
		description: 'นักษัตรแห่งการตัดสินใจ คุณมีความเด็ดขาด ชัดเจน',
		karmaNote: 'คุณเคยเป็นผู้ตัดสินหรือผู้นำในชาติก่อน'
	},
	Rohini: {
		name: 'Rohini',
		thaiName: 'โรหิณี',
		keywords: 'เสน่ห์ ศิลปะ',
		description: 'นักษัตรแห่งเสน่ห์และศิลปะ คุณมีความงามในตัวเอง',
		karmaNote: 'คุณอาจเคยทำงานด้านศิลปะหรือความงามในชาติก่อน'
	},
	Mrigashira: {
		name: 'Mrigashira',
		thaiName: 'มฤคศิระ',
		keywords: 'ค้นหา สงสัย',
		description: 'นักษัตรแห่งการค้นหา คุณมีความอยากรู้อยากเห็น',
		karmaNote: 'คุณเป็นนักค้นหาความจริงมาหลายชาติ'
	},
	Ardra: {
		name: 'Ardra',
		thaiName: 'อารทรา',
		keywords: 'ทำลาย สร้างใหม่',
		description: 'นักษัตรแห่งการเปลี่ยนแปลงรุนแรง',
		karmaNote: 'คุณผ่านการเปลี่ยนแปลงใหญ่ในชาติก่อน'
	},
	Punarvasu: {
		name: 'Punarvasu',
		thaiName: 'ปุนรวสุ',
		keywords: 'ฟื้นฟู กลับมา',
		description: 'นักษัตรแห่งการฟื้นฟู คุณมีความยืดหยุ่น',
		karmaNote: 'คุณมีพลังฟื้นฟูจากบุญเก่า'
	},
	Pushya: {
		name: 'Pushya',
		thaiName: 'ปุษยะ',
		keywords: 'เลี้ยงดู อุดมสมบูรณ์',
		description: 'นักษัตรแห่งการเลี้ยงดู คุณมีความอุดมสมบูรณ์',
		karmaNote: 'คุณเคยเป็นผู้ให้และผู้เลี้ยงดูในชาติก่อน'
	},
	Ashlesha: {
		name: 'Ashlesha',
		thaiName: 'อัศเลษา',
		keywords: 'ลึกลับ ซ่อนเร้น',
		description: 'นักษัตรแห่งความลึกลับ คุณมีพลังซ่อนเร้น',
		karmaNote: 'คุณมีพลังลึกลับจากชาติก่อน'
	},
	Magha: {
		name: 'Magha',
		thaiName: 'มฆะ',
		keywords: 'ราชวงศ์ บารมี บรรพบุรุษ',
		description:
			'นักษัตรแห่งพระราชบัลลังก์ คุณมีพลังจากบรรพบุรุษหนุนนำ มีวาสนาดี เหมาะกับตำแหน่งผู้นำหรือผู้บังคับบัญชา มีพลังในการปกครอง แต่ต้องระวังความถือตัว',
		karmaNote: 'คุณอาจเคยเกิดในตระกูลสูง หรือมีตำแหน่งอำนาจ มาชาตินี้ยังมีวาสนาเดิมติดตามมา'
	},
	'Purva Phalguni': {
		name: 'Purva Phalguni',
		thaiName: 'บูรพผลคุณี',
		keywords: 'ความสุข สุนทรีย์',
		description: 'นักษัตรแห่งความสุข คุณรักความสวยงาม',
		karmaNote: 'คุณเคยใช้ชีวิตอย่างสุนทรีย์ในชาติก่อน'
	},
	'Uttara Phalguni': {
		name: 'Uttara Phalguni',
		thaiName: 'อุตตรผลคุณี',
		keywords: 'ให้ทาน ช่วยเหลือ',
		description: 'นักษัตรแห่งการให้ คุณมีใจบุญ',
		karmaNote: 'คุณเคยเป็นผู้ให้ทานใหญ่ในชาติก่อน'
	},
	Hasta: {
		name: 'Hasta',
		thaiName: 'หัสตะ',
		keywords: 'ทักษะ มือช่าง',
		description: 'นักษัตรแห่งทักษะ คุณมีความสามารถด้วยมือ',
		karmaNote: 'คุณเคยเป็นช่างหรือศิลปินในชาติก่อน'
	},
	Chitra: {
		name: 'Chitra',
		thaiName: 'จิตระ',
		keywords: 'สวยงาม สร้างสรรค์',
		description: 'นักษัตรแห่งความงาม คุณมีสายตาทางศิลปะ',
		karmaNote: 'คุณเคยสร้างงานงามในชาติก่อน'
	},
	Swati: {
		name: 'Swati',
		thaiName: 'สวาติ',
		keywords: 'อิสระ ค้าขาย',
		description: 'นักษัตรแห่งอิสระ คุณรักความเป็นอิสระ',
		karmaNote: 'คุณเคยเป็นพ่อค้าหรือนักเดินทางในชาติก่อน'
	},
	Vishakha: {
		name: 'Vishakha',
		thaiName: 'วิสาขา',
		keywords: 'เป้าหมาย มุ่งมั่น',
		description: 'นักษัตรแห่งเป้าหมาย คุณมีความมุ่งมั่น',
		karmaNote: 'คุณเคยเป็นผู้บรรลุเป้าหมายใหญ่ในชาติก่อน'
	},
	Anuradha: {
		name: 'Anuradha',
		thaiName: 'อนุราธะ',
		keywords: 'ภักดี มิตรภาพ',
		description: 'นักษัตรแห่งภักดี คุณมีมิตรภาพที่ดี',
		karmaNote: 'คุณมีมิตรที่ดีจากชาติก่อน'
	},
	Jyeshtha: {
		name: 'Jyeshtha',
		thaiName: 'เชษฐะ',
		keywords: 'ปกป้อง ใหญ่โต',
		description: 'นักษัตรแห่งการปกป้อง คุณมีความรับผิดชอบ',
		karmaNote: 'คุณเคยเป็นผู้ปกป้องในชาติก่อน'
	},
	Mula: {
		name: 'Mula',
		thaiName: 'มูละ',
		keywords: 'รากฐาน ลึกซึ้ง',
		description: 'นักษัตรแห่งรากฐาน คุณค้นหาความจริงลึกซึ้ง',
		karmaNote: 'คุณเคยเป็นผู้ค้นหารากฐานความจริงในชาติก่อน'
	},
	'Purva Ashadha': {
		name: 'Purva Ashadha',
		thaiName: 'บูรพาษาฒะ',
		keywords: 'ไม่มีใครชนะ',
		description: 'นักษัตรแห่งชัยชนะ คุณไม่ยอมแพ้',
		karmaNote: 'คุณเคยเป็นผู้ไม่แพ้ในชาติก่อน'
	},
	'Uttara Ashadha': {
		name: 'Uttara Ashadha',
		thaiName: 'อุตตราษาฒะ',
		keywords: 'ชัยชนะ สุดท้าย',
		description: 'นักษัตรแห่งชัยชนะสุดท้าย คุณสำเร็จในที่สุด',
		karmaNote: 'คุณเคยเป็นผู้ชนะในชาติก่อน'
	},
	Shravana: {
		name: 'Shravana',
		thaiName: 'ศรวณะ',
		keywords: 'เรียนรู้ ฟัง',
		description: 'นักษัตรแห่งการเรียนรู้ คุณรักความรู้',
		karmaNote: 'คุณเคยเป็นนักเรียนรู้ในชาติก่อน'
	},
	Dhanishta: {
		name: 'Dhanishta',
		thaiName: 'ธนิษฐะ',
		keywords: 'ความมั่งคั่ง',
		description: 'นักษัตรแห่งความมั่งคั่ง คุณมีความอุดมสมบูรณ์',
		karmaNote: 'คุณเคยมีทรัพย์มากในชาติก่อน'
	},
	Shatabhisha: {
		name: 'Shatabhisha',
		thaiName: 'ศตภิษัช',
		keywords: 'รักษา ลึกลับ',
		description: 'นักษัตรแห่งการรักษา คุณมีพลังลึกลับ',
		karmaNote: 'คุณเคยเป็นผู้รักษาหรือหมอในชาติก่อน'
	},
	'Purva Bhadrapada': {
		name: 'Purva Bhadrapada',
		thaiName: 'บูรพภัทรบท',
		keywords: 'เปลี่ยนแปลง รุนแรง',
		description: 'นักษัตรแห่งการเปลี่ยนแปลงรุนแรง',
		karmaNote: 'คุณผ่านการเปลี่ยนแปลงใหญ่ในชาติก่อน'
	},
	'Uttara Bhadrapada': {
		name: 'Uttara Bhadrapada',
		thaiName: 'อุตตรภัทรบท',
		keywords: 'คุ้มครอง ศักดิ์สิทธิ์',
		description: 'นักษัตรแห่งการคุ้มครอง คุณมีพลังศักดิ์สิทธิ์',
		karmaNote: 'คุณเคยเป็นผู้คุ้มครองธรรมในชาติก่อน'
	},
	Revati: {
		name: 'Revati',
		thaiName: 'เรวดี',
		keywords: 'อุดมสมบูรณ์ สุดท้าย',
		description: 'นักษัตรแห่งความอุดมสมบูรณ์สุดท้าย คุณมีความสมบูรณ์',
		karmaNote: 'คุณเคยเป็นผู้ให้ในชาติก่อน'
	}
};

export const ASCENDANTS: Record<string, AscendantInfo> = {
	Mesha: {
		name: 'Mesha',
		symbol: '♈',
		thaiName: 'เมษ',
		keywords: 'ร่างกายแข็งแรง กล้าได้กล้าเสีย',
		description: 'คุณมีร่างกายแข็งแรง กล้าได้กล้าเสีย'
	},
	Vrishabha: {
		name: 'Vrishabha',
		symbol: '♉',
		thaiName: 'พฤษภ',
		keywords: 'มั่นคง รักสวยรักงาม',
		description: 'คุณมีความมั่นคง รักความสวยงาม'
	},
	Mithuna: {
		name: 'Mithuna',
		symbol: '♊',
		thaiName: 'เมถุน',
		keywords: 'พูดเก่ง เข้าสังคมดี',
		description: 'คุณพูดเก่ง เข้าสังคมดี'
	},
	Karkata: {
		name: 'Karkata',
		symbol: '♋',
		thaiName: 'กรกฎ',
		keywords: 'ใส่ใจบ้าน ครอบครัว',
		description: 'คุณใส่ใจบ้านและครอบครัว'
	},
	Simha: {
		name: 'Simha',
		symbol: '♌',
		thaiName: 'สิงห์',
		keywords: 'ความเป็นผู้นำ ภูมิใจตน',
		description: 'คุณมีความเป็นผู้นำ ภูมิใจในตัวเอง'
	},
	Kanya: {
		name: 'Kanya',
		symbol: '♍',
		thaiName: 'กันย์',
		keywords: 'วิเคราะห์ วิพากษ์',
		description: 'คุณมีทักษะการวิเคราะห์ วิพากษ์วิจารณ์'
	},
	Tula: {
		name: 'Tula',
		symbol: '♎',
		thaiName: 'ตุลย์',
		keywords: 'ดุลยภาพ ความสัมพันธ์',
		description: 'คุณรักดุลยภาพและความสัมพันธ์'
	},
	Vrishchika: {
		name: 'Vrishchika',
		symbol: '♏',
		thaiName: 'พิจิก',
		keywords: 'ลึกลับ เปลี่ยนแปลง',
		description: 'คุณมีความลึกลับ ชอบการเปลี่ยนแปลง'
	},
	Dhanu: {
		name: 'Dhanu',
		symbol: '♐',
		thaiName: 'ธนู',
		keywords: 'อิสระ ปรัชญา ศาสนา',
		description:
			'คุณเป็นคนรักอิสระ ชอบเรียนรู้สิ่งใหม่ๆ มีจิตวิญญาณแห่งการค้นหาความจริง อาจสนใจปรัชญา ศาสนา หรือการเดินทางไกล เป็นคนตรงไปตรงมา Optimistic'
	},
	Makara: {
		name: 'Makara',
		symbol: '♑',
		thaiName: 'มังกร',
		keywords: 'มุ่งมั่น รับผิดชอบสูง',
		description: 'คุณมีความมุ่งมั่น รับผิดชอบสูง'
	},
	Kumbha: {
		name: 'Kumbha',
		symbol: '♒',
		thaiName: 'กุมภ์',
		keywords: 'นวัตกรรม เพื่อสังคม',
		description: 'คุณมีนวัตกรรม ทำเพื่อสังคม'
	},
	Meena: {
		name: 'Meena',
		symbol: '♓',
		thaiName: 'มีน',
		keywords: 'จิตวิญญาณ เมตตา',
		description: 'คุณมีจิตวิญญาณสูง เมตตา กรุณา'
	}
};
