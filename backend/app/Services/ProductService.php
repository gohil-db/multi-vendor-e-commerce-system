<?php

namespace App\Services;
use App\Interfaces\ProductRepositoryInterface;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductService
{
    public function __construct(
        protected ProductRepositoryInterface $repository
    ) {}

    

    public function paginate(
        int $perPage = 10,
        ?string $search = null
    )
    {
        return $this->repository->paginate(
            $perPage,
            $search
        );
    }

    public function store(array $data): Product
    {
        return DB::transaction(function () use ($data) {

            $data['slug'] = $this->generateSlug(
                $data['name']
            );

            $data['sku'] = $this->generateSku();

            return $this->repository->create($data);

        });
    }

    public function update(Product $product, array $data): Product
    {
        return DB::transaction(function () use ($product, $data) {

            if ($product->name !== $data['name']) {

                $data['slug'] = $this->generateSlug(
                    $data['name']
                );
            }

            return $this->repository->update(
                $product,
                $data
            );

        });
    }

    public function delete(Product $product): bool
    {
        return DB::transaction(function () use ($product) {
            return $this->repository->delete($product);

        });
    }

    private function generateSlug(string $name): string
    {
        $slug = Str::slug($name);

        $count = Product::where('slug', 'LIKE', "{$slug}%")->count();

        return $count
            ? "{$slug}-" . ($count + 1)
            : $slug;
    }

    private function generateSku(): string
    {
        $nextId = (Product::max('id') ?? 0) + 1;

        return 'PRD' . str_pad(
            $nextId,
            6,
            '0',
            STR_PAD_LEFT
        );
    }

}