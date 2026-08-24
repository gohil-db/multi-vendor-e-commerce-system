<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Admin\ProductController;

Route::get('/', function () {
    return view('welcome');
});

//// After use it
// Route::prefix('admin')
//     ->middleware('auth:sanctum') // We'll enable after authentication
//     ->group(function () {
//         Route::apiResource('products', ProductController::class);
//     });

// Route::prefix('admin')->group(function () {
//     Route::apiResource('products', ProductController::class);
// });

Route::prefix('admin')->group(function (){
    Route::get('product-master',[ProductController::class, 'master']);
    Route::apiResource('products',ProductController::class
    );
});