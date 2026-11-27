import { useMemo } from 'react';
import useAsync from './useAsync';
import { getExcursions } from '../services/dataService';
import { getFreeSeats, useBookings } from '../context/BookingsContext';
import { buildSearchText, getNextAvailableSession } from '../utils/excursions';

/**
 * Завантажує екскурсії і для кожної заздалегідь рахує дані,
 * потрібні для пошуку та сортування, щоб не робити це при кожній фільтрації.
 */
export default function useExcursionItems() {
  const { data, loading, error, reload } = useAsync(getExcursions, []);
  const { seatsBySession } = useBookings();

  const searchIndex = useMemo(
    () => (data || []).map((excursion) => ({ excursion, searchText: buildSearchText(excursion) })),
    [data],
  );

  const items = useMemo(() => {
    const now = new Date();
    return searchIndex.map((item) => {
      const nextSession = getNextAvailableSession(item.excursion, seatsBySession, now);
      return {
        ...item,
        nextSession,
        freeSeats: nextSession ? getFreeSeats(nextSession, seatsBySession) : 0,
      };
    });
  }, [searchIndex, seatsBySession]);

  return { items, excursions: data || [], loading, error, reload };
}
