// ===================================
// MODULE X: ES6 MODULES - Product Data Management
// Demonstrates: export, async/await, Fetch API
// ===================================

/**
 * MODULE VIII: ES6 Class for Product
 * Demonstrates: Class syntax, constructor, methods
 */
class Product {
    constructor(id, name, price, category, image, description, rating = 0, reviewCount = 0, reviews = []) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.image = image;
        this.description = description;
        this.rating = rating;
        this.reviewCount = reviewCount;
        this.reviews = reviews;
    }

    // Method to format price in Indian Rupees
    getFormattedPrice() {
        return `₹${this.price.toLocaleString('en-IN')}`;
    }

    // Method to get product summary
    getSummary() {
        return `${this.name} - ${this.getFormattedPrice()}`;
    }
}

// FALLBACK DATA in case fetch fails (e.g. local file restriction)
const PRODUCTS_DATA = [
    {
        "id": 1,
        "name": "Apple Watch Series 8",
        "price": 42999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop",
        "description": "Advanced health and fitness tracking with always-on display",
        "rating": 4.8,
        "reviewCount": 342,
        "reviews": [
            {
                "reviewer": "Amit Kumar",
                "rating": 5,
                "comment": "Excellent watch! Love the fitness tracking features.",
                "date": "2026-01-15"
            },
            {
                "reviewer": "Priya Sharma",
                "rating": 4,
                "comment": "Great product but a bit expensive.",
                "date": "2026-01-10"
            }
        ]
    },
    {
        "id": 2,
        "name": "Samsung Galaxy Watch 5",
        "price": 27999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
        "description": "Premium smartwatch with body composition analysis",
        "rating": 4.6,
        "reviewCount": 218,
        "reviews": [
            {
                "reviewer": "Rajesh Patel",
                "rating": 5,
                "comment": "Best Android smartwatch!",
                "date": "2026-01-20"
            }
        ]
    },
    {
        "id": 3,
        "name": "Fossil Gen 6 Smartwatch",
        "price": 21999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        "description": "Classic design with modern smart features",
        "rating": 4.3,
        "reviewCount": 156,
        "reviews": []
    },
    {
        "id": 4,
        "name": "Rolex-Style Luxury Watch",
        "price": 8999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop",
        "description": "Premium analog watch with elegant design",
        "rating": 4.5,
        "reviewCount": 89,
        "reviews": []
    },
    {
        "id": 5,
        "name": "Casio G-Shock",
        "price": 6999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&h=400&fit=crop",
        "description": "Rugged sports watch with shock resistance",
        "rating": 4.7,
        "reviewCount": 412,
        "reviews": []
    },
    {
        "id": 6,
        "name": "Fitbit Versa 4",
        "price": 19999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
        "description": "Fitness-focused smartwatch with GPS",
        "rating": 4.4,
        "reviewCount": 267,
        "reviews": []
    },
    {
        "id": 7,
        "name": "Garmin Fenix 7",
        "price": 64999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop",
        "description": "Premium multisport GPS watch",
        "rating": 4.9,
        "reviewCount": 189,
        "reviews": []
    },
    {
        "id": 8,
        "name": "Amazfit GTR 4",
        "price": 14999,
        "category": "Watches",
        "image": "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
        "description": "Affordable smartwatch with long battery life",
        "rating": 4.2,
        "reviewCount": 301,
        "reviews": []
    },
    {
        "id": 9,
        "name": "MacBook Pro 14-inch",
        "price": 189999,
        "category": "Laptops",
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
        "description": "M3 chip, 16GB RAM, powerful for professionals",
        "rating": 4.9,
        "reviewCount": 521,
        "reviews": [
            {
                "reviewer": "Sneha Desai",
                "rating": 5,
                "comment": "Best laptop for development work!",
                "date": "2026-01-25"
            }
        ]
    },
    {
        "id": 10,
        "name": "Dell XPS 15",
        "price": 124999,
        "category": "Laptops",
        "image": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop",
        "description": "Ultra-thin design with stunning 4K display",
        "rating": 4.7,
        "reviewCount": 389,
        "reviews": []
    },
    {
        "id": 11,
        "name": "HP Pavilion Gaming",
        "price": 74999,
        "category": "Laptops",
        "image": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
        "description": "Gaming laptop with RTX graphics",
        "rating": 4.4,
        "reviewCount": 276,
        "reviews": []
    },
    {
        "id": 12,
        "name": "Lenovo ThinkPad X1",
        "price": 149999,
        "category": "Laptops",
        "image": "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
        "description": "Business laptop with legendary keyboard",
        "rating": 4.8,
        "reviewCount": 198,
        "reviews": []
    },
    {
        "id": 13,
        "name": "ASUS ROG Strix G15",
        "price": 114999,
        "category": "Laptops",
        "image": "https://images.unsplash.com/photo-1602524206684-76b7285f68d8?w=400&h=400&fit=crop",
        "description": "High-performance gaming laptop",
        "rating": 4.6,
        "reviewCount": 312,
        "reviews": []
    },
    {
        "id": 14,
        "name": "Acer Swift 3",
        "price": 54999,
        "category": "Laptops",
        "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
        "description": "Lightweight laptop for everyday use",
        "rating": 4.3,
        "reviewCount": 245,
        "reviews": []
    },
    {
        "id": 15,
        "name": "Sony WH-1000XM5",
        "price": 29999,
        "category": "Headphones",
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        "description": "Industry-leading noise cancellation",
        "rating": 4.9,
        "reviewCount": 678,
        "reviews": [
            {
                "reviewer": "Vikram Singh",
                "rating": 5,
                "comment": "Best noise cancellation ever!",
                "date": "2026-01-18"
            }
        ]
    },
    {
        "id": 16,
        "name": "AirPods Pro 2",
        "price": 24999,
        "category": "Headphones",
        "image": "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=400&fit=crop",
        "description": "Active noise cancellation with spatial audio",
        "rating": 4.7,
        "reviewCount": 892,
        "reviews": []
    },
    {
        "id": 17,
        "name": "JBL Tune 760NC",
        "price": 5999,
        "category": "Headphones",
        "image": "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
        "description": "Wireless over-ear headphones with ANC",
        "rating": 4.4,
        "reviewCount": 423,
        "reviews": []
    },
    {
        "id": 18,
        "name": "Bose QuietComfort 45",
        "price": 32999,
        "category": "Headphones",
        "image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop",
        "description": "Premium comfort with excellent ANC",
        "rating": 4.8,
        "reviewCount": 512,
        "reviews": []
    },
    {
        "id": 19,
        "name": "Sennheiser HD 450BT",
        "price": 12999,
        "category": "Headphones",
        "image": "https://images.unsplash.com/photo-1577174881658-0f30157e9e53?w=400&h=400&fit=crop",
        "description": "Audiophile-grade wireless headphones",
        "rating": 4.6,
        "reviewCount": 289,
        "reviews": []
    },
    {
        "id": 20,
        "name": "iPhone 15 Pro",
        "price": 134900,
        "category": "Phones",
        "image": "https://images.unsplash.com/photo-1592286927505-b5ab2d87e2f4?w=400&h=400&fit=crop",
        "description": "Latest iPhone with titanium design",
        "rating": 4.8,
        "reviewCount": 1234,
        "reviews": [
            {
                "reviewer": "Neha Gupta",
                "rating": 5,
                "comment": "Camera is amazing!",
                "date": "2026-01-22"
            }
        ]
    },
    {
        "id": 21,
        "name": "Samsung Galaxy S23 Ultra",
        "price": 124999,
        "category": "Phones",
        "image": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
        "description": "Flagship Android with S Pen",
        "rating": 4.7,
        "reviewCount": 967,
        "reviews": []
    },
    {
        "id": 22,
        "name": "OnePlus 11 5G",
        "price": 56999,
        "category": "Phones",
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
        "description": "Fast charging flagship killer",
        "rating": 4.5,
        "reviewCount": 743,
        "reviews": []
    },
    {
        "id": 23,
        "name": "Google Pixel 8 Pro",
        "price": 84999,
        "category": "Phones",
        "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
        "description": "Best Android camera with AI features",
        "rating": 4.6,
        "reviewCount": 621,
        "reviews": []
    },
    {
        "id": 24,
        "name": "Xiaomi 13 Pro",
        "price": 64999,
        "category": "Phones",
        "image": "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop",
        "description": "Premium features at mid-range price",
        "rating": 4.4,
        "reviewCount": 534,
        "reviews": []
    },
    {
        "id": 25,
        "name": "Nothing Phone 2",
        "price": 44999,
        "category": "Phones",
        "image": "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop",
        "description": "Unique design with glyph interface",
        "rating": 4.3,
        "reviewCount": 412,
        "reviews": []
    },
    {
        "id": 26,
        "name": "Nike Air Max 270",
        "price": 12999,
        "category": "Shoes",
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        "description": "Comfortable running shoes with Max Air cushioning",
        "rating": 4.6,
        "reviewCount": 567,
        "reviews": []
    },
    {
        "id": 27,
        "name": "Adidas Ultraboost 22",
        "price": 16999,
        "category": "Shoes",
        "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
        "description": "Premium running shoes with Boost technology",
        "rating": 4.7,
        "reviewCount": 489,
        "reviews": []
    },
    {
        "id": 28,
        "name": "Converse Chuck Taylor",
        "price": 4999,
        "category": "Shoes",
        "image": "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&h=400&fit=crop",
        "description": "Classic canvas sneakers",
        "rating": 4.5,
        "reviewCount": 823,
        "reviews": []
    },
    {
        "id": 29,
        "name": "Puma RS-X",
        "price": 8999,
        "category": "Shoes",
        "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop",
        "description": "Retro-inspired lifestyle sneakers",
        "rating": 4.3,
        "reviewCount": 312,
        "reviews": []
    },
    {
        "id": 30,
        "name": "New Balance 574",
        "price": 7999,
        "category": "Shoes",
        "image": "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop",
        "description": "Heritage sneakers with modern comfort",
        "rating": 4.4,
        "reviewCount": 401,
        "reviews": []
    },
    {
        "id": 31,
        "name": "Ray-Ban Aviator",
        "price": 8999,
        "category": "Sunglasses",
        "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
        "description": "Iconic aviator sunglasses with UV protection",
        "rating": 4.8,
        "reviewCount": 912,
        "reviews": []
    },
    {
        "id": 32,
        "name": "Oakley Holbrook",
        "price": 11999,
        "category": "Sunglasses",
        "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
        "description": "Sport sunglasses with Prizm lens technology",
        "rating": 4.7,
        "reviewCount": 678,
        "reviews": []
    },
    {
        "id": 33,
        "name": "Espresso Coffee Machine",
        "price": 18999,
        "category": "Kitchen",
        "image": "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
        "description": "Professional espresso maker for home",
        "rating": 4.5,
        "reviewCount": 234,
        "reviews": []
    },
    {
        "id": 34,
        "name": "KitchenAid Stand Mixer",
        "price": 34999,
        "category": "Kitchen",
        "image": "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=400&h=400&fit=crop",
        "description": "Powerful stand mixer for baking",
        "rating": 4.9,
        "reviewCount": 445,
        "reviews": []
    },
    {
        "id": 35,
        "name": "Dyson V15 Vacuum",
        "price": 54999,
        "category": "Appliances",
        "image": "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop",
        "description": "Cordless vacuum with laser detection",
        "rating": 4.8,
        "reviewCount": 567,
        "reviews": []
    },
    {
        "id": 36,
        "name": "Philips Air Fryer XXL",
        "price": 16999,
        "category": "Appliances",
        "image": "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",
        "description": "Large capacity air fryer with Smart Tech",
        "rating": 4.6,
        "reviewCount": 789,
        "reviews": []
    },
    {
        "id": 37,
        "name": "Canon EOS R6",
        "price": 214999,
        "category": "Cameras",
        "image": "https://images.unsplash.com/photo-1606980707002-94e5e97b8b99?w=400&h=400&fit=crop",
        "description": "Full-frame mirrorless camera",
        "rating": 4.9,
        "reviewCount": 312,
        "reviews": []
    },
    {
        "id": 38,
        "name": "Sony Alpha a7 IV",
        "price": 234999,
        "category": "Cameras",
        "image": "https://images.unsplash.com/photo-1606941639578-92bbb2a89c3f?w=400&h=400&fit=crop",
        "description": "Professional hybrid camera for photo/video",
        "rating": 4.9,
        "reviewCount": 278,
        "reviews": []
    },
    {
        "id": 39,
        "name": "iPad Pro 12.9-inch",
        "price": 109900,
        "category": "Tablets",
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
        "description": "M2 chip, Liquid Retina XDR display",
        "rating": 4.8,
        "reviewCount": 623,
        "reviews": []
    },
    {
        "id": 40,
        "name": "Samsung Galaxy Tab S9",
        "price": 74999,
        "category": "Tablets",
        "image": "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop",
        "description": "Premium Android tablet with S Pen",
        "rating": 4.6,
        "reviewCount": 412,
        "reviews": []
    },
    {
        "id": 41,
        "name": "Microsoft Surface Pro 9",
        "price": 89999,
        "category": "Tablets",
        "image": "https://images.unsplash.com/photo-1585789575743-074e2d1d5e76?w=400&h=400&fit=crop",
        "description": "2-in-1 tablet with full Windows",
        "rating": 4.5,
        "reviewCount": 289,
        "reviews": []
    },
    {
        "id": 42,
        "name": "Amazon Fire HD 10",
        "price": 14999,
        "category": "Tablets",
        "image": "https://images.unsplash.com/photo-1585790413555-135a6c3e74df?w=400&h=400&fit=crop",
        "description": "Budget tablet with Alexa",
        "rating": 4.2,
        "reviewCount": 567,
        "reviews": []
    },
    {
        "id": 43,
        "name": "Lenovo Tab P11 Pro",
        "price": 44999,
        "category": "Tablets",
        "image": "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop",
        "description": "OLED display tablet for entertainment",
        "rating": 4.4,
        "reviewCount": 234,
        "reviews": []
    },
    {
        "id": 44,
        "name": "PlayStation 5",
        "price": 54990,
        "category": "Gaming",
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
        "description": "Next-gen gaming console with 4K graphics",
        "rating": 4.9,
        "reviewCount": 2341,
        "reviews": [
            {
                "reviewer": "Arjun Mehta",
                "rating": 5,
                "comment": "Best gaming experience!",
                "date": "2026-01-12"
            }
        ]
    },
    {
        "id": 45,
        "name": "Xbox Series X",
        "price": 52990,
        "category": "Gaming",
        "image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop",
        "description": "Powerful gaming console with Game Pass",
        "rating": 4.8,
        "reviewCount": 1876,
        "reviews": []
    },
    {
        "id": 46,
        "name": "Nintendo Switch OLED",
        "price": 34990,
        "category": "Gaming",
        "image": "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop",
        "description": "Hybrid console with vibrant OLED screen",
        "rating": 4.7,
        "reviewCount": 1523,
        "reviews": []
    },
    {
        "id": 47,
        "name": "Logitech G502 Hero",
        "price": 4999,
        "category": "Gaming",
        "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
        "description": "High-performance gaming mouse",
        "rating": 4.7,
        "reviewCount": 789,
        "reviews": []
    },
    {
        "id": 48,
        "name": "Razer BlackWidow V3",
        "price": 11999,
        "category": "Gaming",
        "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=400&fit=crop",
        "description": "Mechanical gaming keyboard with RGB",
        "rating": 4.6,
        "reviewCount": 645,
        "reviews": []
    },
    {
        "id": 49,
        "name": "Adjustable Dumbbells Set",
        "price": 7999,
        "category": "Fitness",
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop",
        "description": "5-25kg adjustable dumbbells for home gym",
        "rating": 4.5,
        "reviewCount": 423,
        "reviews": []
    },
    {
        "id": 50,
        "name": "Yoga Mat Premium",
        "price": 1999,
        "category": "Fitness",
        "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
        "description": "Eco-friendly non-slip yoga mat",
        "rating": 4.4,
        "reviewCount": 678,
        "reviews": []
    },
    {
        "id": 51,
        "name": "Resistance Bands Set",
        "price": 1499,
        "category": "Fitness",
        "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop",
        "description": "5-piece resistance band set for strength training",
        "rating": 4.3,
        "reviewCount": 534,
        "reviews": []
    },
    {
        "id": 52,
        "name": "Treadmill Electric",
        "price": 34999,
        "category": "Fitness",
        "image": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=400&fit=crop",
        "description": "Folding treadmill with digital display",
        "rating": 4.2,
        "reviewCount": 298,
        "reviews": []
    },
    {
        "id": 53,
        "name": "Protein Shaker Bottle",
        "price": 499,
        "category": "Fitness",
        "image": "https://images.unsplash.com/photo-1534367990171-3b3b978db861?w=400&h=400&fit=crop",
        "description": "Leak-proof shaker with mixing ball",
        "rating": 4.1,
        "reviewCount": 891,
        "reviews": []
    },
    {
        "id": 54,
        "name": "Levis Men's Jeans",
        "price": 2999,
        "category": "Fashion",
        "image": "https://images.unsplash.com/photo-1542272617-08f08630329e?w=400&h=400&fit=crop",
        "description": "Classic fit denim jeans",
        "rating": 4.5,
        "reviewCount": 1205,
        "reviews": []
    },
    {
        "id": 55,
        "name": "Cotton T-Shirt Pack",
        "price": 999,
        "category": "Fashion",
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        "description": "Pack of 3 premium cotton tees",
        "rating": 4.3,
        "reviewCount": 890,
        "reviews": []
    },
    {
        "id": 56,
        "name": "Leather Wallet",
        "price": 1499,
        "category": "Fashion",
        "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
        "description": "Genuine leather bifold wallet",
        "rating": 4.7,
        "reviewCount": 560,
        "reviews": []
    },
    {
        "id": 57,
        "name": "Modern Table Lamp",
        "price": 2499,
        "category": "Decor",
        "image": "https://images.unsplash.com/photo-1507473888900-52e1ad145986?w=400&h=400&fit=crop",
        "description": "Minimalist LED table lamp",
        "rating": 4.6,
        "reviewCount": 340,
        "reviews": []
    },
    {
        "id": 58,
        "name": "Wall Art Set",
        "price": 3999,
        "category": "Decor",
        "image": "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=400&h=400&fit=crop",
        "description": "Set of 3 abstract canvas prints",
        "rating": 4.4,
        "reviewCount": 210,
        "reviews": []
    },
    {
        "id": 59,
        "name": "Drone with Camera",
        "price": 15999,
        "category": "Gadgets",
        "image": "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop",
        "description": "HD camera drone with GPS",
        "rating": 4.5,
        "reviewCount": 450,
        "reviews": []
    },
    {
        "id": 60,
        "name": "VR Headset",
        "price": 29999,
        "category": "Gadgets",
        "image": "https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?w=400&h=400&fit=crop",
        "description": "Immersive virtual reality headset",
        "rating": 4.7,
        "reviewCount": 320,
        "reviews": []
    },
    {
        "id": 61,
        "name": "Mechanical Keyboard",
        "price": 4500,
        "category": "Gadgets",
        "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=400&fit=crop",
        "description": "RGB backlit mechanical keyboard",
        "rating": 4.6,
        "reviewCount": 670,
        "reviews": []
    },
    {
        "id": 62,
        "name": "Smart Doorbell",
        "price": 5999,
        "category": "Home",
        "image": "https://images.unsplash.com/photo-1558002038-1091a1661116?w=400&h=400&fit=crop",
        "description": "Video doorbell with wifi",
        "rating": 4.4,
        "reviewCount": 510,
        "reviews": []
    },
    {
        "id": 63,
        "name": "Robot Vacuum",
        "price": 18999,
        "category": "Home",
        "image": "https://images.unsplash.com/photo-1563720223523-491ff04651de?w=400&h=400&fit=crop",
        "description": "Smart robot vacuum cleaner",
        "rating": 4.5,
        "reviewCount": 890,
        "reviews": []
    },
    {
        "id": 64,
        "name": "Gaming Chair",
        "price": 12999,
        "category": "Gaming",
        "image": "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop",
        "description": "Ergonomic gaming chair with lumbar support",
        "rating": 4.6,
        "reviewCount": 430,
        "reviews": []
    },
    {
        "id": 65,
        "name": "Wireless Charger",
        "price": 1999,
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
        "description": "Fast wireless charging pad",
        "rating": 4.3,
        "reviewCount": 760,
        "reviews": []
    },
    {
        "id": 66,
        "name": "Laptop Sleeve",
        "price": 999,
        "category": "Accessories",
        "image": "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
        "description": "Protective sleeve for 15-inch laptops",
        "rating": 4.4,
        "reviewCount": 540,
        "reviews": []
    },
    {
        "id": 67,
        "name": "Action Camera",
        "price": 8999,
        "category": "Cameras",
        "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
        "description": "4K action camera waterproof",
        "rating": 4.5,
        "reviewCount": 380,
        "reviews": []
    },
    {
        "id": 68,
        "name": "Instant Camera",
        "price": 5499,
        "category": "Cameras",
        "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
        "description": "Instant print camera retro style",
        "rating": 4.7,
        "reviewCount": 620,
        "reviews": []
    }
];

/**
 * MODULE IV & VIII: Load products using Fetch API with async/await
 * Demonstrates: Fetch API, Promise handling, async/await, error handling
 */
async function loadProducts() {
    try {
        // MODULE IV: Fetch API to load JSON data
        const response = await fetch('./data/products.json');

        // Error handling for failed fetch
        if (!response.ok) {
            throw new Error('Failed to load products');
        }

        const data = await response.json();

        // MODULE IX: map() - Transform JSON objects into Product instances
        const products = data.products.map(item => {
            return new Product(
                item.id,
                item.name,
                item.price,
                item.category,
                item.image,
                item.description,
                item.rating,       // Pass rating
                item.reviewCount,  // Pass reviewCount
                item.reviews       // Pass reviews
            );
        });

        return products;
    } catch (error) {
        console.error('Error loading products (using fallback):', error);

        // Return fallback data if fetch fails
        return PRODUCTS_DATA.map(item => {
            return new Product(
                item.id,
                item.name,
                item.price,
                item.category,
                item.image,
                item.description,
                item.rating,       // Pass rating
                item.reviewCount,  // Pass reviewCount
                item.reviews       // Pass reviews
            );
        });
    }
}

/**
 * Alternative: Load products using .then() syntax (Module IV)
 * Demonstrates: Promise chaining with .then()
 */
function loadProductsWithThen() {
    // MODULE IV: Fetch API with .then() and .catch()
    return fetch('./data/products.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load products');
            }
            return response.json();
        })
        .then(data => {
            // MODULE IX: map() to transform data
            return data.products.map(item => new Product(
                item.id, item.name, item.price,
                item.category, item.image, item.description
            ));
        })
        .catch(error => {
            console.error('Error:', error);
            // Return fallback
            return PRODUCTS_DATA.map(item => new Product(
                item.id, item.name, item.price,
                item.category, item.image, item.description
            ));
        });
}

/**
 * MODULE VI: Factory Function for creating Product objects
 * Demonstrates: Factory pattern, return object
 */
function createProduct(productData) {
    // MODULE III: Destructuring assignment
    const { id, name, price, category, image, description } = productData;

    return {
        id,
        name,
        price,
        category,
        image,
        description,
        getFormattedPrice() {
            return `₹${price.toLocaleString('en-IN')}`;
        },
        getSummary() {
            return `${name} - ₹${price}`;
        }
    };
}

// MODULE X: Export functions for use in other modules
export { Product, loadProducts, loadProductsWithThen, createProduct };
