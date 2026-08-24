<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;


class Product extends Model
{
    use HasFactory, SoftDeletes ;

    protected $fillable = [
        'vendor_id',
        'category_id',
        'brand_id',
        'name',
        'slug',
        'sku',
        'barcode',
        'short_description',
        'description',
        'price',
        'sale_price',
        'stock',
        'thumbnail',
        'is_featured',
        'status',
    ];

    protected $casts = [

        'price' => 'decimal:2',
        'sale_price' => 'decimal:2',
        'is_featured' => 'boolean',
        'status' => 'integer',

    ];

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function images()
    {
        return $this->hasMany(ProductImage::class);
    }

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function scopeActive($query)
    {
        return $query->where('status',2);
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured',true);
    }

    public function scopeVendor($query,$vendorId)
    {
        return $query->where('vendor_id',$vendorId);
    }

    public function setNameAttribute($value)
    {
        $this->attributes['name']=ucwords(trim($value));
    }

    public function getThumbnailUrlAttribute()
    {
        return $this->thumbnail
            ? asset('storage/'.$this->thumbnail)
            
            : asset('images/no-image.png');
    }

}
