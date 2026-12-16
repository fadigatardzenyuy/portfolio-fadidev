export const INTRO_KEY = 'intro-seen';

/** Play the intro only on the first visit of a session, never with reduced motion. */
export function shouldShowIntro(storage: Pick<Storage, 'getItem'> | null, reducedMotion: boolean): boolean {
  if (reducedMotion || !storage) return false;
  try {
    return storage.getItem(INTRO_KEY) === null;
  } catch {
    return false;
  }
}

/**
 * Runs in <head> before first paint: marks repeat visits so CSS hides the
 * server-rendered intro without a flash.
 */
export const INTRO_HEAD_SCRIPT = `try{if(sessionStorage.getItem('${INTRO_KEY}'))document.documentElement.classList.add('intro-seen')}catch(e){document.documentElement.classList.add('intro-seen')}`;
