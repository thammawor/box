import { writable } from 'svelte/store';
import type { BaziPreview, TenGods } from './engine/bazi';
import type { BaziInterpretation } from './engine/bazi-interpret';
import type { ThaiPreview } from './engine/thai';
import type { VedicPreview } from './engine/vedic';

export interface UserInfo {
	name?: string;
	birthDate?: string;
	birthTime?: string;
	birthPlace?: string;
	// Bazi results
	baziRaw?: BaziPreview | null;
	baziTenGods?: {
		year: TenGods;
		month: TenGods;
		day: TenGods;
		hour: TenGods;
	} | null;
	baziInterpretation?: BaziInterpretation | null;
	// Thai results
	thaiRaw?: ThaiPreview | null;
	// Vedic results
	vedicRaw?: VedicPreview | null;
}

function createUserStore() {

	const { subscribe, set, update } = writable<UserInfo>({});
	return {
		subscribe,
		set,
		update,
		setUserInfo: (info: UserInfo) => update((user) => ({ ...user, ...info })),
		clearUserInfo: () => set({})
	};
}

export const user = createUserStore();
