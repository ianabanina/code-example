import {create} from 'zustand';
import {api} from '@/common/transport';
import {BooksOverviewType} from '../types';

type BooksOverviewStoreStoreType = {
  loading: boolean;
  data: BooksOverviewType | undefined;
  getData: () => void;
};
export const useBooksOverviewStoreStore = create<BooksOverviewStoreStoreType>()(set => ({
  loading: false,
  data: undefined,
  getData: async () => {
    set({loading: true});
    const data = await api.booksGetOverview();
    set({loading: false, data});
  },
}));
