import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
    await connectDB();
    const products = await Product.find({});
    await Product.deleteMany();
    await Product.insertMany([
    {
        title: "Blue T-Shirt",
        description: "Comfortable cotton blue t-shirt for everyday wear.",
        price: 19.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Clothing"
    },
    {
        title: "Red Dress",
        description: "Elegant red dress perfect for parties and occasions.",
        price: 29.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Clothing"
    },
    {
        title: "Green Sneakers",
        description: "Stylish green sneakers with cushioned sole.",
        price: 39.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Footwear"
    },
    {
        title: "Black Hoodie",
        description: "Warm black hoodie with soft fleece lining.",
        price: 34.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Clothing"
    },
    {
        title: "White Sneakers",
        description: "Classic white sneakers for casual outfits.",
        price: 44.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Footwear"
    },
    {
        title: "Leather Wallet",
        description: "Premium leather wallet with multiple compartments.",
        price: 24.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Accessories"
    },
    {
        title: "Silver Watch",
        description: "Elegant silver wristwatch with stainless steel strap.",
        price: 79.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Accessories"
    },
    {
        title: "Gaming Mouse",
        description: "High precision gaming mouse with RGB lighting.",
        price: 49.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Bluetooth Speaker",
        description: "Portable speaker with deep bass and clear sound.",
        price: 59.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Wireless Earbuds",
        description: "Noise cancelling wireless earbuds with charging case.",
        price: 69.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Yoga Mat",
        description: "Non-slip yoga mat for workouts and meditation.",
        price: 21.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Fitness"
    },
    {
        title: "Running Shorts",
        description: "Breathable running shorts for sports activities.",
        price: 18.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Fitness"
    },
    {
        title: "Dumbbell Set",
        description: "Adjustable dumbbell set for home workouts.",
        price: 89.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Fitness"
    },
    {
        title: "Laptop Backpack",
        description: "Durable backpack with laptop compartment.",
        price: 39.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Bags"
    },
    {
        title: "Travel Suitcase",
        description: "Lightweight suitcase with spinner wheels.",
        price: 99.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Travel"
    },
    {
        title: "Sunglasses",
        description: "UV protected stylish sunglasses.",
        price: 22.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Accessories"
    },
    {
        title: "Denim Jacket",
        description: "Classic blue denim jacket for casual style.",
        price: 54.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Clothing"
    },
    {
        title: "Formal Shoes",
        description: "Elegant formal shoes for office and events.",
        price: 64.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Footwear"
    },
    {
        title: "Smartphone Stand",
        description: "Adjustable stand compatible with all smartphones.",
        price: 14.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Mechanical Keyboard",
        description: "RGB mechanical keyboard for gaming and work.",
        price: 89.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Coffee Mug",
        description: "Ceramic coffee mug with modern design.",
        price: 12.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home"
    },
    {
        title: "Desk Lamp",
        description: "LED desk lamp with adjustable brightness.",
        price: 27.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home"
    },
    {
        title: "Office Chair",
        description: "Ergonomic office chair with lumbar support.",
        price: 149.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Furniture"
    },
    {
        title: "Wooden Table",
        description: "Minimal wooden study table for workspace.",
        price: 199.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Furniture"
    },
    {
        title: "Bean Bag",
        description: "Comfortable bean bag for relaxing indoors.",
        price: 59.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Furniture"
    },
    {
        title: "Protein Shaker",
        description: "Leak-proof shaker bottle for gym supplements.",
        price: 9.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Fitness"
    },
    {
        title: "Basketball",
        description: "Durable basketball suitable for indoor and outdoor use.",
        price: 25.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Sports"
    },
    {
        title: "Football",
        description: "Professional quality football with soft grip.",
        price: 29.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Sports"
    },
    {
        title: "Cricket Bat",
        description: "Lightweight cricket bat for powerful shots.",
        price: 79.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Sports"
    },
    {
        title: "Water Bottle",
        description: "Insulated stainless steel water bottle.",
        price: 16.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Fitness"
    },
    {
        title: "Hair Dryer",
        description: "Compact hair dryer with multiple heat settings.",
        price: 34.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Beauty"
    },
    {
        title: "Face Wash",
        description: "Refreshing face wash suitable for all skin types.",
        price: 11.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Beauty"
    },
    {
        title: "Perfume",
        description: "Long-lasting fragrance with fresh notes.",
        price: 49.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Beauty"
    },
    {
        title: "Electric Kettle",
        description: "Fast boiling electric kettle for kitchen use.",
        price: 32.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home Appliances"
    },
    {
        title: "Air Fryer",
        description: "Healthy cooking air fryer with digital controls.",
        price: 119.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home Appliances"
    },
    {
        title: "Rice Cooker",
        description: "Automatic rice cooker with keep warm feature.",
        price: 54.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home Appliances"
    },
    {
        title: "Mixer Grinder",
        description: "Powerful mixer grinder for kitchen tasks.",
        price: 74.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home Appliances"
    },
    {
        title: "Gaming Chair",
        description: "Comfortable gaming chair with adjustable armrests.",
        price: 189.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Furniture"
    },
    {
        title: "Tablet",
        description: "Portable tablet perfect for entertainment and work.",
        price: 299.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Smart Watch",
        description: "Fitness tracking smartwatch with heart monitor.",
        price: 129.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Phone Case",
        description: "Shockproof mobile cover with stylish design.",
        price: 15.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Accessories"
    },
    {
        title: "Wireless Charger",
        description: "Fast wireless charger compatible with smartphones.",
        price: 26.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Canvas Shoes",
        description: "Lightweight canvas shoes for casual wear.",
        price: 34.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Footwear"
    },
    {
        title: "Winter Jacket",
        description: "Insulated winter jacket for cold weather.",
        price: 89.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Clothing"
    },
    {
        title: "Beanie Cap",
        description: "Soft wool beanie cap for winter fashion.",
        price: 13.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Accessories"
    },
    {
        title: "Study Lamp",
        description: "Energy efficient lamp for reading and study.",
        price: 19.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Home"
    },
    {
        title: "Notebook Set",
        description: "Premium notebook set for office and school.",
        price: 17.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Stationery"
    },
    {
        title: "Gel Pen Pack",
        description: "Smooth writing gel pens in multiple colors.",
        price: 8.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Stationery"
    },
    {
        title: "Portable Fan",
        description: "USB rechargeable portable cooling fan.",
        price: 23.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Electronics"
    },
    {
        title: "Camping Tent",
        description: "Waterproof camping tent for outdoor adventures.",
        price: 139.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Outdoor"
    },
    {
        title: "Sleeping Bag",
        description: "Warm and lightweight sleeping bag for travel.",
        price: 49.99,
        imageUrl: "https://picsum.photos/600/300",
        category: "Outdoor"
    }
    ]);

    return Response.json({ message: "Database seeded successfully" });

}