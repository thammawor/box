<script lang="ts">
	import { calculateBaziPreview } from '$lib/engine/bazi';
	import { interpretBazi } from '$lib/engine/bazi-interpret';
	import { user } from '$lib/stores/user';

	let birthDate = $state('1992-08-08');
	let birthTime = $state('16:49');

	let baziResult = $derived.by(() => {
		return calculateBaziPreview(birthDate, birthTime);
	});

	let baziInterpretation = $derived.by(() => {
		if (baziResult) {
			return interpretBazi(baziResult);
		}
		return null;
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

	// Count elements
	function countElements() {
		if (!baziResult) return null;
		const counts: Record<string, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };

		// Count from stems and branches
		const elements = [
			baziResult.fourPillars.year.stemElement,
			baziResult.fourPillars.year.branchElement,
			baziResult.fourPillars.month.stemElement,
			baziResult.fourPillars.month.branchElement,
			baziResult.fourPillars.day.stemElement,
			baziResult.fourPillars.day.branchElement,
			baziResult.fourPillars.hour.stemElement,
			baziResult.fourPillars.hour.branchElement
		];

		elements.forEach((el) => counts[el]++);
		return counts;
	}

	const elementCounts = $derived(countElements());

	// Get dominant and missing elements
	function getElementAnalysis() {
		if (!elementCounts) return null;

		const entries = Object.entries(elementCounts);
		const sorted = entries.sort((a, b) => b[1] - a[1]);
		const dominant = sorted[0];
		const missing = entries.filter(([_, count]) => count === 0);
		const balanced = entries.filter(([_, count]) => count >= 1 && count <= 3);

		return { dominant, missing, balanced };
	}

	const elementAnalysis = $derived(getElementAnalysis());

	// Lucky elements (what helps the day master)
	function getLuckyElements(): { helpful: string[]; harmful: string[] } {
		if (!baziResult) return { helpful: [], harmful: [] };

		const dm = baziResult.dayMaster;
		const dmElement = baziResult.fourPillars.day.stemElement;

		// Production cycle: Wood → Fire → Earth → Metal → Water → Wood
		// Control cycle: Wood controls Earth, Earth controls Water, Water controls Fire, Fire controls Metal, Metal controls Wood

		const productiveOf: Record<string, string> = {
			Wood: 'Water',
			Fire: 'Wood',
			Earth: 'Fire',
			Metal: 'Earth',
			Water: 'Metal'
		};

		const controlledBy: Record<string, string> = {
			Wood: 'Metal',
			Fire: 'Wood',
			Earth: 'Fire',
			Metal: 'Water',
			Water: 'Earth'
		};

		// Generally helpful: element that produces you, element you control
		// Generally challenging: element that controls you, element that drains you

		const helpful = [productiveOf[dmElement]];
		const harmful = [controlledBy[dmElement]];

		return { helpful, harmful };
	}

	const luckyElements = $derived(getLuckyElements());

	// Lucky directions based on element
	function getLuckyDirections(): { directions: string[]; element: string } {
		if (!baziResult) return { directions: [], element: '' };

		const element = baziResult.fourPillars.year.stemElement;

		const dirMap: Record<string, string[]> = {
			Wood: ['East', 'Southeast'],
			Fire: ['South'],
			Earth: ['Northeast', 'Southwest', 'Center'],
			Metal: ['West', 'Northwest'],
			Water: ['North']
		};

		return { directions: dirMap[element] || [], element };
	}

	const luckyDirections = $derived(getLuckyDirections());

	// Lucky colors
	function getLuckyColors(): { colors: string[]; hex: string[] } {
		if (!baziResult) return { colors: [], hex: [] };

		const element = baziResult.fourPillars.year.stemElement;

		const colorMap: Record<string, { colors: string[]; hex: string[] }> = {
			Wood: { colors: ['เขียว / Green', 'ดำ-น้ำเงิน / Black-Blue'], hex: ['#22c55e', '#3b82f6'] },
			Fire: {
				colors: ['แดง / Red', 'ม่วง / Purple', 'เขียว / Green'],
				hex: ['#ef4444', '#a855f7', '#22c55e']
			},
			Earth: {
				colors: ['น้ำตาล / Brown', 'เหลือง / Yellow', 'แดง / Red'],
				hex: ['#8b4513', '#eab308', '#ef4444']
			},
			Metal: {
				colors: ['ขาว / White', 'ทอง / Gold', 'น้ำตาล / Brown'],
				hex: ['#ffffff', '#eab308', '#8b4513']
			},
			Water: {
				colors: ['ดำ-น้ำเงิน / Black-Blue', 'ขาว / White', 'ทอง / Gold'],
				hex: ['#3b82f6', '#ffffff', '#eab308']
			}
		};

		return colorMap[element] || { colors: [], hex: [] };
	}

	const luckyColors = $derived(getLuckyColors());

	// Lucky numbers
	function getLuckyNumbers(): number[] {
		if (!baziResult) return [];

		const element = baziResult.fourPillars.year.stemElement;

		const numberMap: Record<string, number[]> = {
			Wood: [3, 4],
			Fire: [9],
			Earth: [2, 5, 8],
			Metal: [6, 7],
			Water: [1]
		};

		return numberMap[element] || [];
	}

	const luckyNumbers = $derived(getLuckyNumbers());

	// Career recommendations
	function getCareerRecommendations(): string[] {
		if (!baziResult) return [];

		const element = baziResult.fourPillars.day.stemElement;

		const careerMap: Record<string, string[]> = {
			Wood: [
				'ศิลปิน / Artist',
				'นักเขียน / Writer',
				'ครูอาจารย์ / Teacher',
				'ที่ปรึกษา / Consultant',
				'งานเกี่ยวกับพืชสวน / Gardening',
				'แฟชั่นดีไซน์ / Fashion Designer'
			],
			Fire: [
				'ผู้นำ / Leader',
				'ผู้ประกอบการ / Entrepreneur',
				'นักแสดง / Performer',
				'เชฟ / Chef',
				'นักการตลาด / Marketer',
				'โค้ช / Coach'
			],
			Earth: [
				'อสังหาริมทรัพย์ / Real Estate',
				'เกษตรกรรม / Agriculture',
				'บัญชี / Accountant',
				'ทรัพยากรบุคคล / HR',
				'พยาบาล / Nurse',
				'ผู้ดูแล / Caregiver'
			],
			Metal: [
				'กฎหมาย / Law',
				'การเงิน / Finance',
				'วิศวกรรม / Engineering',
				'ศัลยแพทย์ / Surgeon',
				'ทหารตำรวจ / Military-Police',
				'นักวิเคราะห์ / Analyst'
			],
			Water: [
				'การขนส่ง / Transportation',
				'การท่องเที่ยว / Tourism',
				'นักจิตวิทยา / Psychologist',
				'นักวิจัย / Researcher',
				'พ่อค้าแม่ค้า / Trader',
				'นักการทูต / Diplomat'
			]
		};

		return careerMap[element] || [];
	}

	const careerRecommendations = $derived(getCareerRecommendations());

	// Health warnings
	function getHealthWarnings(): { organ: string; advice: string } {
		if (!baziResult) return { organ: '', advice: '' };

		const element = baziResult.fourPillars.day.stemElement;

		const healthMap: Record<string, { organ: string; advice: string }> = {
			Wood: {
				organ: 'ตับ ถุงน้ำดี ตา เอ็น',
				advice: 'ระวังความเครียด นอนให้พอ ลดแอลกอฮอล์ บริหารสายตา'
			},
			Fire: {
				organ: 'หัวใจ เลือด ความดัน ลำไส้เล็ก',
				advice: 'ระวังความดันสูง หัวใจเต้นเร็ว ควบคุมอารมณ์ ออกกำลังกายสม่ำเสมอ'
			},
			Earth: {
				organ: 'กระเพาะ ม้าม ระบบย่อยอาหาร',
				advice: 'ระวังโรคกระเพาะ กินอาหารตรงเวลา เคี้ยวให้ละเอียด'
			},
			Metal: {
				organ: 'ปอด ผิวหนัง ลำไส้ใหญ่ จมูก',
				advice: 'ระวังโรคทางเดินหายใจ ภูมิแพ้ ดูแลผิวพรรณ'
			},
			Water: {
				organ: 'ไต กระเพาะปัสสาวะ หู ระบบสืบพันธุ์',
				advice: 'ระวังโรคไต ดื่มน้ำพอประมาณ ระวังหนาวเย็น'
			}
		};

		return healthMap[element] || { organ: '', advice: '' };
	}

	const healthWarnings = $derived(getHealthWarnings());

	// Relationship compatibility
	function getRelationshipAdvice(): { th: string; en: string } {
		if (!baziResult) return { th: '', en: '' };

		const element = baziResult.fourPillars.day.stemElement;

		const adviceMap: Record<string, { th: string; en: string }> = {
			Wood: {
				th: 'คุณเป็นคนใจดีแต่ดื้อ ควรหาคนที่เข้าใจและให้พื้นที่ส่วนตัว คู่ที่เหมาะสมคือธาตุไฟหรือไม้',
				en: 'You are kind but stubborn. Find someone who understands and gives you space. Best match: Fire or Wood.'
			},
			Fire: {
				th: 'คุณร้อนแรงแต่ใจดี ควรหาคนที่เย็นกว่าและอดทน คู่ที่เหมาะสมคือธาตุดินหรือไม้',
				en: 'You are passionate but warm. Find someone calmer and patient. Best match: Earth or Wood.'
			},
			Earth: {
				th: 'คุณมั่นคงแต่เชื่องช้า ควรหาคนที่กระตุ้นและเข้าใจ คู่ที่เหมาะสมคือธาตุไฟหรือทอง',
				en: 'You are stable but slow. Find someone who motivates you. Best match: Fire or Metal.'
			},
			Metal: {
				th: 'คุณเข้มงวดแต่ซื่อสัตย์ ควรหาคนที่อ่อนโยนและเข้าใจ คู่ที่เหมาะสมคือธาตุน้ำหรือดิน',
				en: 'You are strict but loyal. Find someone gentle and understanding. Best match: Water or Earth.'
			},
			Water: {
				th: 'คุณปรับตัวดีแต่คิดมาก ควรหาคนที่มั่นคงและให้กำลังใจ คู่ที่เหมาะสมคือธาตุไม้หรือทอง',
				en: 'You are adaptable but overthink. Find someone stable and supportive. Best match: Wood or Metal.'
			}
		};

		return adviceMap[element] || { th: '', en: '' };
	}

	const relationshipAdvice = $derived(getRelationshipAdvice());

	// Life phases based on pillars
	function getLifePhases() {
		if (!baziResult) return null;

		return [
			{
				period: 'วัยเด็ก (1-16 ปี)',
				pillar: 'หลักปี',
				influence: baziResult.fourPillars.year.animal,
				description: 'ได้รับอิทธิพลจากปู่ย่าตายายและบรรพบุรุษ'
			},
			{
				period: 'วัยรุ่น (17-32 ปี)',
				pillar: 'หลักเดือน',
				influence: baziResult.fourPillars.month.animal,
				description: 'ได้รับอิทธิพลจากพ่อแม่และการเลี้ยงดู'
			},
			{
				period: 'วัยผู้ใหญ่ (33-48 ปี)',
				pillar: 'หลักวัน',
				influence: baziResult.fourPillars.day.animal,
				description: 'ช่วงสร้างตัวและพบคู่ชีวิต'
			},
			{
				period: 'วัยชรา (49+ ปี)',
				pillar: 'หลักยาม',
				influence: baziResult.fourPillars.hour.animal,
				description: 'ช่วงบั้นปลายชีวิตและลูกหลาน'
			}
		];
	}

	const lifePhases = $derived(getLifePhases());
</script>

<svelte:head>
	<title>BaZi Full Report - โปยยี่สี่เถียว ฉบับเต็ม</title>
</svelte:head>

<div class="container">
	<h1>🇨🇳 BaZi Full Report</h1>
	<p class="subtitle">โปยยี่สี่เถียว ฉบับสมบูรณ์ / Complete Four Pillars Analysis</p>

	<div class="input-section">
		<div class="input-group">
			<label>📅 วันเกิด / Birth Date</label>
			<input type="date" bind:value={birthDate} />
		</div>
		<div class="input-group">
			<label>⏰ เวลาเกิด / Birth Time</label>
			<input type="time" bind:value={birthTime} />
		</div>
	</div>

	{#if baziResult && elementAnalysis}
		<!-- Element Balance -->
		<section class="report-card">
			<h2>🔥 ความสมดุลธาตุ / Element Balance</h2>

			<div class="element-bars">
				{#each Object.entries(elementCounts || {}) as [element, count]}
					<div class="element-bar">
						<div class="element-label">
							<span class="element-name">{elementThai[element]} ({element})</span>
							<span class="element-count">{count} ตัว</span>
						</div>
						<div class="bar-container">
							<div class="bar {element.toLowerCase()}" style="width: {(count / 8) * 100}%"></div>
						</div>
					</div>
				{/each}
			</div>

			<div class="analysis-box">
				{#if elementAnalysis.dominant}
					<p>
						<strong>ธาตุเด่น / Dominant Element:</strong>
						{elementThai[elementAnalysis.dominant[0]]} ({elementAnalysis.dominant[1]} ตัว) - มีอิทธิพลต่อชีวิตมากที่สุด
					</p>
				{/if}

				{#if elementAnalysis.missing.length > 0}
					<p class="warning">
						<strong>ธาตุที่ขาด / Missing Elements:</strong>
						{elementAnalysis.missing.map(([el]) => elementThai[el]).join(', ')}
						- อาจขาดคุณสมบัติของธาตุเหล่านี้
					</p>
				{:else}
					<p class="success">
						<strong>✓ ธาตุครบ / Balanced Elements:</strong>
						คุณมีธาตุครบทั้ง 5 ธาตุ - ชีวิตมีความสมดุล
					</p>
				{/if}
			</div>
		</section>

		<!-- Day Master Analysis -->
		<section class="report-card">
			<h2>👤 วิเคราะห์ดิถี / Day Master Analysis</h2>

			<div class="dm-card">
				<div class="dm-header">
					<span class="dm-character">{baziResult.dayMaster}</span>
					<div class="dm-info">
						<p><strong>ดิถี / Day Master:</strong> {baziResult.dayMaster}</p>
						<p>
							<strong>ธาตุ / Element:</strong>
							{elementThai[baziResult.fourPillars.day.stemElement]} ({baziResult.fourPillars.day
								.stemElement})
						</p>
						<p class="dm-meaning">ตัวแทนของตัวคุณ - บุคลิกพื้นฐานและตัวตน</p>
					</div>
				</div>

				<div class="dm-traits">
					<h3>ลักษณะนิสัย / Personality Traits</h3>
					<div class="traits-grid">
						{#each baziResult.personality as trait}
							<span class="trait-badge">{trait}</span>
						{/each}
					</div>
				</div>
			</div>
		</section>

		<!-- Lucky Elements -->
		<section class="report-card">
			<h2>🍀 ธาตุมงคล / Lucky Elements</h2>

			<div class="lucky-grid">
				<div class="lucky-box helpful">
					<h3>✓ ธาตุที่เสริมดวง / Helpful Elements</h3>
					<div class="lucky-items">
						{#each luckyElements.helpful as el}
							<span class="lucky-item">{elementThai[el]} ({el})</span>
						{/each}
					</div>
					<p class="lucky-desc">ธาตุที่ผลิตคุณ - ช่วยเสริมพลังชีวิต</p>
				</div>

				<div class="lucky-box harmful">
					<h3>⚠ ธาตุที่ควรระวัง / Challenging Elements</h3>
					<div class="lucky-items">
						{#each luckyElements.harmful as el}
							<span class="lucky-item">{elementThai[el]} ({el})</span>
						{/each}
					</div>
					<p class="lucky-desc">ธาตุที่ควบคุมคุณ - อาจสร้างความกดดัน</p>
				</div>
			</div>
		</section>

		<!-- Lucky Directions, Colors, Numbers -->
		<section class="report-card">
			<h2>🧭 ฮวงจุ้ยส่วนตัว / Personal Feng Shui</h2>

			<div class="fengshui-grid">
				<div class="fs-box">
					<h3>🧭 ทิศมงคล / Lucky Directions</h3>
					<div class="fs-content">
						{#each luckyDirections.directions as dir}
							<p class="fs-item">📍 {dir}</p>
						{/each}
					</div>
					<p class="fs-note">ทิศที่ดีต่อชีวิต - ควรหันหัวเตียงหรือโต๊ะทำงานไปทางนี้</p>
				</div>

				<div class="fs-box">
					<h3>🎨 สีนำโชค / Lucky Colors</h3>
					<div class="fs-content">
						{#each luckyColors.colors as color, i}
							<p class="fs-item">
								<span class="color-swatch" style="background: {luckyColors.hex[i]}"></span>
								{color}
							</p>
						{/each}
					</div>
					<p class="fs-note">ใช้สีเหล่านี้ในเสื้อผ้า ของใช้ หรือตกแต่ง</p>
				</div>

				<div class="fs-box">
					<h3>🔢 เลขนำโชค / Lucky Numbers</h3>
					<div class="fs-content">
						<div class="numbers-display">
							{#each luckyNumbers as num}
								<span class="lucky-number">{num}</span>
							{/each}
						</div>
					</div>
					<p class="fs-note">ใช้เลือกเบอร์โทรศัพท์ ทะเบียนรถ หรือเลขสำคัญ</p>
				</div>
			</div>
		</section>

		<!-- Career -->
		<section class="report-card">
			<h2>💼 แนวทางอาชีพ / Career Guidance</h2>

			<div class="career-section">
				<div class="career-intro">
					<p>
						<strong>ธาตุอาชีพที่เหมาะสม:</strong>
						{elementThai[baziResult.fourPillars.day.stemElement]}
					</p>
					<p class="en-text">
						Based on your Day Master element, you are suited for careers that utilize this element's
						energy.
					</p>
				</div>

				<div class="career-list">
					{#each careerRecommendations as career}
						<div class="career-item">✓ {career}</div>
					{/each}
				</div>
			</div>
		</section>

		<!-- Health -->
		<section class="report-card">
			<h2>💪 สุขภาพ / Health Guide</h2>

			<div class="health-section">
				<div class="health-box">
					<h3>🫁 อวัยวะที่ควรระวัง / Organs to Watch</h3>
					<p class="health-organs">{healthWarnings.organ}</p>
				</div>

				<div class="health-box">
					<h3>💡 คำแนะนำ / Health Advice</h3>
					<p class="health-advice">{healthWarnings.advice}</p>
				</div>
			</div>
		</section>

		<!-- Relationships -->
		<section class="report-card">
			<h2>💕 ความรักและความสัมพันธ์ / Relationships</h2>

			<div class="relationship-box">
				<p class="relationship-text">{relationshipAdvice.th}</p>
				<p class="relationship-text en-text">{relationshipAdvice.en}</p>
			</div>
		</section>

		<!-- Life Phases -->
		<section class="report-card">
			<h2>📈 ช่วงวัยชีวิต / Life Phases</h2>

			<div class="phases-timeline">
				{#each lifePhases as phase, i}
					<div class="phase-card" style="--phase-color: hsl({i * 90}, 70%, 60%)">
						<div class="phase-header">
							<span class="phase-period">{phase.period}</span>
							<span class="phase-pillar">{phase.pillar}</span>
						</div>
						<div class="phase-content">
							<p><strong>สัตว์อิทธิพล:</strong> {phase.influence}</p>
							<p>{phase.description}</p>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- Interpretation Summary -->
		{#if baziInterpretation}
			<section class="report-card">
				<h2>📖 สรุปคำทำนาย / Interpretation Summary</h2>

				<div class="interpretation-grid">
					<div class="interp-card full">
						<h3>🎯 ภาพรวม / Overview</h3>
						<p>{baziInterpretation.overview}</p>
					</div>

					<div class="interp-card">
						<h3>🌟 จุดแข็ง / Strengths</h3>
						<ul>
							{#each baziInterpretation.strengths as strength}
								<li>{strength}</li>
							{/each}
						</ul>
					</div>

					<div class="interp-card">
						<h3>⚠️ จุดอ่อน / Weaknesses</h3>
						<ul>
							{#each baziInterpretation.weaknesses as weakness}
								<li>{weakness}</li>
							{/each}
						</ul>
					</div>

					<div class="interp-card full">
						<h3>🐉 สัตว์ประจำหลัก / Animal Insights</h3>
						{#each baziInterpretation.animalInsights as insight}
							<p class="animal-insight">{insight}</p>
						{/each}
					</div>
				</div>
			</section>
		{/if}

		<!-- Action Plan -->
		<section class="report-card highlight">
			<h2>🎯 แผนพัฒนาชีวิต / Life Action Plan</h2>

			<div class="action-plan">
				<div class="action-item">
					<span class="action-icon">🧭</span>
					<div>
						<strong>ทิศทาง:</strong> มุ่งหน้าไปทาง {luckyDirections.directions[0] || 'ทิศมงคล'}
					</div>
				</div>
				<div class="action-item">
					<span class="action-icon">🎨</span>
					<div>
						<strong>สีสัน:</strong> ใช้สี {luckyColors.colors[0] || 'สีมงคล'} ในชีวิตประจำวัน
					</div>
				</div>
				<div class="action-item">
					<span class="action-icon">💼</span>
					<div>
						<strong>อาชีพ:</strong> พิจารณา {careerRecommendations[0] || 'อาชีพที่แนะนำ'}
					</div>
				</div>
				<div class="action-item">
					<span class="action-icon">💪</span>
					<div>
						<strong>สุขภาพ:</strong>
						{healthWarnings.advice.slice(0, 50)}...
					</div>
				</div>
			</div>
		</section>
	{:else}
		<div class="empty-state">
			<p>👈 กรุณากรอกข้อมูลวันและเวลาเกิดเพื่อดูรายงานฉบับเต็ม</p>
			<p class="en-text">Please enter your birth date and time to view the full report</p>
		</div>
	{/if}
</div>

<style>
	.container {
		max-width: 1000px;
		margin: 0 auto;
		padding: 2rem;
		font-family:
			system-ui,
			-apple-system,
			sans-serif;
	}

	h1 {
		text-align: center;
		margin-bottom: 0.5rem;
		color: #1a1a1a;
		font-size: 2.5rem;
	}

	.subtitle {
		text-align: center;
		color: #666;
		margin-bottom: 2rem;
		font-size: 1.125rem;
	}

	.input-section {
		display: flex;
		gap: 1rem;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 2rem;
		padding: 1.5rem;
		background: linear-gradient(135deg, #c41e3a 0%, #8b0000 100%);
		border-radius: 12px;
	}

	.input-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.input-group label {
		font-weight: 600;
		color: white;
		font-size: 0.875rem;
	}

	.input-group input {
		padding: 0.5rem 0.75rem;
		border: none;
		border-radius: 4px;
		font-size: 1rem;
	}

	.report-card {
		background: #fff;
		border: 1px solid #e0e0e0;
		border-radius: 12px;
		padding: 1.5rem;
		margin-bottom: 1.5rem;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.report-card.highlight {
		background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
		border-color: #fbbf24;
	}

	.report-card h2 {
		margin-top: 0;
		margin-bottom: 1.5rem;
		color: #c41e3a;
		font-size: 1.5rem;
		border-bottom: 3px solid #c41e3a;
		padding-bottom: 0.75rem;
	}

	.report-card h3 {
		margin: 1rem 0 0.75rem 0;
		font-size: 1.125rem;
		color: #333;
	}

	.en-text {
		color: #666;
		font-style: italic;
		margin-top: 0.25rem;
	}

	/* Element Balance */
	.element-bars {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.element-bar {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.element-label {
		min-width: 150px;
		display: flex;
		justify-content: space-between;
		font-weight: 500;
	}

	.bar-container {
		flex: 1;
		height: 24px;
		background: #f0f0f0;
		border-radius: 12px;
		overflow: hidden;
	}

	.bar {
		height: 100%;
		border-radius: 12px;
		transition: width 0.5s ease;
	}

	.bar.wood {
		background: linear-gradient(90deg, #22c55e, #16a34a);
	}
	.bar.fire {
		background: linear-gradient(90deg, #ef4444, #dc2626);
	}
	.bar.earth {
		background: linear-gradient(90deg, #a855f7, #9333ea);
	}
	.bar.metal {
		background: linear-gradient(90deg, #eab308, #ca8a04);
	}
	.bar.water {
		background: linear-gradient(90deg, #3b82f6, #2563eb);
	}

	.analysis-box {
		background: #f8f9fa;
		padding: 1rem;
		border-radius: 8px;
		margin-top: 1rem;
	}

	.analysis-box p {
		margin: 0.5rem 0;
	}

	.warning {
		color: #dc2626;
	}

	.success {
		color: #16a34a;
	}

	/* Day Master */
	.dm-card {
		background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
		padding: 1.5rem;
		border-radius: 8px;
		border: 2px solid #c41e3a;
	}

	.dm-header {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		margin-bottom: 1rem;
	}

	.dm-character {
		font-size: 4rem;
		font-weight: bold;
		color: #c41e3a;
	}

	.dm-info p {
		margin: 0.25rem 0;
	}

	.dm-meaning {
		color: #666;
		font-style: italic;
		margin-top: 0.5rem !important;
	}

	.traits-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.trait-badge {
		background: #fff;
		padding: 0.5rem 1rem;
		border-radius: 20px;
		font-size: 0.875rem;
		border: 1px solid #c41e3a;
		color: #c41e3a;
	}

	/* Lucky Elements */
	.lucky-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1rem;
	}

	.lucky-box {
		padding: 1rem;
		border-radius: 8px;
		border-left: 4px solid;
	}

	.lucky-box.helpful {
		background: #dcfce7;
		border-left-color: #16a34a;
	}

	.lucky-box.harmful {
		background: #fee2e2;
		border-left-color: #dc2626;
	}

	.lucky-items {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 0.75rem 0;
	}

	.lucky-item {
		background: #fff;
		padding: 0.5rem 1rem;
		border-radius: 4px;
		font-weight: 500;
	}

	.lucky-desc {
		font-size: 0.875rem;
		color: #666;
		margin-top: 0.5rem;
	}

	/* Feng Shui */
	.fengshui-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
	}

	.fs-box {
		background: #f8f9fa;
		padding: 1rem;
		border-radius: 8px;
	}

	.fs-content {
		margin: 0.75rem 0;
	}

	.fs-item {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0.5rem 0;
	}

	.color-swatch {
		width: 24px;
		height: 24px;
		border-radius: 4px;
		border: 1px solid #ccc;
	}

	.fs-note {
		font-size: 0.8125rem;
		color: #666;
		font-style: italic;
		margin-top: 0.75rem;
	}

	.numbers-display {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.lucky-number {
		background: #c41e3a;
		color: white;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: bold;
		font-size: 1.125rem;
	}

	/* Career */
	.career-section {
		background: #f8f9fa;
		padding: 1rem;
		border-radius: 8px;
	}

	.career-intro {
		margin-bottom: 1rem;
	}

	.career-list {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 0.5rem;
	}

	.career-item {
		background: #fff;
		padding: 0.75rem;
		border-radius: 4px;
		border-left: 3px solid #22c55e;
	}

	/* Health */
	.health-section {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1rem;
	}

	.health-box {
		background: #f8f9fa;
		padding: 1rem;
		border-radius: 8px;
	}

	.health-organs {
		font-size: 1.125rem;
		color: #c41e3a;
		font-weight: 500;
	}

	.health-advice {
		line-height: 1.6;
	}

	/* Relationships */
	.relationship-box {
		background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
		padding: 1.5rem;
		border-radius: 8px;
		border: 2px solid #f472b6;
	}

	.relationship-text {
		margin: 0.5rem 0;
		line-height: 1.6;
	}

	/* Life Phases */
	.phases-timeline {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1rem;
	}

	.phase-card {
		background: #f8f9fa;
		padding: 1rem;
		border-radius: 8px;
		border-top: 4px solid var(--phase-color);
	}

	.phase-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}

	.phase-period {
		font-weight: 600;
		color: #333;
	}

	.phase-pillar {
		background: var(--phase-color);
		color: white;
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
		font-size: 0.75rem;
	}

	.phase-content p {
		margin: 0.25rem 0;
		font-size: 0.875rem;
	}

	/* Interpretation */
	.interpretation-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1rem;
	}

	.interp-card {
		background: #f8f9fa;
		padding: 1rem;
		border-radius: 8px;
	}

	.interp-card.full {
		grid-column: 1 / -1;
	}

	.interp-card ul {
		margin: 0.5rem 0;
		padding-left: 1.5rem;
	}

	.interp-card li {
		margin: 0.25rem 0;
	}

	.animal-insight {
		background: #fff;
		padding: 0.75rem;
		margin: 0.5rem 0;
		border-radius: 4px;
		border-left: 3px solid #c41e3a;
	}

	/* Action Plan */
	.action-plan {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
	}

	.action-item {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		background: rgba(255, 255, 255, 0.7);
		padding: 1rem;
		border-radius: 8px;
	}

	.action-icon {
		font-size: 1.5rem;
	}

	.action-item div {
		line-height: 1.5;
	}

	/* Empty State */
	.empty-state {
		text-align: center;
		padding: 3rem;
		background: #f8f9fa;
		border-radius: 12px;
		font-size: 1.25rem;
		color: #666;
	}

	.empty-state p {
		margin: 0.5rem 0;
	}
</style>
