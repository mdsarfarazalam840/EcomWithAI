import OpenAI from 'openai';
import connectDB from '@/lib/db';
import Product from '@/models/Product';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://integrate.api.nvidia.com/v1',
});

export async function POST(request) {
    try {
        const { query } = await request.json();
        await connectDB();

        const filler = ['the','and','for','not','you','can','with','but','all','any','has','had','get','was','are','got','let','use','its','our','buy','new','old','big','hot','low','top','way'];

        const words = query
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .split(/\s+/)
            .filter(w => w.length > 2 && !filler.includes(w));

        let category = null;

        try {
            const completion = await client.chat.completions.create({
                model: 'minimaxai/minimax-m2.7',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a product search assistant. Match the query to the best category from: Clothing, Footwear, Electronics, Fitness, Sports, Home, Beauty, Furniture, Accessories, Bags, Travel, Home Appliances, Stationery, Outdoor. Return ONLY JSON like {"category":"Name"} or {"category":null}.',
                    },
                    {
                        role: 'user',
                        content: 'jeans I want to wear',
                    },
                    {
                        role: 'assistant',
                        content: '{"category":"Clothing"}',
                    },
                    {
                        role: 'user',
                        content: query,
                    },
                ],
                temperature: 0.1,
                max_tokens: 64,
            });

            const aiText = completion.choices[0]?.message?.content?.trim();
            const parsed = JSON.parse(aiText.replace(/```json|```/g, '').trim());
            if (parsed.category) category = parsed.category;
        } catch {}

        const orConditions = [];

        if (category) {
            orConditions.push({ category: { $regex: `^${category}$`, $options: 'i' } });
        }

        words.forEach(w => {
            orConditions.push({
                $or: [
                    { title: { $regex: w, $options: 'i' } },
                    { description: { $regex: w, $options: 'i' } },
                ],
            });
        });

        const dbQuery = orConditions.length > 0 ? { $or: orConditions } : {};
        const products = await Product.find(dbQuery).limit(50);

        return new Response(JSON.stringify(products), { status: 200 });
    } catch (error) {
        console.error('Error in AI search:', error);
        return new Response('Failed to search products', { status: 500 });
    }
}
