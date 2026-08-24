<?php

namespace App\Services;
use App\Interfaces\ProductRepositoryInterface;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\UploadedFile;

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

            if (isset($data['thumbnail']) && $data['thumbnail'] instanceof UploadedFile ) {
                $data['thumbnail'] = $data['thumbnail']->store(
                    'products',
                    'public'
                );
            
            }

            
            // Remove gallery images temporarily
            $galleryImages = $data['images'] ?? [];
            unset($data['images']);

            // Create Product
            // return $this->repository->create($data);
             $product = $this->repository->create($data);

            // Save Gallery Images
            foreach ($galleryImages as $index => $image) {

                $path = $image->store(
                    'products/gallery',
                    'public'
                );

                $this->repository->createImage([
                    'product_id' => $product->id,
                    'image'      => $path,
                    'sort_order' => $index + 1,
                    'is_primary' => false,
                ]);
            }

            return $product->load('images');

        });

        // return DB::transaction(function () use ($data) {

        // $images = $data['images'] ?? [];

        // unset($data['images']);

        // $data['slug'] = Str::slug($data['name']);

        // $data['sku'] = $this->generateSku();

        // $product = $this->repository->create($data);

        // foreach ($images as $index => $image) {

        //     $path = $image->store(
        //         'products',
        //         'public'
        //     );

        //     $product->images()->create([

        //         'image' => $path,

        //         'is_primary' => $index === 0,

        //         'sort_order' => $index,

        //     ]);

        //     }

        //     return $product->load('images');

        // });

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