const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = 'Products-102420251322';

const sampleProducts = [
  {
    id: uuidv4(),
    name: 'Wireless Bluetooth Headphones',
    category: 'Electronics',
    brand: 'TechSound',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    attributes: {
      price: 199.99,
      description: 'High-quality wireless headphones with active noise cancellation',
      specifications: {
        battery_life: '30 hours',
        connectivity: 'Bluetooth 5.0',
        weight: '250g',
        color: 'Black'
      },
      tags: ['wireless', 'noise-cancelling', 'premium'],
      in_stock: true
    }
  },
  {
    id: uuidv4(),
    name: 'Organic Cotton T-Shirt',
    category: 'Clothing',
    brand: 'EcoWear',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    attributes: {
      price: 29.99,
      description: '100% organic cotton t-shirt, sustainably made',
      specifications: {
        material: '100% Organic Cotton',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White', 'Black', 'Navy'],
        care: 'Machine wash cold'
      },
      tags: ['organic', 'sustainable', 'casual'],
      in_stock: true
    }
  },
  {
    id: uuidv4(),
    name: 'Smart Fitness Watch',
    category: 'Electronics',
    brand: 'FitTech',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    attributes: {
      price: 299.99,
      description: 'Advanced fitness tracking with heart rate monitoring and GPS',
      specifications: {
        display: '1.4 inch AMOLED',
        battery_life: '7 days',
        water_resistance: '5ATM',
        sensors: ['Heart Rate', 'GPS', 'Accelerometer', 'Gyroscope']
      },
      tags: ['fitness', 'smart', 'waterproof'],
      in_stock: true
    }
  },
  {
    id: uuidv4(),
    name: 'Ceramic Coffee Mug',
    category: 'Home & Kitchen',
    brand: 'CoffeeCraft',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    attributes: {
      price: 15.99,
      description: 'Handcrafted ceramic mug perfect for your morning coffee',
      specifications: {
        capacity: '12 oz',
        material: 'Ceramic',
        dishwasher_safe: true,
        microwave_safe: true
      },
      tags: ['ceramic', 'handcrafted', 'coffee'],
      in_stock: true
    }
  },
  {
    id: uuidv4(),
    name: 'Yoga Mat Premium',
    category: 'Sports & Fitness',
    brand: 'ZenFit',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    attributes: {
      price: 79.99,
      description: 'Non-slip premium yoga mat with alignment guides',
      specifications: {
        dimensions: '72" x 24"',
        thickness: '6mm',
        material: 'TPE (Thermoplastic Elastomer)',
        weight: '2.5 lbs'
      },
      tags: ['yoga', 'non-slip', 'premium', 'eco-friendly'],
      in_stock: false
    }
  }
];

async function populateData() {
  console.log('Starting to populate sample data...');
  
  for (const product of sampleProducts) {
    try {
      const command = new PutCommand({
        TableName: TABLE_NAME,
        Item: product,
      });
      
      await docClient.send(command);
      console.log(`✅ Added product: ${product.name}`);
    } catch (error) {
      console.error(`❌ Failed to add product ${product.name}:`, error);
    }
  }
  
  console.log('✅ Sample data population completed!');
}

populateData().catch(console.error);
