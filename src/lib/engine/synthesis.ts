import type { BaziPreview } from './bazi';
import type { VedicPreview } from './vedic';
import type { ThaiPreview } from './thai';

export interface ElementProfile {
	element: string;
	quality: 'Strong' | 'Moderate' | 'Weak';
	description: string;
}

export interface PersonalityTrait {
	trait: string;
	source: 'Bazi' | 'Vedic' | 'Thai' | 'Combined';
	confidence: number;
}

export interface SynthesisResult {
	dominantElement: ElementProfile;
	personalityTraits: PersonalityTrait[];
	strengths: string[];
	challenges: string[];
	recommendations: string[];
	overallTheme: string;
}

const elementDescriptions: Record<string, string> = {
	Wood: 'Creative, growth-oriented, compassionate, flexible but can be indecisive',
	Fire: 'Passionate, energetic, charismatic, impulsive but can be impatient',
	Earth: 'Stable, practical, nurturing, reliable but can be stubborn',
	Metal: 'Disciplined, organized, principled, focused but can be rigid',
	Water: 'Intuitive, adaptable, wise, reflective but can be overly emotional'
};

const elementCompatibility: Record<string, string[]> = {
	Wood: ['Water', 'Fire'],
	Fire: ['Wood', 'Earth'],
	Earth: ['Fire', 'Metal'],
	Metal: ['Earth', 'Water'],
	Water: ['Metal', 'Wood']
};

export function synthesize(
	bazi: BaziPreview | null,
	vedic: VedicPreview | null,
	thai: ThaiPreview | null
): SynthesisResult | null {
	if (!bazi && !vedic && !thai) return null;

	const elements: string[] = [];
	const traits: PersonalityTrait[] = [];
	const strengths: string[] = [];
	const challenges: string[] = [];

	// Collect elements from Bazi
	if (bazi) {
		elements.push(bazi.element);
		traits.push({
			trait: `Natural ${bazi.element} energy - ${elementDescriptions[bazi.element]}`,
			source: 'Bazi',
			confidence: 0.8
		});

		// Add personality from Bazi
		bazi.personality.forEach(p => {
			traits.push({
				trait: p,
				source: 'Bazi',
				confidence: 0.6
			});
		});
	}

	// Collect elements from Vedic
	if (vedic) {
		const rashiElement = vedic.rashi.element.toLowerCase();
		const elementMap: Record<string, string> = {
			fire: 'Fire',
			earth: 'Earth',
			air: 'Air',
			water: 'Water'
		};
		const mappedElement = elementMap[rashiElement];
		if (mappedElement) {
			elements.push(mappedElement);
		}
		
		traits.push({
			trait: `${vedic.rashi.name} (${vedic.rashi.element}) - ${vedic.rashi.symbol}`,
			source: 'Vedic',
			confidence: 0.7
		});

		traits.push({
			trait: `Nakshatra: ${vedic.nakshatra.name} - Deity: ${vedic.nakshatra.deity}`,
			source: 'Vedic',
			confidence: 0.6
		});

		// Add personality from Vedic
		vedic.brief.forEach(p => {
			traits.push({
				trait: p,
				source: 'Vedic',
				confidence: 0.5
			});
		});
	}

	// Collect elements from Thai
	if (thai) {
		const thaiElement = thai.zodiac.element;
		elements.push(thaiElement);
		
		traits.push({
			trait: `Thai Zodiac: ${thai.zodiac.animal} (${thai.zodiac.name})`,
			source: 'Thai',
			confidence: 0.7
		});

		traits.push({
			trait: `Birth Day: ${thai.birthDay.name} (${thai.birthDay.planet})`,
			source: 'Thai',
			confidence: 0.5
		});

		// Add personality from Thai
		thai.brief.forEach(p => {
			traits.push({
				trait: p,
				source: 'Thai',
				confidence: 0.5
			});
		});
	}

	// Find dominant element
	const elementFrequency = elements.reduce((acc, el) => {
		acc[el] = (acc[el] || 0) + 1;
		return acc;
	}, {} as Record<string, number>);

	const dominantElementName = Object.entries(elementFrequency).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Unknown';
	const frequency = elementFrequency[dominantElementName] || 0;

	const quality: 'Strong' | 'Moderate' | 'Weak' =
		frequency >= 3 ? 'Strong' : frequency === 2 ? 'Moderate' : 'Weak';

	// Generate strengths and challenges based on dominant element
	if (dominantElementName !== 'Unknown') {
		strengths.push(`Natural affinity with ${dominantElementName} qualities`);
		strengths.push(elementDescriptions[dominantElementName].split(',')[0]);

		challenges.push(`May overexpress ${dominantElementName.toLowerCase()} traits`);
		challenges.push('Need to balance with opposing elements');
	}

	// Add combined insights if multiple systems agree
	if (elements.length >= 2) {
		const uniqueElements = [...new Set(elements)];
		if (uniqueElements.length === 1) {
			traits.push({
				trait: `All systems agree: Strong ${uniqueElements[0]} dominance`,
				source: 'Combined',
				confidence: 0.95
			});
		}
	}

	// Generate recommendations
	const recommendations: string[] = [];
	if (dominantElementName !== 'Unknown') {
		const supportingElements = elementCompatibility[dominantElementName] || [];
		recommendations.push(`Strengthen ${dominantElementName} with ${supportingElements.join(' and ')}`);
		recommendations.push('Practice mindfulness to balance elemental energies');
		recommendations.push('Observe how elemental qualities manifest in daily life');
	}

	return {
		dominantElement: {
			element: dominantElementName,
			quality,
			description: elementDescriptions[dominantElementName] || 'Unknown element'
		},
		personalityTraits: traits,
		strengths: [...new Set(strengths)],
		challenges: [...new Set(challenges)],
		recommendations,
		overallTheme: generateOverallTheme(dominantElementName, quality, vedic, thai)
	};
}

function generateOverallTheme(
	element: string,
	quality: string,
	vedic: VedicPreview | null,
	thai: ThaiPreview | null
): string {
	const themes: Record<string, string> = {
		Wood: 'The Grower - Your path is one of continuous expansion and creative expression',
		Fire: 'The Illuminator - You bring warmth, inspiration, and transformation to others',
		Earth: 'The Stabilizer - You ground energy and provide foundation for growth',
		Metal: 'The Refiner - You bring clarity, precision, and structure to chaos',
		Water: 'The Flow - You adapt, intuit, and navigate life\'s currents with wisdom'
	};

	const baseTheme = themes[element] || 'The Seeker - Your path is one of discovery and integration';
	const qualityModifier =
		quality === 'Strong'
			? 'expressed powerfully'
			: quality === 'Moderate'
				? 'expressed with balance'
				: 'emerging gently';

	return `${baseTheme}, ${qualityModifier}.`;
}
