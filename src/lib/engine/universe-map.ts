export type CelestialBody = {
	name: string;
	x: number; // 0-7
	y: number; // 0-7
	z: number; // 0-7
	color: string;
	size: number;
	type: 'planet' | 'star' | 'nakshatra' | 'element';
	angle?: number; // มุมจากจุดเกิด (องศา)
	sign?: string; // ราศี
	force?: number; // แรงของดาว
};

// Planet colors
const PLANET_COLORS: Record<string, string> = {
	Sun: '#fbbf24',      // Gold
	Moon: '#f3f4f6',     // Silver
	Mercury: '#9ca3af',  // Gray
	Venus: '#f472b6',    // Pink
	Mars: '#ef4444',     // Red
	Jupiter: '#f97316',  // Orange
	Saturn: '#a855f7',   // Purple
	Uranus: '#06b6d4',   // Cyan
	Neptune: '#3b82f6',  // Blue
	Pluto: '#7c3aed'     // Deep Purple
};

// Zodiac signs with their degree ranges
const ZODIAC_SIGNS = [
	{ name: 'Aries', start: 0, end: 30 },
	{ name: 'Taurus', start: 30, end: 60 },
	{ name: 'Gemini', start: 60, end: 90 },
	{ name: 'Cancer', start: 90, end: 120 },
	{ name: 'Leo', start: 120, end: 150 },
	{ name: 'Virgo', start: 150, end: 180 },
	{ name: 'Libra', start: 180, end: 210 },
	{ name: 'Scorpio', start: 210, end: 240 },
	{ name: 'Sagittarius', start: 240, end: 270 },
	{ name: 'Capricorn', start: 270, end: 300 },
	{ name: 'Aquarius', start: 300, end: 330 },
	{ name: 'Pisces', start: 330, end: 360 }
];

// Reference planetary positions for 8/8/1992, 16:49 (Saturday)
// Moon in Leo (Simha) at 120° - Magha Nakshatra
const REFERENCE_PLANETS: Record<string, { angle: number; sign: string }> = {
	Sun: { angle: 137, sign: 'Leo' },
	Moon: { angle: 120, sign: 'Leo' },      // Magha Nakshatra starts at 120°
	Mercury: { angle: 150, sign: 'Virgo' },
	Venus: { angle: 110, sign: 'Cancer' },
	Mars: { angle: 145, sign: 'Leo' },
	Jupiter: { angle: 155, sign: 'Virgo' },
	Saturn: { angle: 315, sign: 'Aquarius' },
	Uranus: { angle: 285, sign: 'Capricorn' },
	Neptune: { angle: 290, sign: 'Capricorn' },
	Pluto: { angle: 215, sign: 'Scorpio' }
};

// Calculate planet position for any date
function calculatePlanetPosition(planet: string, targetDate: Date): { angle: number; sign: string } {
	const refDate = new Date('1992-08-08T16:49:00');
	const refPlanet = REFERENCE_PLANETS[planet];
	
	if (!refPlanet) {
		return { angle: 0, sign: 'Aries' };
	}

	// Calculate days difference
	const diffDays = (targetDate.getTime() - refDate.getTime()) / (1000 * 60 * 60 * 24);
	
	// Orbital periods (days)
	const orbitalPeriods: Record<string, number> = {
		Sun: 365.25,
		Moon: 27.3,
		Mercury: 88,
		Venus: 225,
		Mars: 687,
		Jupiter: 4333,
		Saturn: 10759,
		Uranus: 30687,
		Neptune: 60190,
		Pluto: 90560
	};

	const period = orbitalPeriods[planet] || 365;
	
	// Calculate new angle
	const degreesPerDay = 360 / period;
	const angleChange = diffDays * degreesPerDay;
	
	const newAngle = ((refPlanet.angle + angleChange) % 360 + 360) % 360;
	
	// Find zodiac sign
	const sign = ZODIAC_SIGNS.find(s => newAngle >= s.start && newAngle < s.end)?.name || 'Aries';

	return { angle: newAngle, sign };
}

// Convert angle to 3D grid position (all planets at same distance = sphere)
function angleToGrid(angle: number, radius: number = 3.5): { x: number; y: number; z: number } {
	// Convert angle to radians
	const rad = (angle * Math.PI) / 180;
	
	// Center of grid
	const centerX = 4;
	const centerY = 4;
	const centerZ = 4;
	
	// All planets on same sphere (circle in 2D for simplicity)
	const x = centerX + Math.cos(rad) * radius;
	const y = centerY + Math.sin(rad) * radius;
	const z = centerZ; // All on same plane for clarity
	
	return {
		x: Math.max(0.5, Math.min(7.5, x)),
		y: Math.max(0.5, Math.min(7.5, y)),
		z: Math.max(0.5, Math.min(7.5, z))
	};
}

export function calculateCelestialPositions(birthDate: string, birthTime: string): CelestialBody[] {
	const date = new Date(birthDate);
	const [hours, minutes] = birthTime.split(':').map(Number);
	const birthDateTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes);

	const bodies: CelestialBody[] = [];

	// Calculate position for each planet
	Object.keys(REFERENCE_PLANETS).forEach(planet => {
		const pos = calculatePlanetPosition(planet, birthDateTime);
		const gridPos = angleToGrid(pos.angle);

		bodies.push({
			name: planet,
			...gridPos,
			color: PLANET_COLORS[planet],
			size: 0.4,
			type: 'planet',
			angle: pos.angle,
			sign: pos.sign,
			force: 1.0
		});
	});

	// Add the person at center (birth moment = origin)
	bodies.push({
		name: 'You (Birth)',
		x: 4,
		y: 4,
		z: 4,
		color: '#ffffff',
		size: 0.6,
		type: 'star',
		angle: 0,
		sign: 'Center',
		force: Infinity
	});

	// Add zodiac ring markers (12 signs)
	for (let i = 0; i < 12; i++) {
		const angle = (i / 12) * 360 + 15; // Middle of each sign
		const gridPos = angleToGrid(angle, 5); // Outer ring
		
		bodies.push({
			name: ZODIAC_SIGNS[i].name,
			...gridPos,
			color: '#f97316',
			size: 0.25,
			type: 'star',
			angle: angle,
			sign: ZODIAC_SIGNS[i].name,
			force: 0.5
		});
	}

	// Add nakshatra markers (27 divisions)
	for (let i = 0; i < 27; i++) {
		const angle = (i / 27) * 360;
		const gridPos = angleToGrid(angle, 2.5); // Inner ring
		
		bodies.push({
			name: `Nakshatra ${i + 1}`,
			...gridPos,
			color: '#a855f7',
			size: 0.15,
			type: 'nakshatra',
			angle: angle,
			sign: '',
			force: 0.3
		});
	}

	return bodies;
}

// Map Bazi elements to the universe
export function mapBaziToUniverse(bazi: {
	fourPillars: {
		year: { stem: string; branch: string; stemElement: string; branchElement: string; animal: string };
		month: { stem: string; branch: string; stemElement: string; branchElement: string; animal: string };
		day: { stem: string; branch: string; stemElement: string; branchElement: string; animal: string };
		hour: { stem: string; branch: string; stemElement: string; branchElement: string; animal: string };
	};
}): CelestialBody[] {
	const bodies: CelestialBody[] = [];

	const elementColors: Record<string, string> = {
		Wood: '#22c55e',
		Fire: '#ef4444',
		Earth: '#a855f7',
		Metal: '#eab308',
		Water: '#3b82f6'
	};

	// Map each pillar to a point in space (on outer ring)
	const pillars = ['year', 'month', 'day', 'hour'];
	const pillarAngles = [0, 90, 180, 270]; // 4 cardinal directions
	
	pillars.forEach((pillarName, index) => {
		const pillar = bazi.fourPillars[pillarName as keyof typeof bazi.fourPillars];
		const angle = pillarAngles[index];
		const gridPos = angleToGrid(angle, 4.5);
		
		// Stem (Heavenly)
		bodies.push({
			name: `${pillar.stem} (${pillar.stemElement})`,
			...gridPos,
			x: gridPos.x + (index * 0.3),
			color: elementColors[pillar.stemElement],
			size: 0.35,
			type: 'star',
			angle: angle,
			sign: pillarName,
			force: 1.2
		});

		// Branch (Earthly)
		bodies.push({
			name: `${pillar.branch} (${pillar.animal})`,
			...gridPos,
			x: gridPos.x - (index * 0.3),
			z: gridPos.z - 1,
			color: elementColors[pillar.branchElement],
			size: 0.4,
			type: 'planet',
			angle: angle,
			sign: pillarName,
			force: 1.5
		});
	});

	return bodies;
}

// Get sign from angle
export function getSignFromAngle(angle: number): string {
	return ZODIAC_SIGNS.find(s => angle >= s.start && angle < s.end)?.name || 'Aries';
}

// Get angle from sign
export function getAngleFromSign(sign: string): number {
	return ZODIAC_SIGNS.find(s => s.name === sign)?.start || 0;
}
