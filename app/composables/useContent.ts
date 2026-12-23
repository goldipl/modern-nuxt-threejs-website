import { content, type Lang } from '~/data/content'

/** Aktualny język interfejsu (współdzielony stan SSR/klient). */
export const useLang = () => useState<Lang>('lang', () => 'pl')

/** Teksty w bieżącym języku. */
export const useContent = () => {
  const lang = useLang()
  return computed(() => content[lang.value])
}

/** `true` po zakończeniu preloadera — sygnał startu animacji intro. */
export const useAppReady = () => useState<boolean>('app-ready', () => false)
