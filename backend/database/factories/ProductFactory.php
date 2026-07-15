<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Vendor;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'vendor_id'=>Vendor::factory(),
            'category_id'=>Category::factory(),
            'brand_id'=>Brand::factory(),
            'name'=>$this->faker->words(3,true),
            'short_description'=>'Sort Desc Product',
            'description'=>'description  Product',
            'slug'=>$this->faker->slug(),
            'sku'=>$this->faker->unique()->ean8(),
            'price'=>$this->faker->numberBetween(500,10000),
            'stock'=>$this->faker->numberBetween(10,100),
            'status'=>2
        ];
    }
}
