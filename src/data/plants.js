import snakePlant from '../assets/snake_plant.png';
import spiderPlant from '../assets/spider_plant.png';
import peaceLily from '../assets/peace_lily.png';
import aloeVera from '../assets/aloe_vera.png';
import fiddleLeaf from '../assets/fiddle_leaf.png';

export const plants = [
    {
        id: 1,
        name: "Snake Plant",
        price: 15,
        category: "Air Purifying",
        image: snakePlant,
        description: "The Snake Plant is a hardy houseplant that's easy to care for and great for air purification."
    },
    {
        id: 2,
        name: "Spider Plant",
        price: 12,
        category: "Air Purifying",
        image: spiderPlant,
        description: "Spider Plants are known for their spider-like offshoots and air-cleaning properties."
    },
    {
        id: 3,
        name: "Peace Lily",
        price: 18,
        category: "Air Purifying",
        image: peaceLily,
        description: "Peace Lilies are beautiful flowering plants that thrive in low light conditions."
    },
    {
        id: 4,
        name: "Aloe Vera",
        price: 10,
        category: "Succulents",
        image: aloeVera,
        description: "Aloe Vera is a medicinal succulent known for its soothing gel and unique appearance."
    },
    {
        id: 5,
        name: "Jade Plant",
        price: 14,
        category: "Succulents",
        image: aloeVera, // Using placeholder
        description: "Jade Plants are popular succulents symbolizing good luck and prosperity."
    },
    {
        id: 6,
        name: "Fiddle Leaf Fig",
        price: 35,
        category: "Indoor",
        image: fiddleLeaf,
        description: "The Fiddle Leaf Fig is a stunning indoor tree with large, violin-shaped leaves."
    }
];
