<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ProductStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
             'vendor_id' => [
                'required',
                'exists:vendors,id'
            ],

            'category_id' => [
                'required',
                'exists:categories,id'
            ],

            'brand_id' => [
                'nullable',
                'exists:brands,id'
            ],

            'name' => [
                'required',
                'string',
                'max:255'
            ],

            'short_description' => [
                'nullable',
                'string',
                'max:500'
            ],

            'description' => [
                'nullable',
                'string'
            ],

            'price' => [
                'required',
                'numeric',
                'min:0'
            ],

            'sale_price' => [
                'nullable',
                'numeric',
                'lte:price'
            ],

            'stock' => [
                'required',
                'integer',
                'min:0'
            ],

            'thumbnail' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:2048'
            ],

            'is_featured' => [
                'nullable',
                'boolean'
            ],

            'status' => [
                'required',
                'integer',
                'in:0,1,2,3'
            ],

            'images' => [
                'nullable',
                'array'
            ],

            'images.*' => [
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:2048'
            ],

            'variants' => [
                'nullable',
                'array'
            ],

            'variants.*.variant_name' => [
                'required_with:variants',
                'string'
            ],

            'variants.*.variant_value' => [
                'required_with:variants',
                'string'
            ],

            'variants.*.price' => [
                'nullable',
                'numeric'
            ],

            'variants.*.sale_price' => [
                'nullable',
                'numeric'
            ],

            'variants.*.stock' => [
                'nullable',
                'integer'
            ]
        ];
    }

     /**
     * Custom Error Messages
     */
    public function messages(): array
    {
        return [

            'vendor_id.required' => 'Please select a vendor.',

            'category_id.required' => 'Please select a category.',

            'price.required' => 'Product price is required.',

            'sale_price.lte' => 'Sale price must be less than or equal to the regular price.',

            'thumbnail.image' => 'Thumbnail must be an image.',

            'images.*.image' => 'Each gallery file must be an image.',

            'variants.*.variant_name.required_with' => 'Variant name is required.',

            'variants.*.variant_value.required_with' => 'Variant value is required.'
        ];
    }

    /**
     * Attribute Names
     */
    public function attributes(): array
    {
        return [

            'vendor_id' => 'Vendor',

            'category_id' => 'Category',

            'brand_id' => 'Brand',

            'sale_price' => 'Sale Price',

            'thumbnail' => 'Thumbnail Image'
        ];
    }
}
