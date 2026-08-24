## Multi-Vendor E-Commerce System

## Project Name
DB E-Commerce System(Laravel 12 + React 19)

## Tech Stack
Backend
    Laravel 12
    MySQL
    Laravel Sanctum
    Laravel Queues
    Redis (later)
    Laravel Reverb (later)
    PHPUnit/Pest
Frontend
    React 19
    Vite
    Redux Toolkit
    React Router
    Axios
    Bootstrap 5

## Features
    User Registration/Login (Sanctum)
    Admin Panel
    Vendor Panel
    Customer Panel
    Product Management
    Categories & Brands
    Product Variants (Size, Color)
    Inventory Management
    Shopping Cart
    Wishlist
    Coupon System
    Orders
    Payments (Razorpay/Stripe)
    Invoice Generation
    Reviews & Ratings
    Notifications
    Reports & Analytics
    Role & Permission Management
    Dashboard Charts
    File Uploads
    Search & Filters

## Advanced Laravel Concepts Use
| Concept               | Where You'll Use It                       |
| --------------------- | ----------------------------------------- |
| Service Layer         | Product, Order, Payment business logic    |
| Repository Pattern    | Data access for Products, Orders, Users   |
| Dependency Injection  | Controllers and Services                  |
| Service Container     | Interface binding                         |
| Events                | OrderPlaced, UserRegistered               |
| Listeners             | Send email, reduce stock                  |
| Jobs                  | Invoice generation, email sending         |
| Queues                | Background processing                     |
| Notifications         | Order updates                             |
| Mailables             | Welcome email, invoice email              |
| Policies              | Vendor edits only their own products      |
| Gates                 | Admin-only features                       |
| Middleware            | Role checking                             |
| Sanctum               | API authentication                        |
| API Resources         | API responses                             |
| Database Transactions | Order + Payment + Stock updates           |
| Cache                 | Products, Categories                      |
| Redis                 | Queue and cache                           |
| Observers             | Product slug generation, activity logging |
| Model Scopes          | Active products, featured products        |
| Accessors/Mutators    | Price formatting, password hashing        |
| Scheduling            | Daily reports, cleanup tasks              |
| File Storage          | Product images                            |
| Broadcasting          | Live order notifications                  |
| Exception Handling    | Payment failures                          |
| Testing               | Feature & Unit tests                      |

## Folder Structure
app/
├── Http/
│   ├── Controllers/
│   ├── Middleware/
│   └── Requests/
├── Models/
├── Services/
├── Repositories/
├── Interfaces/
├── Events/
├── Listeners/
├── Jobs/
├── Notifications/
├── Mail/
├── Policies/
├── Observers/
├── Traits/
├── Rules/
├── Helpers/
└── Console/

## Database Tables
users
roles
permissions
vendors
categories
brands
products
product_images
product_variants
stocks
carts
wishlist
orders
order_items
payments
coupons
coupon_usage
reviews
addresses
notifications
activity_logs

## API Modules
Authentication
User Profile
Product API
Category API
Cart API
Wishlist API
Order API
Payment API
Vendor API
Admin Dashboard API

## React Frontend
build with:
React 19
Redux Toolkit
React Router
Axios
Bootstrap 5 or Tailwind CSS
React Hook Form or Formik
Chart.js
React Query (optional)

## Git Workflow
Create one branch per feature:
main
develop
feature/authentication
feature/products
feature/cart
feature/orders
feature/payment
feature/admin-dashboard
feature/reviews
feature/reports

## Development Roadmap (60 Days)
#Phase 1 - Project Setup
    Laravel Installation
    React Installation
    Sanctum Setup
    Git Setup
    Database Design
    Folder Structure

#Phase 2 - Authentication
    Register
    Login
    Logout
    Email Verification
    Forgot Password
Advanced topics:
    Sanctum
    Middleware
    Policies

#Phase 3 - User Roles
    Admin
    Vendor
    Customer
Advanced topics:
    Gates
    Policies
    Middleware
    Authorization

#Phase 4 - Product Module
    Categories
    Brands
    Products
    Images
    Gallery
    Stock
    Variants

#Phase 5 - Cart
Advanced topics:
    Sessions
    API
    Transactions

#Phase 6 - Orders
Advanced topics:
    Events
    Listeners
    Jobs
    Queue

#Phase 7 - Payment
    Razorpay
    Stripe
Advanced topics:
    Transactions
    Exception Handling

#Phase 8 - Notifications
    Email
    Database
    Push Notifications

#Phase 9 - Dashboard
    Charts
    Reports
    Statistics

#Phase 10 - Optimization
    Redis
    Cache
    Query Optimization
    Eager Loading

## Folder Structure
app/
│
├── Http/
│   ├── Controllers/
│   ├── Middleware/
│   ├── Requests/
│
├── Models/│
├── Services/│
├── Repositories/│
├── Interfaces/│
├── Traits/│
├── Events/│
├── Listeners/│
├── Jobs/│
├── Notifications/│
├── Mail/│
├── Policies/│
├── Observers/│
├── Helpers/│
├── Rules/│
└── Providers/

## Learning Style
    For every feature, we'll follow this pattern:
    Problem – Why do we need this?
    Theory – Understand the concept.
    Build – Implement it from scratch.
    Refactor – Improve it using Laravel best practices.
    Interview Questions – Common questions on the topic.
    Assignment – A small task for you to complete.
    Git Commit – Commit the feature like a professional team.

## Day 1: Project Setup
    Today's goal is to create a solid foundation.
    # Step 1: Create the backend
        composer create-project laravel/laravel backend
    # Step 2: Create the frontend
        npm create vite@latest frontend -- --template react
    # Step 3: Initialize Git
        git init
        git add .
        git commit -m "Initial project setup"
    # Step 4: Create the database
        # Create a MySQL database named:
        multi_vendor_ecommerce
    # Step 5: Configure .env
        APP_NAME="Multi Vendor"
        APP_ENV=local
        DB_CONNECTION=mysql
        DB_HOST=127.0.0.1
        DB_PORT=3306
        DB_DATABASE=multi_vendor_ecommerce
        DB_USERNAME=root
        DB_PASSWORD=
    # Step 6: Run Laravel
        cd backend
        php artisan serve
    # Step 7: Run React
        cd frontend
        npm install
        npm run dev


## Day 2 - Database Design & System Architecture
    #check File
    readme-database-design.md

## Day 3 - Database Migrations & Laravel Best Practices
    #check File
    readme-database-migrations.md

## Day 4 - Build the Category Module (Professional Architecture)
    We'll use this architecture:
    Request
        │
        ▼
        Controller
        │
        ▼
        Service
        │
        ▼
        Repository Interface
        │
        ▼
        Repository
        │
        ▼
        Model
❌ Beginner Laravel
    public function store(Request $request)
    {
        Category::create($request->all());
    }
    Problems:
    Validation in controller
    Business logic in controller
    Database logic in controller
    Difficult to test
    Hard to maintain
✅ Professional Laravel
        Controller
            ↓
        CategoryService
            ↓
        CategoryRepository
            ↓
        Category Model
    
Today's Folder Structure
    app/
    ├── Http/
    │   └── Requests/
    ├── Services/
    ├── Repositories/
    ├── Interfaces/

Step 1 - Create Model
    php artisan make:model Category

Step 2 - Create Controller
    php artisan make:controller Admin/CategoryController --resource

Step 3 - Create Form Request
    php artisan make:request CategoryStoreRequest
    OR
    php artisan make:request CategoryUpdateRequest

Step 4 - Create Service
    Create manually:
        app/Services/CategoryService.php

Step 5 - Create Repository
    app/Repositories/CategoryRepository.php

Step 6 - Create Interface
    app/Interfaces/CategoryRepositoryInterface.php

#Final Structure
    app/
    Models/
        Category.php
    Http/
        Controllers/
            Admin/
                CategoryController.php
        Requests/
            CategoryStoreRequest.php
            CategoryUpdateRequest.php
    Services/
        CategoryService.php
    Repositories/
        CategoryRepository.php
    Interfaces/
        CategoryRepositoryInterface.php

## Day 5 - Dependency Injection + Service Container + Repository Pattern
    Today is one of the most important days in the entire course.
    If you truly understand today's concepts, you'll understand how large Laravel applications are structured.
#Today's Goal
    We'll implement Category CRUD while learning:
    ✅ Dependency Injection
    ✅ Service Container
    ✅ Service Pattern
    ✅ Repository Pattern
    ✅ Form Request Validation
    ✅ Constructor Injection
    ✅ Interface Binding
    ✅ SOLID Principle (Dependency Inversion)
#First Understand the Problem
    #Beginner Laravel
    public function store(Request $request)
    {
        Category::create($request->all());
    }
    Everything happens in one place.
    Problems:
    Validation
    Database
    Business logic
    Slug generation
    Logging
    Everything is mixed together.

    #Professional Laravel
    Request
    ↓
    CategoryController
    ↓
    CategoryService
    ↓
    CategoryRepositoryInterface
    ↓
    CategoryRepository
    ↓
    Category Model
    ↓
    Database
    Every layer has one responsibility.
Step 1 - Repository Interface
    app/Interfaces/CategoryRepositoryInterface.php
    Why? The controller and service shouldn't care how data is stored. Today it's MySQL. Tomorrow it could be: MongoDB, API, Elasticsearch 
    Nothing else has to change.

Step 2 - Repository
    app/Repositories/CategoryRepository.php
    Notice: Only database queries. No business logic.

Step 3 - Service
    app/Services/CategoryService.php
    Business rules belong here.
    Later we'll add:
    Cache
    Activity Log
    Events
    Notifications
    without touching the controller.

Step 4 - Dependency Injection
    Instead of:
    $repository = new CategoryRepository();
    Laravel does:
    public function __construct(CategoryRepositoryInterface $categoryRepository)
    {
        $this->categoryRepository = $categoryRepository;
    }
    Laravel creates the object automatically.
    This is Dependency Injection.

Step 5 - Service Container
    Laravel needs to know:
    CategoryRepositoryInterface
        ↓
    CategoryRepository
    -------------------------------
    So we register the binding.
    AppServiceProvider.php
    public function register(): void
    {
        $this->app->bind(
            CategoryRepositoryInterface::class,
            CategoryRepository::class
        );
    }
    Now Laravel knows:
    Whenever someone asks for  CategoryRepositoryInterface
    Give them CategoryRepository
    This is the Service Container in action.

Step 6 - Inject Service into Controller
    public function __construct(private CategoryService $categoryService) {}
    Store method
    public function store(CategoryStoreRequest $request)
    {
        $this->categoryService->store(
            $request->validated()
        );
        return redirect()
            ->route('categories.index')
            ->with('success', 'Category Created');
    }
    Notice: No SQL. , No validation. No slug. Just one line.

Step 7 - Validation
    Move validation into 
    CategoryStoreRequest

## Imp Questions
    1. What is Dependency Injection?

    Answer:
    Dependency Injection is a design pattern where Laravel automatically provides the required object instead of creating it manually with new.

    2. What is the Service Container?

    Answer:
    The Service Container is Laravel's dependency manager. It resolves classes and interfaces and injects the correct implementations automatically.

    3. Why use Repository Pattern?

    Answer:
    It separates database access from business logic, making the application easier to maintain, test, and extend.



## Day 6 - Category Module (Production Ready)
    Today we're going to build the Category Module.
    We'll implement it exactly like this:
    Request
        ▼
    Controller
        ▼
    Service
        ▼
    Repository Interface
        ▼
    Repository
        ▼
    Model
        ▼
    Database
Today's Goals
    By the end of today, you'll understand:
    ✅ Eloquent Model
    ✅ Fillable
    ✅ Relationships
    ✅ Accessors
    ✅ Mutators
    ✅ Local Scopes
    ✅ Route Model Binding
    ✅ Dependency Injection
    ✅ Repository Pattern

Step 1 - Category Model
    app/Models/Category.php

## Imp Questions
    # What is Mass Assignment?
    Laravel protects models from assigning unexpected fields using $fillable or $guarded.

    # Difference between Accessor and Mutator?
    Accessor → changes data when reading.
    Mutator → changes data when saving.

    # Why use Query Scopes?
    To avoid repeating common queries.
    Instead of  where('status',1) use active()



## Day 7 - Complete Category Module (Production Ready)
    This isn't just CRUD—we'll implement it the way an experienced Laravel team would.
Today's Topics
    ✅ Resource Routes
    ✅ Category CRUD
    ✅ Image Upload
    ✅ Slug Generation
    ✅ Search
    ✅ Pagination
    ✅ Parent Category Dropdown
    ✅ Flash Messages
    ✅ Transactions
    ✅ Repository Pattern
    ✅ Service Pattern
Module Flow
    Browser
    ↓
    Route
    ↓
    Middleware
    ↓
    CategoryStoreRequest
    ↓
    CategoryController
    ↓
    CategoryService
    ↓
    CategoryRepositoryInterface
    ↓
    CategoryRepository
    ↓
    Category Model
    ↓
    Database
Step 1 - Routes
    Route::resource('categories', CategoryController::class);
    Laravel automatically creates
        GET      /categories
        GET      /categories/create
        POST     /categories
        GET      /categories/{category}
        GET      /categories/{category}/edit
        PUT      /categories/{category}
        DELETE   /categories/{category}
Step 2 - Validation
    CategoryStoreRequest
    public function rules(): array
    {
        return [
            'parent_id' => 'nullable|exists:categories,id',
            'name' => 'required|max:255|unique:categories,name',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'status' => 'required|boolean',
            'sort_order' => 'nullable|integer|min:0'
        ];
    }
Step 3 - Repository
    Repository only talks to database.
    all()
    paginate()
    find()
    create()
    update()
    delete()
    search()
    parentCategories()
    Example : 
    public function paginate($perPage = 10)
    {
        return Category::latest()->paginate($perPage);
    }
Step 4 - Service
    Service contains business logic.
    Receive Data
    ↓
    Generate Slug
    ↓
    Upload Image
    ↓
    Transaction
    ↓
    Repository
    ↓
    Clear Cache
    ↓
    Return Result
    Example: $data['slug'] = Str::slug($data['name']);
Step 5 - Image Upload
    Storage::disk('public')->putFile('categories', $request->file('image'));

Step 6 - Database Transaction
    Never do: Category::create(...); Storage::put(...);
    Correct DB::transaction(function(){ ...  });

Step 7 - Search
    Repository
    public function search($keyword)
    {
        return Category::where('name','like',"%$keyword%");
    }
Step 8 - Pagination
    Instead of: Category::all();
    Use: Category::paginate(10);

Step 9 - Parent Dropdown
    Category::active()->whereNull('parent_id')->pluck('name','id');

Step 10 - Flash Messages
    Controller
    return redirect()->route('categories.index')->with('success', 'Category Created Successfully');
    Blade
    @if(session('success'))<div class="alert alert-success">{{ session('success') }}</div>@endif

Folder Structure
    Category
    Model
    Controller
    Repository
    Interface
    Service
    StoreRequest
    UpdateRequest
    Views
    Routes
Industry Best Practice
    Instead of: Category::create(...)
    Controller should call: CategoryService ↓ CategoryRepository ↓ Category
Common Mistake
    Bad: $request->all()
    Good: $request->validated()


## Day 8 Product Module, which is the core of the entire E-Commerce System.
Product Module Architecture
    Browser
    ▼
    Route
    ▼
    Middleware
    ▼
    ProductStoreRequest
    ▼
    ProductController
    ▼
    ProductService
    ▼
    ProductRepositoryInterface
    ▼
    ProductRepository
    ▼
    Product Model
    ▼
    Database

Today's Tasks
    Create these files:
    php artisan make:model Product
    php artisan make:model ProductImage
    php artisan make:model ProductVariant
    php artisan make:controller Admin/ProductController --resource
    php artisan make:request ProductStoreRequest
    php artisan make:request ProductUpdateRequest

    Now manually create:
    app/
    │
    ├── Services/
    │      ProductService.php
    │
    ├── Repositories/
    │      ProductRepository.php
    │
    └── Interfaces/
        ProductRepositoryInterface.php
Final Folder Structure
    app/
    Models
        Product.php
        ProductImage.php
        ProductVariant.php
    Http
        Controllers
            Admin
                ProductController.php

        Requests
            ProductStoreRequest.php
            ProductUpdateRequest.php
    Services
        ProductService.php
    Repositories
        ProductRepository.php
    Interfaces
        ProductRepositoryInterface.php
Database Relationships
    Vendor
    │
    └── hasMany Products

    Category
        │
        └── hasMany Products

    Brand
        │
        └── hasMany Products

    Product
        │
        ├── belongsTo Vendor
        ├── belongsTo Category
        ├── belongsTo Brand
        ├── hasMany Images
        └── hasMany Variants

## Day 9 - Product Model & Advanced Eloquent Relationships
We'll build:
    ✅ Product Model
    ✅ ProductImage Model
    ✅ ProductVariant Model
    ✅ Eloquent Relationships
    ✅ Fillable
    ✅ Casts
    ✅ Accessors
    ✅ Mutators
    ✅ Local Scopes
    ✅ Route Model Binding
    ✅ Advanced Query Examples

Step 1 - Improve Product Variant Design
    Instead of this:
    variant_name = Color
    variant_value = Red
    We'll use:
    Size : XL
    Color : Red
    Material : Cotton

Step 2 - Product Model
    <?php
    namespace App\Models;
    use Illuminate\Database\Eloquent\Model;
    use Illuminate\Database\Eloquent\Factories\HasFactory;
    use Illuminate\Database\Eloquent\SoftDeletes;
    class Product extends Model
    {
        use HasFactory, SoftDeletes;
        protected $fillable = ['vendor_id', 'category_id', 'brand_id', 'name', 'slug', 'sku', 'barcode', 'short_description', 'description', 'price', 'sale_price', 'stock', 'thumbnail', 'is_featured', 'status' ];

        protected $casts = [
            'price' => 'decimal:2',
            'sale_price' => 'decimal:2',
            'is_featured' => 'boolean',
            'status' => 'integer',
        ];
    }

Step 3 - Relationships
    Product → Vendor:
    public function vendor(){return $this->belongsTo(Vendor::class);}
    Product → Category:public function category(){return $this->belongsTo(Category::class);}
    Product → Brand: public function brand(){return $this->belongsTo(Brand::class);}
    Product → Images:public function images(){return $this->hasMany(ProductImage::class);}
    Product → Variants:public function variants(){return $this->hasMany(ProductVariant::class);}

Step 4 - ProductImage Model
    class ProductImage extends Model
    {
        protected $fillable = ['product_id','image','is_primary','sort_order'];
        protected $casts = ['is_primary' => 'boolean'];
        public function product()
        {
            return $this->belongsTo(Product::class);
        }
    }
Step 5 - ProductVariant Model
    class ProductVariant extends Model
    {
        protected $fillable = ['product_id','variant_name','variant_value','sku','price','sale_price','stock','status'];

        public function product()
        {
            return $this->belongsTo(Product::class);
        }
    }

Step 6 - Local Scopes
    Inside Product model
    Active Products : public function scopeActive($query){return $query->where('status',2);}
    Featured Products: public function scopeFeatured($query){return $query->where('is_featured',true);}
    By Vendor: public function scopeVendor($query,$vendorId){return $query->where('vendor_id',$vendorId);}

Step 7 - Accessor
    Display Image: 
    public function getThumbnailUrlAttribute(){return $this->thumbnail ? asset('storage/'.$this->thumbnail) : asset('images/no-image.png');}

Step 8 - Mutator
    public function setNameAttribute($value){$this->attributes['name']=ucwords(trim($value));}

Step 9 - Eager Loading
    Never:
    $products=Product::all();
    foreach($products as $product){echo $product->vendor->shop_name;} //N+1 Query Problem.

    Correct:
    Product::with('vendor','category','brand','images')->get(); //Huge performance improvement.

Step 10 - Route Model Binding
    Instead of: Product::find($id);
    Laravel: public function edit(Product $product)

## IMP Questions:
    What is N+1 Query Problem?
        When Laravel executes one query for the parent records and then an additional query for each related record, leading to many unnecessary database queries.

    Why use Eager Loading?
        To fetch related data in fewer queries, improving application performance.

    Difference between belongsTo() and hasMany()?
        belongsTo() means this model contains the foreign key.
        hasMany() means the related model contains the foreign key.


## Tinker Tinker Tinker Tinker
Enter Tinker Terminal:
    php artisan tinker
    Product::active()->count();
    Product::with('vendor')->first();
    Category::with('children')->get();

Step 1: Create Roles
    Role::create([
    'name' => 'Admin',
    'slug' => 'admin',
    ]);
    Role::create([
        'name' => 'Vendor',
        'slug' => 'vendor',
    ]);
    Role::create([
        'name' => 'Customer',
        'slug' => 'customer',
    ]);

Step 2: Create a User
    use App\Models\User;
    $user = User::create([
        'name' => 'Vendor User',
        'email' => 'vendor@example.com',
        'password' => bcrypt('password'),
    ]);

Step 3: Create Vendor
    Vendor::create([
    'user_id' => $user->id,
    'shop_name' => 'Gohil Store',
    'shop_slug' => 'gohil-store',
    'owner_name' => 'Gohil',
    'email' => 'vendor@example.com',
    'phone' => '9999999999',
    ]);

Step 4: Create Category
    Category::create([
        'name' => 'Electronics',
        'slug' => 'electronics',
        'status' => true,
    ]);

Step 5: Create Brand
    Brand::create([
    'name' => 'Apple',
    'slug' => 'apple',
    'status' => true,
    ]);

Step 6: Create Product
    Product::create([
    'vendor_id' => 1,
    'category_id' => 1,
    'brand_id' => 1,
    'name' => 'iPhone 16',
    'slug' => 'iphone-16',
    'sku' => 'PRD000001',
    'price' => 99999,
    'stock' => 20,
    'status' => 2,
    ]);


## Day 10 - Factories & Seeders
Today's Goal
    You'll learn:
    ✅ Factory
    ✅ Seeder
    ✅ DatabaseSeeder
    ✅ Faker
    ✅ migrate:fresh --seed
    ✅ Production Data vs Demo Data
    ✅ Factory Relationships
Today's Structure
    database
    ├── factories
    │      UserFactory.php
    │      VendorFactory.php
    │      BrandFactory.php
    │      CategoryFactory.php
    │      ProductFactory.php    │
    └── seeders
        DatabaseSeeder.php
        RoleSeeder.php
        UserSeeder.php
        VendorSeeder.php
        BrandSeeder.php
        CategorySeeder.php
        ProductSeeder.php
Step 1 Create Factories
    php artisan make:factory VendorFactory
    php artisan make:factory BrandFactory
    php artisan make:factory CategoryFactory
    php artisan make:factory ProductFactory

Step 2 Create Seeders
    php artisan make:seeder RoleSeeder
    php artisan make:seeder UserSeeder
    php artisan make:seeder VendorSeeder
    php artisan make:seeder BrandSeeder
    php artisan make:seeder CategorySeeder
    php artisan make:seeder ProductSeeder

Step 3 Role Seeder
    <?php

    namespace Database\Seeders;

    use App\Models\Role;
    use Illuminate\Database\Seeder;

    class RoleSeeder extends Seeder
    {
        public function run(): void
        {
            $roles = [[
                'name'=>'Admin',
                'slug'=>'admin'
            ],
            [
                'name'=>'Vendor',
                'slug'=>'vendor'
            ],
            [
                'name'=>'Customer',
                'slug'=>'customer'
            ]];

        foreach($roles as $role){ Role::updateOrCreate(['slug'=>$role['slug']],$role); }
        }
    }
    Why updateOrCreate ?
    Instead of
    Role::create(...)
    Run seeder twice
    ↓
    Duplicate Data ❌
    Instead
    updateOrCreate()
    Safe
    Professional


Step 4 User Seeder
    public function run()
    {
        User::factory()
            ->count(20)
            ->create();
    }

Step 5 Vendor Factory
    Example:
    public function definition()
    {
        return [
            'user_id'=>User::factory(),
            'shop_name'=>$this->faker->company(),
            'shop_slug'=>$this->faker->slug(),
            'owner_name'=>$this->faker->name(),
            'email'=>$this->faker->unique()->safeEmail(),
            'phone'=>$this->faker->phoneNumber(),
            'status'=>true ];
    }

Step 6 Brand Factory
    'name'=>$this->faker->company()
    'slug'=>$this->faker->slug()
    'status'=>true

Step 7 Category Factory
    'name'=>$this->faker->unique()->word()
    'slug'=>$this->faker->unique()->slug()
    'status'=>true

Step 8 Product Factory
    'vendor_id'=>Vendor::factory(),
    'category_id'=>Category::factory(),
    'brand_id'=>Brand::factory(),
    'name'=>$this->faker->words(3,true),
    'slug'=>$this->faker->slug(),
    'sku'=>$this->faker->unique()->ean8(),
    'price'=>$this->faker->numberBetween(500,10000),
    'stock'=>$this->faker->numberBetween(10,100),
    'status'=>2

Step 9 Vendor Seeder
    Vendor::factory()->count(10)->create();

Step 10 Brand Seeder
    Brand::factory()->count(15)->create();

Step 11 Category Seeder
    Category::factory()->count(20)->create();

Step 12 Product Seeder
    Product::factory()->count(100)->create();

Step 13 Database Seeder
    public function run(): void
    {
        $this->call([
            RoleSeeder::class,
            UserSeeder::class,
            VendorSeeder::class,
            BrandSeeder::class,
            CategorySeeder::class,
            ProductSeeder::class
        ]);
    }

Step 14 Run
    php artisan migrate:fresh --seed

## Imp Questions
    Difference between Factory and Seeder?
        Factory generates fake model data.
        Seeder inserts data into the database and can use factories or manually defined records.

    Why use updateOrCreate() in RoleSeeder?
        Because roles like Admin, Vendor, and Customer are fixed reference data. Running the seeder multiple times won't create duplicates.


## Day 11 - Product CRUD Module (Enterprise Level)
Today's Goal
    By the end of today, you'll understand:
    ✅ Product CRUD
    ✅ Repository Pattern
    ✅ Service Pattern
    ✅ Form Request Validation
    ✅ Database Transactions
    ✅ Automatic Slug Generation
    ✅ Automatic SKU Generation
    ✅ Image Upload
    ✅ Multiple Image Upload
    ✅ Route Model Binding
    ✅ Search & Pagination
Project Flow
    ProductController
            │
            ▼
    ProductService
            │
            ▼
    ProductRepositoryInterface
            │
            ▼
    ProductRepository
            │
            ▼
    Product Model
            │
            ▼
    Database

Step 1 - Create Routes
    Route::resource('products', ProductController::class);
    GET     /products
    GET     /products/create
    POST    /products
    GET     /products/{product}
    GET     /products/{product}/edit
    PUT     /products/{product}
    DELETE  /products/{product}

Step 2 - Product Repository Interface
    interface ProductRepositoryInterface
    {
        public function paginate(int $perPage = 10);
        public function find(int $id);
        public function create(array $data);
        public function update(Product $product, array $data);
        public function delete(Product $product);
        public function search(?string $keyword, int $perPage = 10);
        public function featured();
        public function vendorProducts(int $vendorId);
    }

Step 3 - Product Repository
    Repository should only contain database queries:
    paginate() find() create() update() delete() search()
    Example:
    public function paginate($perPage = 10)
    {
        return Product::with(['vendor','brand','category'])->latest()->paginate($perPage);
    }
    Notice:
    Repository handles Eloquent.
    Controller never touches it.

Step 4 - Product Service
    Validate Data
    ↓
    Generate Slug
    ↓
    Generate SKU
    ↓
    Upload Thumbnail
    ↓
    Create Product
    ↓
    Upload Gallery Images
    ↓
    Save Variants
    ↓
    Commit Transaction

Step 5 - Controller
    Controller becomes tiny:

## Imp Questions
    Why use Form Request?
        To keep controllers clean and centralize validation logic.
    Difference between validated() and all()?
        all() returns every request input.
        validated() returns only data that passed validation.
    Why validate images.*?
        Because images is an array. Each uploaded file must be validated individually.






## Display Errors (Blade)
    @if ($errors->any())
        <div class="alert alert-danger">
            <ul class="mb-0">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    For individual fields:
    <input
    type="text"
    name="name"
    value="{{ old('name') }}"
    class="form-control @error('name') is-invalid @enderror">
    @error('name')
    <div class="invalid-feedback">
        {{ $message }}
    </div>
    @enderror

## Day 11 (React + Laravel API)
Part 1 - Product REST API
    Our architecture:
    ReactJS (Frontend)
            │
        Axios API
            │
    Laravel API
            │
    ProductController
            │
    ProductService
            │
    ProductRepository
            │
        MySQL

📁 Step 1 - API Folder Structure
    We'll organize the backend like this:
    app/
    ├── Http/
    │   ├── Controllers/
    │   │   └── Api/
    │   │       └── Admin/
    │   │           └── ProductController.php
    │   │
    │   ├── Requests/
    │   │       ProductStoreRequest.php
    │   │       ProductUpdateRequest.php
    │   │
    │   └── Resources/
    │           ProductResource.php
    │           ProductCollection.php (Later)
    │
    ├── Services/
    │       ProductService.php
    │
    ├── Repositories/
    │       ProductRepository.php
    │
    └── Interfaces/
            ProductRepositoryInterface.php

📌 Step 2 - Create API Controller
    php artisan make:controller Api/Admin/ProductController --api
    This generates: index() store() show() update() destroy()

📌 Step 3 - API Routes
    routes/api.php
    use App\Http\Controllers\Api\Admin\ProductController;
    Route::prefix('admin')
        ->middleware('auth:sanctum') // We'll enable after authentication
        ->group(function () {
            Route::apiResource('products', ProductController::class);
        });

    For now, while developing, you can temporarily remove the middleware:
    Route::prefix('admin')->group(function () {
        Route::apiResource('products', ProductController::class);
    });

📌 Step 4 - Create API Resource
    Generate it:
    php artisan make:resource ProductResource
    app/Http/Resources/ProductResource.php
    <?php
    namespace App\Http\Resources;
    use Illuminate\Http\Request;
    use Illuminate\Http\Resources\Json\JsonResource;
    class ProductResource extends JsonResource
    {   public function toArray(Request $request): array
        {return ['id' => $this->id,------------------];}
    }

📌 Step 5 - API Controller
    <?php
        namespace App\Http\Controllers\Api\Admin;

📌 Step 6 - API Response Format
    GET /api/admin/products
    This works perfectly with React pagination.

📌 Step 7 - Test the API
    php artisan serve
    Open:
    http://127.0.0.1:8000/api/admin/products

## 🚀 Day 11 - Part 2 (React Frontend)
Goal:
    Build a Product List page that can:
    ✅ Fetch products from Laravel API
    ✅ Display products in a table
    ✅ Search products
    ✅ Pagination
    ✅ Loading spinner
    ✅ Delete product
    ✅ Toast notifications
Folder Structure:
    src/
    │
    ├── api/
    │      axios.js
    │      productApi.js
    │
    ├── components/
    │      common/
    │           Loader.jsx
    │           Pagination.jsx
    │
    ├── pages/
    │      products/
    │           ProductList.jsx
    │           ProductForm.jsx
    │           ProductEdit.jsx
    │
    ├── services/
    │
    ├── routes/
    │      AppRoutes.jsx
    │
    ├── store/
    │      product/
    │          productSlice.js
    │
    └── utils/

Step 1 - Install Packages
    npm install axios react-router-dom react-toastify

    Later we'll install::
    npm install @reduxjs/toolkit react-redux
    npm install react-hook-form
    npm install react-select

Step 2 - Axios Configuration
    src/api/axios.js

Step 3 - Product API
    src/api/productApi.js

Step 4 - Create ProductList   
    src/pages/products/ProductList.jsx

Step 5 - Routes
    App.jsx

Step 6 - Test
    Visit
    http://localhost:5173/products


## 🚀 Day 11 - Part 3 Redux Toolkit + Product List
Final Architecture
    React Component
            │
            ▼
    dispatch(fetchProducts())
            │
            ▼
    Redux AsyncThunk
            │
            ▼
    Product API
            │
            ▼
    Laravel API
            │
            ▼
    JSON
            │
            ▼
    Redux Store
            │
            ▼
    React UI

Step 1 - Folder Structure
    src/

    ├── api/
    │     axios.js
    │     productApi.js
    │
    ├── store/
    │     index.js
    │
    ├── store/
    │      product/
    │           productSlice.js
    │
    ├── pages/
    │      products/
    │           ProductList.jsx
    │
    └── components/

Step 2 - Install Redux
    npm install @reduxjs/toolkit react-redux

Step 3 - Configure Store
    src/store/index.js

Step 4 - Update main.jsx

Step 5 - Product Slice
    src/store/product/productSlice.js

Step 6 - Update ProductList
    src/pages/product/ProductList.jsx

## 🚀 Day 11 - Part 4 Professional UI (Reusable Components)
Folder Structure
    src/
    components/
        common/
            Button.jsx
            Card.jsx
            Loader.jsx
            SearchBox.jsx
            Pagination.jsx
            DataTable.jsx
            ConfirmModal.jsx

Step 1 Create Loader
    components/common/Loader.jsx

Step 2 Search Component
    SearchBox.jsx

Step 3 Card Component

Step 4 Pagination Component

Step 5 DataTable Component
    components/common/DataTable.jsx

Step 6 Product List
        Now ProductList becomes very small.

Step 7 Toastify
    npm install react-toastify

Step 8 Delete Confirmation


## Day 12 - Step 1: Create Master API
Why Master API?
    ❌ Bad Approach
    React makes multiple requests:
    GET /api/admin/vendors
    GET /api/admin/categories
    GET /api/admin/brands
    3 HTTP requests = slower page load.
    ✅ Good Approach
    React makes a single request:
    GET /api/admin/product-master
    Response: 
    {
    "vendors": [],
    "categories": [],
    "brands": [],    
    }
    Only one request:

Step 1 - Create Route(Backend)
    routes/api.php

Step 2 - Add Method to ProductController
    App\Http\Controllers\Api\Admin\ProductController;

Step 3 - Make Sure Scopes Exist
    App\Models\Vendor; public function scopeActive($query){return $query->where('is_active', true);}
    App\Models\Brand; ....
    App\Models\Category; ....

Step 4 - Test API
    Start Laravel:
    php artisan serve
    Open:
    GET http://127.0.0.1:8000/api/admin/product-master
    Expected Response:
    Json Data

Step 5 - Why This Is Better
    Instead of this in React:
    await getVendors();
    await getCategories();
    await getBrands();
    only do:
    const response = await getProductMaster();
    Then:
    response.data.vendors
    response.data.categories
    response.data.brands

Day 12 - Step 2 Create Professional Product Form
Today's Goal:
    Instead of using normal HTML controls, we'll build a reusable form.
    ProductCreate.jsx
        ▼
    ProductForm.jsx            
        ▼
    CustomInput
    CustomSelect
    CustomButton
    This same form will be used for:
    ✅ Create Product
    ✅ Edit Product

Step 1 Install React Hook Form
    npm install react-hook-form

Step 2 Install React Select
    npm install react-select

Step 3 Folder Structure
    src/
    components/
        common/
            input/
                CustomInput.jsx
            select/
                CustomSelect.jsx
            button/
                CustomButton.jsx
    pages/
        Products/
            ProductCreate.jsx
            ProductEdit.jsx
            ProductForm.jsx

Step 4 Create ProductCreate.jsx
    pages/
        Products/
            ProductCreate.jsx

Step 5 Create CustomInput
    components/common/input/CustomInput.jsx

Step 6 Create CustomSelect
    components/common/select/CustomSelect.jsx

Step 7 Create ProductForm.jsx
    pages/products/ProductForm.jsx

Result
    You'll now have a professional form with:
    ✅ Searchable dropdowns (react-select)
    ✅ React Hook Form
    ✅ Reusable CustomInput
    ✅ Reusable CustomSelect
    ✅ API integration
    ✅ Validation



## Day 13 - Enterprise Improvement (Master Data Caching)
Final Architecture
    React Component
            │
    dispatch(fetchMasterData())
            │
    Redux Slice
            │
    Product Master API
            │
    Laravel

Step 1 Folder Structure
    src/
    features/
        master/
            masterSlice.js
    hooks/
        useMaster.js
    api/
        masterApi.js

Step 2 Create masterApi.js
    import api from "./axios";
    export const getMasterData = () =>
    api.get("/admin/product-master");

Step 3 Create masterSlice.js
    features/master/masterSlice

Step 4 Register Slice
    store/index.js

Step 5 Create useMaster Hook
    src/hooks/useMaster.js

Step 6 Update ProductForm
    Remove: useEffect() useState() loadMaster() getProductMaster()
    Delete all of them.
    Instead:
    import useMaster from "../../hooks/useMaster";
    const {vendors,categories,brands,loading,} = useMaster();

Step 7 Reuse Everywhere
    Product Create
    ↓
    useMaster()
    