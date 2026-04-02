<script lang="ts">
	import { calculateBaziPreview } from '$lib/engine/bazi';
	import { interpretBazi } from '$lib/engine/bazi-interpret';
	import { calculateThai } from '$lib/engine/thai';
	import { calculateVedic } from '$lib/engine/vedic';
	import { user } from '$lib/stores/user';
	import { analyzeWithAI, askAI, type AIAnalysisResponse } from '$lib/api/ai-analysis';

	let birthDate = $state('1992-08-08');
	let birthTime = $state('16:49');
	let birthPlace = $state('Bangkok');

	let baziResult = $derived.by(() => {
		return calculateBaziPreview(birthDate, birthTime);
	});

	let baziInterpretation = $derived.by(() => {
		if (baziResult) {
			return interpretBazi(baziResult);
		}
		return null;
	});

	let thaiResult = $derived.by(() => {
		if (baziResult) {
			return calculateThai(baziResult, birthDate, birthTime);
		}
		return null;
	});

	let vedicResult = $derived.by(() => {
		return calculateVedic(birthDate, birthTime, birthPlace);
	});

	// AI Analysis
	let aiAnalysis = $state<AIAnalysisResponse | null>(null);
	let aiLoading = $state(false);
	let aiError = $state<string | null>(null);
	let customQuestion = $state('');

	async function getAIAnalysis() {
		aiLoading = true;
		aiError = null;

		const userInfo = {
			birthDate,
			birthTime,
			birthPlace,
			baziRaw: baziResult,
			thaiRaw: thaiResult,
			vedicRaw: vedicResult
		};

		try {
			const result = await analyzeWithAI(userInfo);
			aiAnalysis = result;
		} catch (error) {
			aiError =
				error instanceof Error ? error.message : 'ไม่สามารถวิเคราะห์ได้ กรุณาลองใหม่อีกครั้ง';
		}

		aiLoading = false;
	}

	async function askAIQuestion() {
		if (!customQuestion.trim()) return;

		aiLoading = true;
		aiError = null;

		const userInfo = {
			birthDate,
			birthTime,
			birthPlace,
			baziRaw: baziResult,
			thaiRaw: thaiResult,
			vedicRaw: vedicResult
		};

		try {
			const answer = await askAI(userInfo, customQuestion);
			if (answer) {
				aiAnalysis = {
					...aiAnalysis,
					summary: answer
				};
			}
		} catch (error) {
			aiError =
				error instanceof Error ? error.message : 'ไม่สามารถตอบคำถามได้ กรุณาลองใหม่อีกครั้ง';
		}

		aiLoading = false;
	}

	// Calculate Life Path Number (Numerology)
	function calculateLifePathNumber(): {
		number: number;
		calculation: string;
		meaning: { th: string; en: string };
	} {
		const date = new Date(birthDate);
		const year = date.getFullYear();
		const month = date.getMonth() + 1;
		const day = date.getDate();

		// Sum all digits
		const sum = year + month + day;
		let total = sum;

		// Reduce to single digit (or master number 11, 22, 33)
		while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
			total = String(total)
				.split('')
				.reduce((a, b) => a + parseInt(b), 0);
		}

		const meanings: Record<number, { th: string; en: string }> = {
			1: {
				th: 'ผู้นำโดยธรรมชาติ เป็นตัวของตัวเองสูง ต้องการประสบความสำเร็จด้วยลำแข้งตัวเอง มีความคิดริเริ่มสร้างสรรค์',
				en: 'Natural leader, highly independent, needs to succeed on own merits. Creative and pioneering spirit.'
			},
			2: {
				th: 'ผู้ประสานงาน อ่อนโยน เข้าใจผู้อื่น ดีplomats ทำงานร่วมกับคนอื่นได้ดี',
				en: 'Peacemaker, gentle, understanding others. Diplomatic and works well with teams.'
			},
			3: {
				th: 'นักสร้างสรรค์ มีจินตนาการ รักศิลปะ การสื่อสาร และความสุข',
				en: 'Creative, imaginative, loves art, communication, and joy. Expressive and optimistic.'
			},
			4: {
				th: 'นักสร้างระบบ มีระเบียบวินัย ทำงานหนัก มั่นคงและเชื่อถือได้',
				en: 'Builder, disciplined, hardworking. Stable and reliable with strong foundations.'
			},
			5: {
				th: 'นักผจญภัย รักอิสระ เปลี่ยนแปลงตลอดเวลา ไม่ชอบความจำเจ',
				en: 'Adventurer, loves freedom, constant change. Dislikes routine and seeks variety.'
			},
			6: {
				th: 'ผู้ดูแลครอบครัว รับผิดชอบ ให้ความสำคัญกับบ้านและความสัมพันธ์',
				en: 'Nurturer, responsible, prioritizes home and relationships. Caring and protective.'
			},
			7: {
				th: 'นักคิดวิเคราะห์ ชอบศึกษา ค้นคว้า หาความจริง มีสัญชาตญาณแรง',
				en: 'Analyst, loves study and research. Seeks truth with strong intuition. Spiritual.'
			},
			8: {
				th: 'นักบริหารธุรกิจ มุ่งมั่นความสำเร็จทางการเงิน มีอำนาจและบารมี',
				en: 'Business leader, driven for financial success. Powerful and authoritative.'
			},
			9: {
				th: 'ผู้ให้เพื่อมนุษยชาติ มีเมตตา ต้องการช่วยเหลือโลกและผู้อื่น',
				en: 'Humanitarian, compassionate, wants to help the world. Selfless and idealistic.'
			},
			11: {
				th: 'ผู้ตื่นรู้ทางจิตวิญญาณ มีลางสังหรณ์แม่นยำ เป็นแรงบันดาลใจให้ผู้อื่น',
				en: 'Spiritual awakener, highly intuitive. Inspires others with vision and insight.'
			},
			22: {
				th: 'ผู้สร้างที่ยิ่งใหญ่ สามารถเปลี่ยนความฝันเป็นความจริงในระดับใหญ่',
				en: 'Master builder, can turn big dreams into reality. Practical idealist.'
			},
			33: {
				th: 'ผู้สอนแห่งจักรวาล รักไร้เงื่อนไข อุทิศตนเพื่อผู้อื่น',
				en: 'Universal teacher, unconditional love. Devoted to serving humanity.'
			}
		};

		return {
			number: total,
			calculation: `${year} + ${month} + ${day} = ${sum} → ${total}`,
			meaning: meanings[total] || { th: '', en: '' }
		};
	}

	const lifePathNumber = $derived(calculateLifePathNumber());

	// Cross-Check Analysis - Pure dynamic from actual calculated data
	function generateCrossCheckAnalysis() {
		if (!baziResult || !thaiResult || !vedicResult) return null;

		const date = new Date(birthDate);
		const dayIndex = date.getDay();

		// Use ONLY actual calculated data - no hardcoded mappings
		const thaiDayName = thaiResult.birthDay.name;
		const thaiDayPersonality = thaiResult.personality; // From thai.ts calculation
		const thaiZodiacAnimal = thaiResult.zodiac.animal;
		const thaiZodiacName = thaiResult.zodiac.name;
		const baziElement = baziResult.element;
		const baziAnimal = baziResult.fourPillars.year.animal;
		const baziPersonality = baziResult.personality; // From bazi calculation
		const vedicRashi = vedicResult.rashi.name;
		const vedicNakshatra = vedicResult.nakshatra.name;
		const vedicAscendant = vedicResult.ascendant;
		const vedicBrief = vedicResult.brief; // From vedic calculation
		const lifePath = lifePathNumber.number;

		// Core personality from ACTUAL data
		const corePersonality = {
			title_th: 'บุคลิกพื้นฐาน / Core Personality',
			title_en: 'The Foundation of You',
			th: `คุณเกิด${thaiDayName} (${thaiDayPersonality}) + ปีนักษัตร${thaiZodiacName} (${baziAnimal}) + ธาตุ${baziElement}`,
			en: `Born on ${thaiDayName} (${thaiDayPersonality}) + Year of ${baziAnimal} + ${baziElement} element.`
		};

		// Element balance from ACTUAL bazi result
		const elementBalance = {
			title_th: 'สมดุลธาตุ / Element Balance',
			title_en: 'Your Elemental Energy',
			th: `ธาตุ${baziElement} เป็นธาตุหลักของคุณ`,
			en: `${baziElement} is your main element.`
		};

		// Numerology from ACTUAL calculation
		const numerologyInfluence = {
			title_th: `อิทธิพลเลขชีวิต ${lifePath} / Life Path ${lifePath}`,
			title_en: `Life Path Number ${lifePath}`,
			th: lifePathNumber.meaning.th,
			en: lifePathNumber.meaning.en
		};

		// Dynamic contradiction analysis - check actual combinations
		const contradictions: string[] = [];

		// Check Saturday (index 6) vs Monkey
		if (dayIndex === 6 && baziAnimal === 'Monkey') {
			contradictions.push(`ความนิ่งของวันเสาร์ vs ความซนของปีวอก`);
		}

		// Check Fire element vs Life Path 7
		if (baziElement === 'Fire' && lifePath === 7) {
			contradictions.push(`ความร้อนของไฟ vs ความลึกของเลข 7`);
		}

		// Check Thai zodiac animal vs Vedic rashi
		if (thaiZodiacAnimal !== vedicRashi) {
			contradictions.push(`${thaiZodiacName} (ไทย) + ${vedicRashi} (เวทิก)`);
		}

		// Check Day Master element vs Year element
		const dmElement = baziResult.fourPillars.day.stemElement;
		if (dmElement !== baziElement) {
			contradictions.push(`ธาตุปี${baziElement} vs ธาตุวัน${dmElement}`);
		}

		const contradictionResolution = {
			title_th: 'จุดขัดแย้งและความสมดุล / Inner Contradictions & Balance',
			title_en: 'Your Unique Balance',
			th:
				contradictions.length > 0
					? contradictions.join(' | ')
					: 'คุณมีความสมดุลดี ไม่มีจุดขัดแย้งที่เด่นชัด',
			en:
				contradictions.length > 0
					? contradictions.join(' | ')
					: 'You have good balance, no major contradictions.'
		};

		// Integrated profile from ACTUAL data
		const integratedProfile = {
			title_th: 'โปรไฟล์บูรณาการ / Integrated Profile',
			title_en: 'Your Complete Picture',
			points: [
				`🎯 ${thaiDayName} (${thaiDayPersonality.slice(0, 30)}...)`,
				`🐉 ${thaiZodiacName}/${baziAnimal} - ${baziPersonality.slice(0, 2).join(', ')}`,
				`🔥 ธาตุ${baziElement} + Life Path ${lifePath}`,
				`🌙 ${vedicNakshatra} + ${vedicAscendant} - ${vedicBrief.slice(0, 2).join(', ')}`,
				`💫 จุดแข็ง: ${baziPersonality.join(', ')}`,
				`⚡ ควรพัฒนา: ${baziInterpretation?.weaknesses?.[0] || 'ความสมดุลในชีวิต'}`
			]
		};

		return {
			core_personality: corePersonality,
			element_balance: elementBalance,
			numerology_influence: numerologyInfluence,
			contradiction_resolution: contradictionResolution,
			integrated_profile: integratedProfile
		};
	}

	const crossCheckAnalysis = $derived(generateCrossCheckAnalysis());

	// Save each result to user store separately
	$effect(() => {
		if (baziResult) {
			user.setUserInfo({
				birthDate,
				birthTime,
				birthPlace,
				baziRaw: baziResult,
				baziTenGods: baziResult.tenGods,
				baziInterpretation: baziInterpretation
			});
		}
	});

	$effect(() => {
		if (thaiResult) {
			user.setUserInfo({ thaiRaw: thaiResult });
		}
	});

	$effect(() => {
		if (vedicResult) {
			user.setUserInfo({ vedicRaw: vedicResult });
		}
	});

	// Element translations
	const elementThai: Record<string, string> = {
		Wood: 'ไม้',
		Fire: 'ไฟ',
		Earth: 'ดิน',
		Metal: 'ทอง',
		Water: 'น้ำ'
	};

	const elementEn: Record<string, string> = {
		Wood: 'Wood',
		Fire: 'Fire',
		Earth: 'Earth',
		Metal: 'Metal',
		Water: 'Water'
	};

	// Thai color hex map
	const thaiColorHex: Record<string, string> = {
		แดง: '#ef4444',
		เหลือง: '#fbbf24',
		ชมพู: '#f43f5e',
		เขียว: '#22c55e',
		ดำ: '#1e293b',
		ม่วง: '#8b5cf6',
		ม่วงเข้ม: '#6b21a8',
		ส้ม: '#f97316',
		แสด: '#fb923c',
		ฟ้า: '#3b82f6',
		น้ำเงิน: '#1e40af',
		ขาว: '#ffffff',
		ครีม: '#fef3c7',
		เทา: '#6b7280',
		น้ำตาล: '#8b4513',
		น้ำตาลเข้ม: '#451a03',
		ทอง: '#eab308'
	};

	function getColorHex(color: string): string {
		const trimmed = color.trim();
		return thaiColorHex[trimmed] || '#999';
	}

	// 10 Gods type colors
	function getTypeColor(type: string): string {
		if (type === 'Beneficial') return '#166534';
		if (type === 'Challenging') return '#991b1b';
		return '#374151';
	}

	function getTypeBg(type: string): string {
		if (type === 'Beneficial') return '#dcfce7';
		if (type === 'Challenging') return '#fee2e2';
		return '#f3f4f6';
	}

	function getTypeLabel(type: string): { th: string; en: string } {
		if (type === 'Beneficial') return { th: 'คุณ', en: 'Beneficial' };
		if (type === 'Challenging') return { th: 'โทษ', en: 'Challenging' };
		return { th: 'กลาง', en: 'Neutral' };
	}

	// Ten Gods detailed explanations
	const tenGodsDetailed: Record<string, { th: string; en: string }> = {
		Friend: {
			th: 'เพื่อนพี่น้อง - ช่วยเหลือ เกื้อกูล มีสังคมดี',
			en: 'Friends & Siblings - Support, cooperation, good social network'
		},
		'Rob Wealth': {
			th: 'ชิงทรัพย์ - เสียเงิน เสียของ ระวังการแข่งขัน',
			en: 'Rob Wealth - Financial loss, competition, impulsiveness'
		},
		'Eating God': {
			th: 'กิน - มีความสุข ศิลปะ ความสามารถ อาหาร',
			en: 'Eating God - Happiness, creativity, talents, enjoyment'
		},
		'Hurting Officer': {
			th: 'ทำร้ายเจ้าหน้าที่ - กบฏ สร้างสรรค์ ไม่ชอบกฎเกณฑ์',
			en: 'Hurting Officer - Rebellion, innovation, breaks rules'
		},
		'Direct Wealth': {
			th: 'ทรัพย์ตรง - เงินเดือน穩定 รายได้มั่นคง',
			en: 'Direct Wealth - Stable income, salary, practical money'
		},
		'Indirect Wealth': {
			th: 'ทรัพย์เฉียง - เงินก้อน การลงทุน ธุรกิจ',
			en: 'Indirect Wealth - Windfall, investment, business'
		},
		'Seven Killings': {
			th: 'เจ็ดสังหาร - ความกดดัน ท้าทาย อำนาจ',
			en: 'Seven Killings - Pressure, challenges, authority, stress'
		},
		'Direct Officer': {
			th: 'เจ้าหน้าที่ตรง - วินัย หน้าที่ การงาน',
			en: 'Direct Officer - Discipline, responsibility, career'
		},
		'Indirect Resource': {
			th: 'ทรัพยากรเฉียง - เรียนรู้พิเศษ ลางสังหรณ์',
			en: 'Indirect Resource - Unconventional learning, intuition'
		},
		'Direct Resource': {
			th: 'ทรัพยากรตรง - ปัญญา การศึกษา การคุ้มครอง',
			en: 'Direct Resource - Wisdom, education, protection'
		},
		'Day Master': {
			th: 'ตัวเรา - ตัวแทนของตัวตน',
			en: 'Day Master - Represents yourself'
		}
	};

	function getTenGodsDetail(name: string): { th: string; en: string } {
		return tenGodsDetailed[name] || { th: 'ไม่ทราบ', en: 'Unknown' };
	}

	// Pillar meanings
	const pillarMeanings = {
		year: {
			th: 'หลักปี - ปู่ย่าตายาย บรรพบุรุษ พื้นฐานครอบครัว (อายุ 1-16 ปี)',
			en: 'Year Pillar - Grandparents, ancestors, family foundation (Age 1-16)'
		},
		month: {
			th: 'หลักเดือน - พ่อแม่ การเลี้ยงดู วัยรุ่น (อายุ 17-32 ปี)',
			en: 'Month Pillar - Parents, upbringing, youth (Age 17-32)'
		},
		day: {
			th: 'หลักวัน - ตัวเรา คู่ครอง วัยผู้ใหญ่ (อายุ 33-48 ปี)',
			en: 'Day Pillar - Self, spouse, adulthood (Age 33-48)'
		},
		hour: {
			th: 'หลักยาม - ลูกน้อง ลูกหลาน วัยชรา (อายุ 49+ ปี)',
			en: 'Hour Pillar - Subordinates, children, old age (Age 49+)'
		}
	};

	// Element detailed meanings
	const elementMeanings: Record<string, { th: string; en: string }> = {
		Wood: {
			th: 'ไม้ - เติบโต สร้างสรรค์ เมตตา ใจดี เหมือนต้นไม้ที่เติบโตและให้ร่มเงา',
			en: 'Wood - Growth, creativity, compassion. Like a tree that grows and provides shelter.'
		},
		Fire: {
			th: 'ไฟ - พลัง ความร้อนแรง ผู้นำ กระตือรือร้น เหมือนไฟที่ให้ความร้อนและแสงสว่าง',
			en: 'Fire - Energy, passion, leadership. Like fire that provides warmth and light.'
		},
		Earth: {
			th: 'ดิน - มั่นคง หนักแน่น อ่อนน้อม ถ่อมตน เหมือนแผ่นดินที่รองรับทุกสิ่ง',
			en: 'Earth - Stability, reliability, humility. Like the earth that supports everything.'
		},
		Metal: {
			th: 'ทอง - หลักการ เด็ดขาด กล้าหาญ มีระเบียบ เหมือนโลหะที่แข็งและคม',
			en: 'Metal - Principles, determination, courage. Like metal that is hard and sharp.'
		},
		Water: {
			th: 'น้ำ - ปรับตัว ฉลาด ลื่นไหล ไหวพริบดี เหมือนน้ำที่เปลี่ยนรูปร่างได้',
			en: 'Water - Adaptability, wisdom, flexibility. Like water that changes shape.'
		}
	};

	// Animal meanings
	const animalMeanings: Record<string, { th: string; en: string }> = {
		Rat: {
			th: 'หนู - ฉลาด ปรับตัวเก่ง หาเงินดี มีเสน่ห์ แต่คิดมาก',
			en: 'Rat - Quick-witted, adaptable, good with money, charming but overthinks'
		},
		Ox: {
			th: 'วัว - ขยัน อดทน ซื่อสัตย์ มั่นคง แต่ดื้อ',
			en: 'Ox - Hardworking, patient, loyal, stable but stubborn'
		},
		Tiger: {
			th: 'เสือ - กล้าหาญ เป็นผู้นำ รักอิสระ แต่ใจร้อน',
			en: 'Tiger - Brave, natural leader, loves freedom but impatient'
		},
		Rabbit: {
			th: 'กระต่าย - สุภาพ มีเสน่ห์ ละเอียดอ่อน แต่หลีกเลี่ยงปัญหา',
			en: 'Rabbit - Gentle, charming, sensitive but avoids conflict'
		},
		Dragon: {
			th: 'มังกร - มีบารมี มั่นใจ ดึงดูดความสำเร็จ แต่ถือตัว',
			en: 'Dragon - Charismatic, confident, attracts success but proud'
		},
		Snake: {
			th: 'งู - ลึกซึ้ง มีสัญชาตญาณดี ลึกลับ แต่คิดมาก',
			en: 'Snake - Deep, intuitive, mysterious but overthinks'
		},
		Horse: {
			th: 'ม้า - กระตือรือร้น รักอิสระ เดินทางเก่ง แต่อยู่ไม่นิ่ง',
			en: 'Horse - Energetic, loves freedom, good at travel but restless'
		},
		Goat: {
			th: 'แพะ - ใจเย็น สร้างสรรค์ รักศิลปะ แต่ไม่ตัดสินใจ',
			en: 'Goat - Calm, creative, artistic but indecisive'
		},
		Monkey: {
			th: 'ลิง - ฉลาด ช่างสงสัย แก้ปัญหาเก่ง แต่ซน',
			en: 'Monkey - Smart, curious, problem-solver but mischievous'
		},
		Rooster: {
			th: 'ไก่ - ขยัน ระวังตัว มีความสามารถ แต่จู้จี้',
			en: 'Rooster - Hardworking, observant, talented but critical'
		},
		Dog: {
			th: 'หมา - ซื่อสัตย์ ระวังตัว เป็นมิตร แต่กังวล',
			en: 'Dog - Loyal, cautious, friendly but anxious'
		},
		Pig: {
			th: 'หมู - ใจดี เอื้อเฟื้อ มองโลกดี แต่ไว้ใจง่าย',
			en: 'Pig - Kind, generous, optimistic but too trusting'
		}
	};
</script>

<svelte:head>
	<title>Soul Compass - Astrology Reading</title>
</svelte:head>

<div class="container">
	<h1>🧭 Soul Compass</h1>
	<p class="subtitle">โหราศาสตร์บูรพา / Eastern Astrology Reading</p>

	<div class="input-section">
		<div class="input-group">
			<label>📅 วันเกิด / Birth Date</label>
			<input type="date" bind:value={birthDate} />
		</div>
		<div class="input-group">
			<label>⏰ เวลาเกิด / Birth Time</label>
			<input type="time" bind:value={birthTime} />
		</div>
		<div class="input-group">
			<label>📍 สถานที่เกิด / Birth Place</label>
			<input type="text" bind:value={birthPlace} placeholder="เมือง, ประเทศ / City, Country" />
		</div>
	</div>
</div>
{JSON.stringify(baziResult)}
{JSON.stringify(baziInterpretation)}
{JSON.stringify(thaiResult)}
{JSON.stringify(user)}
