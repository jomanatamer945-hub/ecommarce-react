const DEFAULT_API_BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export const API_BASE_URL = (
  process.env.ROUTE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, "");
