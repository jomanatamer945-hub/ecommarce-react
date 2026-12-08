
import type { GetAllProductsResponse, Product } from "../types/product.type";
import { API_BASE_URL } from "@/lib/api-config";
import { readApiResponse } from "@/lib/api-response";

export interface ProductQuery {
  keyword?: string;
  brand?: string;
  category?: string;
  sort?: string;
  page?: string | number;
  limit?: string | number;
}

export async function GetAllProducts(query: ProductQuery = {}): Promise<GetAllProductsResponse> {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  const suffix = search.size ? `?${search.toString()}` : "";
  const response = await fetch(
    `${API_BASE_URL}/products${suffix}`,
    {
      next: {
        revalidate: 90,
      },
    }
  );

  return readApiResponse<GetAllProductsResponse>(response, "Failed to fetch products");
}

// Get Single Product By ID
export async function GetProductById(id: string): Promise<Product> {
  const response = await fetch(
    `${API_BASE_URL}/products/${encodeURIComponent(id)}`,
    {
      next: {
        revalidate: 90,
      },
    }
  );

  const result = await readApiResponse<{ data: Product }>(response, "Failed to fetch product");
  return result.data;
}

