import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SITE } from '../config/site';

const PageMetaContext = createContext(null);

export function PageMetaProvider({ children }) {
  const [crumbs, setCrumbs] = useState([]);

  const value = useMemo(() => ({ crumbs, setCrumbs }), [crumbs]);

  return <PageMetaContext.Provider value={value}>{children}</PageMetaContext.Provider>;
}

function usePageMetaContext() {
  const context = useContext(PageMetaContext);
  if (!context) {
    throw new Error('Хук потрібно використовувати всередині PageMetaProvider');
  }
  return context;
}

export function useBreadcrumbItems() {
  return usePageMetaContext().crumbs;
}

/**
 * Встановлює заголовок вкладки і хлібні крихти для поточної сторінки.
 * @param {string} title заголовок сторінки
 * @param {{label: string, to?: string}[]} crumbs крихти без «Головної» (вона додається автоматично)
 */
export function usePageMeta(title, crumbs = []) {
  const { setCrumbs } = usePageMetaContext();

  // Порівнюємо за вмістом, щоб не оновлювати стан на кожен рендер.
  const crumbsKey = JSON.stringify(crumbs);

  useEffect(() => {
    setCrumbs(JSON.parse(crumbsKey));
  }, [crumbsKey, setCrumbs]);

  useEffect(() => {
    document.title = title ? `${title} — ${SITE.name}` : SITE.fullName;
  }, [title]);
}
