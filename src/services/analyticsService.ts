import { analyticsMock } from '../utils/mockData';
import type { AnalyticsResponse } from '../utils/mockData';

const API_DELAY = 850;

export const fetchAnalytics = async (): Promise<AnalyticsResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.05;
      if (shouldFail) {
        reject(new Error('Unable to load dashboard metrics.'));
        return;
      }
      resolve(analyticsMock);
    }, API_DELAY);
  });
};
