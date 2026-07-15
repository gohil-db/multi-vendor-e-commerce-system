<?php

namespace Database\Factories;

use App\Models\Vendor;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

/**
 * @extends Factory<Vendor>
 */
class VendorFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
           'user_id'=>User::factory(),
            'shop_name'=>$this->faker->company(),
            'shop_slug'=>$this->faker->slug(),
            'owner_name'=>$this->faker->name(),
            'gst_number'=>'GJ9876543210',
            'email'=>$this->faker->unique()->safeEmail(),
            'phone'=>$this->faker->phoneNumber(),
            'status'=>true
        ];
    }
  
}
