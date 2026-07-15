<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    protected $fillable = [
        'product_id',
        'variant_name',
        'variant_value',
        'sku',
        'price',
        'sale_price',
        'stock',
        'status'
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
