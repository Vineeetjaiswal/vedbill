const API_URL = '/api/plans';

export async function getSubscriptionPlans(): Promise<any[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch subscription plans');
  return res.json();
} 