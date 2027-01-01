import type { Rank } from '../data/bannerlord';

const PRIORITY: Record<Rank, number> = { staff: 0, supporter: 1, player: 2 };

export interface Traveller {
	id: number;
	rank: Rank;
	isYou?: boolean;
}

/** Nowa osoba staje za wszystkimi o tym samym lub wyższym priorytecie. */
export function joinQueue(queue: readonly Traveller[], traveller: Traveller): Traveller[] {
	const index = queue.findIndex((other) => PRIORITY[other.rank] > PRIORITY[traveller.rank]);
	const at = index === -1 ? queue.length : index;
	return [...queue.slice(0, at), traveller, ...queue.slice(at)];
}
