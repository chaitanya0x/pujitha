export interface PersistedSurpriseState {
  letterOpened: boolean;
  candlesBlown: boolean;
  hugsSent: number;
  readNoteIds: string[];
  redeemedCouponIds: string[];
}

export const DEFAULT_SURPRISE_STATE: PersistedSurpriseState = {
  letterOpened: false,
  candlesBlown: false,
  hugsSent: 0,
  readNoteIds: [],
  redeemedCouponIds: [],
};

export function parsePersistedState(raw: string | null): PersistedSurpriseState {
  if (!raw) {
    return { ...DEFAULT_SURPRISE_STATE };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedSurpriseState>;
    return {
      letterOpened: Boolean(parsed.letterOpened),
      candlesBlown: Boolean(parsed.candlesBlown),
      hugsSent:
        typeof parsed.hugsSent === 'number' && Number.isFinite(parsed.hugsSent) && parsed.hugsSent >= 0
          ? Math.floor(parsed.hugsSent)
          : 0,
      readNoteIds: Array.isArray(parsed.readNoteIds)
        ? parsed.readNoteIds.filter((id): id is string => typeof id === 'string')
        : [],
      redeemedCouponIds: Array.isArray(parsed.redeemedCouponIds)
        ? parsed.redeemedCouponIds.filter((id): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return { ...DEFAULT_SURPRISE_STATE };
  }
}

export function shouldAutostartFromSearch(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function clampChapterIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (index < 0) return 0;
  if (index >= total) return total - 1;
  return index;
}

export function drawNextNoteIndex(
  currentIndex: number | null,
  readNoteIds: string[],
  allNoteIds: string[],
): number {
  if (allNoteIds.length === 0) return 0;
  const unreadIndices = allNoteIds
    .map((id, idx) => ({ id, idx }))
    .filter(({ id }) => !readNoteIds.includes(id))
    .map(({ idx }) => idx);

  if (unreadIndices.length > 0) {
    return unreadIndices[0];
  }

  if (currentIndex === null || currentIndex < 0 || currentIndex >= allNoteIds.length) {
    return 0;
  }
  return (currentIndex + 1) % allNoteIds.length;
}

export function markNoteAsRead(readNoteIds: string[], noteId: string): string[] {
  if (!noteId || readNoteIds.includes(noteId)) {
    return readNoteIds;
  }
  return [...readNoteIds, noteId];
}

export function redeemCoupon(redeemedCouponIds: string[], couponId: string): string[] {
  if (!couponId || redeemedCouponIds.includes(couponId)) {
    return redeemedCouponIds;
  }
  return [...redeemedCouponIds, couponId];
}

export function getHugMilestoneMessage(hugsSent: number): string {
  if (hugsSent <= 0) {
    return 'Tap to send Bubu & Dudu a cozy birthday hug.';
  }
  if (hugsSent === 1) {
    return '1 warm bear hug delivered!';
  }
  if (hugsSent < 5) {
    return `${hugsSent} squishy bear hugs delivered!`;
  }
  if (hugsSent < 10) {
    return `${hugsSent} hugs sent — cheeks are officially glowing!`;
  }
  return `${hugsSent} hugs sent — endless love unlocked!`;
}
