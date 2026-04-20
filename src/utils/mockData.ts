export interface AnalyticsResponse {
  kpis: Array<{ title: string; value: string; change: string; trend: 'up' | 'down' }>;
  revenueSeries: Array<{ month: string; revenue: number }>;
  visitorsSeries: Array<{ week: string; visitors: number }>;
  sourceBreakdown: Array<{ name: string; value: number }>;
  activity: Array<{ id: number; user: string; email: string; status: string; role: string }>;
}

export const analyticsMock: AnalyticsResponse = {
  kpis: [],
  revenueSeries: [],
  visitorsSeries: [],
  sourceBreakdown: [],
  activity: [],
};
