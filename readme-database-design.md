## Day 2 - Database Design & System Architecture

## Goal
    Today we will learn:
    How to design a database like a senior developer
    One-to-One, One-to-Many, Many-to-Many relationships
    Foreign keys
    Indexes
    Why each table exists
    Database normalization

## Module Overview
        Authentication
            │
            ▼
    Users
            │
    ┌──────┼─────────┐
    ▼      ▼         ▼
    Vendor Customer  Admin
            │
            ▼
    Products
            │
    ┌──────┴─────────┐
    ▼                ▼
    Categories      Brands
            │
            ▼
    Product Images
            │
            ▼
    Product Variants
            │
            ▼
    Inventory
            │
            ▼
    Cart
            │
            ▼
    Orders
            │
            ▼
    Order Items
            │
            ▼
    Payments

## Database Tables
    1. users
       id
       name
       email
       password
       phone
       status
       created_at
       updated_at
    #We will use Laravel's default users table.

    2. roles
       id
       name
    ---------
    Data:
        Admin
        Vendor
        Customer

    3. user_roles (Pivot Table)
       user_id
       role_id
    ------------
    Why?
        A user can have multiple roles.
        Example: [John is Admin also Vendor]
        Relationship:[User belongsToMany Role, Role belongsToMany User]
    
    4. vendors
        id
        user_id
        shop_name
        shop_slug
        gst_number
        phone
        address
        logo
        banner
        status
    ---------------
    Relationship:
        User
        │
        └── hasOne Vendor

    5. categories
        id
        name
        slug
        description
        parent_id
        image
        status
        sort_order
        -----------------------
        Supports subcategories:
        Example:[Electronics > Mobile, Laptop || Fashion > Men, Women]
    
    6. brands
        id
        name
        slug
        logo
        status
    
    7. products
        id
        vendor_id
        category_id
        brand_id
        name
        slug
        short_description
        description
        price
        sale_price
        sku
        stock
        thumbnail
        status
        featured
        -----------------
        Relationship:
        Vendor
        │
        └── hasMany Products

        Category
        │
        └── hasMany Products

        Brand
        │
        └── hasMany Products

    8. product_images
        id
        product_id
        image
        -------------
        One product can have many images.
    
    9. product_variants
        id
        product_id
        size
        color
        price
        stock
        sku
        -----------
        Example:[T-Shirt, Red XL, Red L, Blue XL, Blue M]
    
    10. carts
        id
        user_id
        product_id
        quantity

    11. wishlists
        id
        user_id
        product_id

    12. orders
        id
        order_number
        user_id
        subtotal
        discount
        tax
        shipping_charge
        grand_total
        status
        payment_status

    13. order_items
        id
        order_id
        product_id
        vendor_id
        price
        quantity
        subtotal

    14. payments
        id
        order_id
        transaction_id
        payment_method
        amount
        status
    
    15. reviews
        id
        user_id
        product_id
        rating
        review
        status
    
    16. addresses
        id
        user_id
        name
        phone
        country
        state
        city
        address
        zip_code
    
    17. coupons
        id
        code
        type
        value
        start_date
        end_date
        usage_limit
        status
    
    18. notifications
        Laravel provides this table using:
        php artisan notifications:table

## Relationships
    User
    ├── hasOne Vendor
    ├── hasMany Orders
    ├── hasMany Reviews
    ├── hasMany Addresses
    ├── belongsToMany Roles

    Vendor
    └── hasMany Products

    Category
    └── hasMany Products

    Brand
    └── hasMany Products

    Product
    ├── belongsTo Vendor
    ├── belongsTo Category
    ├── belongsTo Brand
    ├── hasMany Images
    ├── hasMany Variants
    ├── hasMany Reviews

    Order
    ├── belongsTo User
    ├── hasMany OrderItems
    ├── hasOne Payment

