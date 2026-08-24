<?php

namespace App\Repositories;

use App\Interfaces\ProductRepositoryInterface;
use App\Models\Product;
use App\Models\ProductImage;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ProductRepository implements ProductRepositoryInterface
{
    public function paginate(int $perPage = 10, ?string $search = null): LengthAwarePaginator 
    {
        return Product::query()
            ->with([
                'vendor',
                'category',
                'brand'
            ])
            ->when($search, function ($query) use ($search) {

                $query->where(function ($q) use ($search) {

                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('sku', 'like', "%{$search}%");

                });
            })->latest()
            ->paginate($perPage);
            
    }

    public function createImage(array $data): ProductImage
    {
        return ProductImage::create($data);
    }
    public function all(): Collection
    {
        return Product::with([
            'vendor',
            'category',
            'brand'
        ])->get();
    }

    public function active(): Collection
    {
        return Product::active()->get();
    }

    public function featured(): Collection
    {
        return Product::featured()->get();
    }

    public function find(int $id): ?Product
    {
        return Product::with([
            'images',
            'variants',
            'vendor',
            'category',
            'brand'
        ])->find($id);
    }

    public function create(array $data): Product
    {
        return Product::create($data);
    }

    public function update(Product $product, array $data): Product
    {
        $product->update($data);

        return $product->refresh();
    }

    public function delete(Product $product): bool
    {
        return $product->delete();
    }

}