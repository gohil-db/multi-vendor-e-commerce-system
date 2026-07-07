## Day 3 - Database Migrations & Laravel Best Practices
    Today's Goals
    You will learn:
    ✅ Laravel Migration
    ✅ Foreign Keys
    ✅ Indexes
    ✅ Cascade Delete
    ✅ Soft Deletes
    ✅ Enum vs TinyInteger
    ✅ UUID vs ID
    ✅ Migration Best Practices

## What is a Migration?
    A migration is version control for your database.
    Instead of manually creating tables in phpMyAdmin, you write PHP code.
Example:
    php artisan make:migration create_categories_table

Benefits:
    ✅Team members get the same database structure.
    ✅Easy rollback.
    ✅Track changes with Git.
    ✅Easy deployment.

## Naming Convention
Always use:
    create_users_table
    create_categories_table
    create_products_table
    create_orders_table
For updates:
    add_phone_to_users_table
    add_status_to_products_table

## Order of Migrations
This is very important.
    users
    roles
    user_roles
    vendors
    categories
    brands
    products
    product_images
    product_variants
    carts
    wishlists
    orders
    order_items
    payments
    reviews
    addresses
    coupons
Why?
    Because tables with foreign keys must be created after the tables they reference.
Example: [products.vendor_id] means vendors table must already exist.


## Creating Categories Table
    Schema::create('categories', function(Blueprint $table){
        $table->id();
        $table->string('name');
        $table->string('slug')->unique();

        $table->foreignId('parent_id')->nullable()->constrained('categories)->nullOnDelete();

        $table->string('image')->nullable();
        $table->boolean('status')->default(true);
        $table->integer('sort_order')->default(0);
        $table->timestamps();
        $table->softDeletes()
    });

Why use foreignId()?
    Instead of $table->unsignedBigInteger('category_id'); Use $table->foreignId('category_id')->constrained()->cascadeOnDelete();
    Laravel automatically creates:
    BIGINT
    Foreign Key
    Index
    Cleaner and safer.

