import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

await client.createCollection("items", {
  vectors: { size: 384, distance: "Cosine" },
});


let menuItems = [
    [
        "Pad Thai with Tofu",
        "Stir-fried rice noodles with tofu bean sprouts scallions and crushed peanuts in traditional tamarind sauce",
        "$13.95",
        "Noodles",
    ],
    [
        "Grilled Cauliflower Steak",
        "Thick-cut cauliflower grilled with lemon herb butter and served with seasonal vegetables",
        "$18.50",
        "Vegetarian Entrees",
    ],
    [
        "Mushroom Risotto",
        "Creamy arborio rice with mixed mushrooms parmesan truffle oil and fresh thyme",
        "$16.75",
        "Vegetarian",
    ],
    [
        "Tofu Bibimbap Bowl",
        "Korean rice bowl with seasoned vegetables crispy tofu fried egg and gochujang sauce",
        "$14.50",
        "Korean Bowls",
    ],
    [
        "Falafel Wrap",
        "Crispy chickpea fritters with hummus tahini cucumber tomato and pickled vegetables in warm pita",
        "$11.25",
        "Mediterranean",
    ],
    [
        "Crispy Avocado Tacos",
        "Three soft tacos with beer-battered avocado cabbage slaw chipotle aioli and fresh lime",
        "$13.00",
        "Tacos",
    ],
    [
        "Vegetable Curry",
        "Mixed vegetables in aromatic coconut curry sauce with jasmine rice and naan bread",
        "$12.95",
        "Indian Curries",
    ],
    [
        "Tofu Poke Bowl",
        "Marinated tofu with avocado edamame cucumber seaweed salad over sushi rice with spicy mayo",
        "$15.50",
        "Poke Bowls",
    ],
    [
        "Margherita Pizza",
        "Fresh mozzarella san marzano tomatoes basil and extra virgin olive oil on wood-fired crust",
        "$14.00",
        "Pizza",
    ],
    [
        "Paneer Tikka Masala",
        "Tandoori paneer cubes in creamy tomato sauce with aromatic spices served with basmati rice",
        "$15.95",
        "Indian Entrees",
    ],
    [
        "Greek Salad",
        "Romaine lettuce tomatoes cucumbers kalamata olives feta cheese red onion with lemon oregano dressing",
        "$10.50",
        "Salads",
    ],
    [
        "Hearts of Palm Roll",
        "Chilled hearts of palm tossed in lemon herb mayo on a toasted buttery roll served with chips",
        "$16.50",
        "Vegetarian Sandwiches",
    ],
    [
        "Quinoa Buddha Bowl",
        "Organic quinoa with roasted chickpeas kale sweet potato tahini dressing and hemp seeds",
        "$13.50",
        "Healthy Bowls",
    ],
    [
        "Mushroom Pho",
        "Traditional Vietnamese aromatic vegetable broth with rice noodles mixed mushrooms fresh herbs and lime",
        "$12.75",
        "Noodle Soups",
    ],
    [
        "Eggplant Parmesan",
        "Breaded eggplant layered with marinara mozzarella and parmesan served with pasta",
        "$15.25",
        "Italian Entrees",
    ],
    [
        "Zucchini Fritters",
        "Crispy herb-seasoned zucchini cakes with remoulade sauce and mixed greens",
        "$13.50",
        "Appetizers",
    ],
    [
        "Tofu Stir Fry",
        "Crispy tofu with broccoli bell peppers snap peas in garlic ginger sauce over steamed rice",
        "$12.50",
        "Vegetarian Entrees",
    ],
    [
        "Avocado & Cucumber Sushi Platter",
        "12 pieces of fresh avocado and cucumber rolls with wasabi pickled ginger and soy sauce",
        "$15.95",
        "Sushi",
    ],
    [
        "Caprese Sandwich",
        "Fresh mozzarella tomatoes basil pesto balsamic glaze on ciabatta bread",
        "$11.75",
        "Sandwiches",
    ],
    [
        "Tom Yum Vegetable Soup",
        "Spicy and sour Thai soup with tofu lemongrass galangal mushrooms and kaffir lime leaves",
        "$11.50",
        "Soups",
    ],
    [
        "Lentil Dal",
        "Red lentils simmered with turmeric cumin coriander served with rice and naan",
        "$11.95",
        "Vegan Entrees",
    ],
    [
        "Halloumi and Chips",
        "Beer-battered halloumi cheese with crispy fries malt vinegar and tartar sauce",
        "$16.00",
        "British Classics",
    ],
    [
        "Veggie Burger",
        "House-made black bean and quinoa patty with avocado sprouts tomato on brioche bun",
        "$13.25",
        "Burgers",
    ],
    [
        "Miso Ramen",
        "Rich miso broth with ramen noodles soft-boiled egg bamboo shoots nori and scallions",
        "$14.50",
        "Ramen",
    ],
    [
        "Stuffed Bell Peppers",
        "Roasted bell peppers filled with rice vegetables herbs and melted cheese",
        "$13.75",
        "Vegetarian Entrees",
    ],
    [
        "King Oyster Mushroom Risotto",
        "Pan-seared king oyster mushroom medallions over creamy parmesan risotto with white wine and lemon",
        "$19.50",
        "Vegetarian Specials",
    ],
    [
        "Spring Rolls",
        "Fresh rice paper rolls with vegetables tofu rice noodles herbs and peanut dipping sauce",
        "$8.95",
        "Appetizers",
    ],
    [
        "Fried Oyster Mushroom Po Boy",
        "Crispy fried oyster mushrooms with lettuce tomato pickles and remoulade on french bread",
        "$14.50",
        "Sandwiches",
    ],
    [
        "Portobello Mushroom Steak",
        "Grilled portobello cap marinated in balsamic with roasted vegetables and quinoa",
        "$14.95",
        "Vegan Entrees",
    ],
    [
        "Coconut Cauliflower Bites",
        "Crispy cauliflower florets breaded in shredded coconut served with sweet chili sauce",
        "$12.25",
        "Appetizers",
    ],
] as const;

// generate embeddings and prepare points
const points: any[] = [];
let idx = 0;

for (const menuItem of menuItems) {
  points.push({
    id: idx,
    vector: {
        text: `${menuItem[0]} ${menuItem[1]}`,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
      item_name: menuItem[0],
      description: menuItem[1],
      price: menuItem[2],
      category: menuItem[3],
    },
  });
  idx++;
}

// upsert points to collection
await client.upsert("items", { points });