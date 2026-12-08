
import Image from "next/image";
import Link from "next/link";
import { GetProductById } from "@/api/product.api";
import { notFound } from "next/navigation";
import { Star, ArrowLeft } from "lucide-react";
import AddToCartButton from "@/components/mycomponents/addtocartButton";
import WishlistButton from "@/components/mycomponents/WishlistButton";
import { ApiResponseError } from "@/lib/api-response";
import type { Product } from "@/types/product.type";


export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let product: Product;

  try {
    product = await GetProductById(id);
  } catch (error) {
    if (error instanceof ApiResponseError && error.status === 404) notFound();
    throw error;
  }

  const hasDiscount =
    product.priceAfterDiscount !== undefined &&
    product.priceAfterDiscount < product.price;

  return (
    <div className="container mx-auto px-4 py-10 text-black">

      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-pink-300 hover:text-pink-300"
      >
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Product Image */}
        <div className="relative h-[450px] overflow-hidden rounded-2xl bg-gray-100">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-6"
            priority
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col gap-5">

          <p className="text-pink-300 font-medium">
            {product.category.name}
          </p>

          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />

            <span className="font-semibold">
              {product.ratingsAverage}
            </span>

            <span className="text-gray-500">
              ({product.ratingsQuantity} Reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <p className="text-2xl font-bold text-pink-300">
              {hasDiscount
                ? product.priceAfterDiscount
                : product.price} EGP
            </p>

            {hasDiscount && (
              <p className="text-gray-400 line-through">
                {product.price} EGP
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="mb-2 text-xl font-semibold">
              Description
            </h2>

            <p className="leading-7 text-gray-600">
              {product.description}
            </p>
          </div>

          {/* Product Details */}
          <div className="space-y-3 border-t border-gray-200 pt-5">

            <p>
              <span className="font-semibold">Brand: </span>
              {product.brand.name}
            </p>

            <p>
              <span className="font-semibold">Category: </span>
              {product.category.name}
            </p>

            <p>
              <span className="font-semibold">Available Quantity: </span>
              {product.quantity}
            </p>

            <p>
              <span className="font-semibold">Sold: </span>
              {product.sold}
            </p>

          </div>

          <div className="flex items-center gap-3 pt-2">
            <AddToCartButton productId={product._id} />
            <span className="font-semibold text-gray-700">Add to cart</span>
            <WishlistButton product={product} />
            <span className="font-semibold text-gray-700">Save</span>
          </div>

        </div>
      </div>

      {/* More Product Images */}
      {product.images.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold">
            Product Images
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {product.images.map((img, index) => (
              <div
                key={index}
                className="relative h-48 overflow-hidden rounded-xl bg-gray-100"
              >
                <Image
                  src={img}
                  alt={`${product.title} ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-contain p-3"
                />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
