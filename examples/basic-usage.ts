import SchemaFactory from '../index.js';

// Example 1: Basic schema inference
console.log('=== Basic Schema Inference ===');

const basicDocuments = [
  { name: 'John', age: 30, city: 'New York' },
  { name: 'Jane', age: 25, city: 'Los Angeles' },
  { name: 'Bob', age: 35, active: true }
];

const basicFactory = new SchemaFactory(basicDocuments);
const basicSchema = basicFactory.inferSchema();

console.log('Documents:', JSON.stringify(basicDocuments, null, 2));
console.log('Inferred Schema:', JSON.stringify(basicSchema, null, 2));

// Example 2: Field value extraction
console.log('\n=== Field Value Extraction ===');

const names = basicFactory.getFieldValues('name');
const ages = basicFactory.getFieldValues('age');
const cities = basicFactory.getFieldValues('city');

console.log('All names:', names);
console.log('All ages:', ages);
console.log('All cities:', cities);

// Example 3: Nested objects
console.log('\n=== Nested Objects ===');

const nestedDocuments = [
  {
    user: {
      name: 'John',
      address: {
        street: '123 Main St',
        city: 'New York',
        coordinates: {
          lat: 40.7128,
          lng: -74.0060
        }
      }
    },
    orders: [
      { id: 1, amount: 100, items: ['laptop', 'mouse'] },
      { id: 2, amount: 200, items: ['keyboard'] }
    ]
  },
  {
    user: {
      name: 'Jane',
      address: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        coordinates: {
          lat: 34.0522,
          lng: -118.2437
        }
      }
    },
    orders: [
      { id: 3, amount: 150, items: ['monitor'] }
    ]
  }
];

const nestedFactory = new SchemaFactory(nestedDocuments);
const nestedSchema = nestedFactory.inferSchema();

console.log('Nested Documents:', JSON.stringify(nestedDocuments, null, 2));
console.log('Nested Schema:', JSON.stringify(nestedSchema, null, 2));

// Extract nested field values
const userNames = nestedFactory.getFieldValues('user.name');
const streets = nestedFactory.getFieldValues('user.address.street');
const latitudes = nestedFactory.getFieldValues('user.address.coordinates.lat');
const orderAmounts = nestedFactory.getFieldValues('orders.amount');
const allItems = nestedFactory.getFieldValues('orders.items');

console.log('User names:', userNames);
console.log('Streets:', streets);
console.log('Latitudes:', latitudes);
console.log('Order amounts:', orderAmounts);
console.log('All items:', allItems);
