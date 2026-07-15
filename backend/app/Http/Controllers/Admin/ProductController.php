<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductStoreRequest;
use App\Http\Requests\ProductUpdateRequest;
use Illuminate\Http\Request;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Vendor;
use App\Services\ProductService;

class ProductController extends Controller
{
     public function __construct(
        protected ProductService $productService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $products = $this->productService->paginate(
            perPage: 10,
            search: $request->search
        );

        return view('admin.products.index', compact('products'));
    }


    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $vendors = Vendor::active()
            ->orderBy('shop_name')
            ->pluck('shop_name', 'id');

        $categories = Category::active()
            ->orderBy('name')
            ->pluck('name', 'id');

        $brands = Brand::active()
            ->orderBy('name')
            ->pluck('name', 'id');

        return view(
            'admin.products.create',
            compact(
                'vendors',
                'categories',
                'brands'
            )
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductStoreRequest $request)
    {
        $this->productService->store(
            $request->validated()
        );

        return redirect()
            ->route('products.index')
            ->with(
                'success',
                'Product created successfully.'
            );
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return view(
            'admin.products.show',
            compact('product')
        );
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        $vendors = Vendor::active()
            ->orderBy('shop_name')
            ->pluck('shop_name', 'id');

        $categories = Category::active()
            ->orderBy('name')
            ->pluck('name', 'id');

        $brands = Brand::active()
            ->orderBy('name')
            ->pluck('name', 'id');

        return view(
            'admin.products.edit',
            compact(
                'product',
                'vendors',
                'categories',
                'brands'
            )
        );
    }

    /**
     * Update the specified resource in storage.
     */
   public function update(ProductUpdateRequest $request, Product $product) 
   {
        $this->productService->update(
            $product,
            $request->validated()
        );

        return redirect()
            ->route('products.index')
            ->with(
                'success',
                'Product updated successfully.'
            );
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $this->productService->delete($product);
        return redirect()
            ->route('products.index')
            ->with(
                'success',
                'Product deleted successfully.'
            );
    }
}
