import { create } from 'zustand';
import type { WeatherResponse } from '../utils/type';

interface StoreState {
  apiCallResponse: WeatherResponse;
  setApiCallResponse: (payload: WeatherResponse) => void;
  loading: boolean;
  setLoading: (payload: boolean) => void;
  resetApiCallResponse: () => void;
}

export const useStore = create<StoreState>((set) => ({
  apiCallResponse: {} as WeatherResponse,
  setApiCallResponse: (payload: WeatherResponse) =>
    set(() => ({ apiCallResponse: payload })),
  loading: false,
  setLoading: (payload: boolean) => set(() => ({ loading: payload })),
  resetApiCallResponse: () =>
    set(() => ({ apiCallResponse: {} as WeatherResponse })),
}));
