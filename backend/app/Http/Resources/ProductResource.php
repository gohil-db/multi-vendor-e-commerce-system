<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\ProductImageResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'vendor' => [
                'id' => $this->vendor?->id,
                'name' => $this->vendor?->shop_name,
            ],

            'category' => [
                'id' => $this->category?->id,
                'name' => $this->category?->name,
            ],

            'brand' => [
                'id' => $this->brand?->id,
                'name' => $this->brand?->name,
            ],
            'images' => ProductImageResource::collection(
                $this->whenLoaded('images')
            ),
            'name' => $this->name,
            'slug' => $this->slug,
            'sku' => $this->sku,
            'price' => $this->price,
            'sale_price' => $this->sale_price,
            'stock' => $this->stock,
            'thumbnail' => $this->thumbnail_url,
            'status' => $this->status,
            'is_featured' => $this->is_featured,
            'created_at' => $this->created_at?->format('d M Y'),
        ];
    }
}
