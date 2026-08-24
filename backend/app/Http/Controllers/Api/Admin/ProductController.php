<?php

namespace App\Http\Controllers\Api\Admin;

use Illuminate\Http\Request;
use App\Services\ProductService;
use App\Http\Requests\ProductStoreRequest;
use App\Http\Requests\ProductUpdateRequest;
use App\Http\Resources\ProductResource;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Vendor;

class ProductController extends Controller
{

     public function __construct(
        protected ProductService $productService
    ) {}

    public function master()
    {
        return response()->json([
            'success' => true,
            'message' => 'Product master data loaded successfully.',
            'data' => [
                'vendors' => Vendor::active()
                    ->select('id', 'shop_name as name')
                    ->orderBy('shop_name')
                    ->get(),

                'categories' => Category::active()
                    ->select('id', 'name')
                    ->orderBy('name')
                    ->get(),

                'brands' => Brand::active()
                    ->select('id', 'name')
                    ->orderBy('name')
                    ->get(),
            ],
        ]);
    }
     /**
     * GET /api/admin/products
     */
    public function index(Request $request)
    {
        $products = $this->productService->paginate(
            perPage: $request->integer('per_page', 10),
            search: $request->search
        );

        return ProductResource::collection($products);
    }

   /**
     * POST /api/admin/products
     */
    public function store(ProductStoreRequest $request)
    {
        $product = $this->productService->store(
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully.',
            'data' => new ProductResource($product),
        ], 201);
    }

    /**
     * GET /api/admin/products/{product}
     */
    public function show(Product $product)
    {
        return new ProductResource($product->load([
            'vendor',
            'category',
            'brand',
            'images',
            'variants',
        ]));
    }

     /**
     * PUT /api/admin/products/{product}
     */
    public function update(ProductUpdateRequest $request, Product $product)
    {
        $product = $this->productService->update(
            $product,
            $request->validated()
        );

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully.',
            'data' => new ProductResource($product),
        ]);
    }

    /**
     * DELETE /api/admin/products/{product}
     */
    public function destroy(Product $product)
    {
        $this->productService->delete($product);

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully.',
        ]);
    }
}
