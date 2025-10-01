# Schema Factory

A TypeScript library for inferring JSON schemas from document collections and extracting field values from nested object structures.

## Features

- Automatically infer schemas from collections of JSON documents
- Extract all values for specific field paths across document collections
- Support for nested objects and arrays

## Installation

```bash
npm install schema-factory
```

## Usage

### Basic Schema Inference

```typescript
import SchemaFactory from 'schema-factory';

const documents = [
  { name: 'John', age: 30, city: 'New York' },
  { name: 'Jane', age: 25, city: 'Los Angeles' },
  { name: 'Bob', age: 35 }
];

const factory = new SchemaFactory(documents);
const schema = factory.inferSchema();

console.log(schema);
// Output:
// {
//   name: 'string',
//   age: 'number',
//   city: 'string'
// }
```

### Working with Nested Objects

```typescript
const nestedDocuments = [
  {
    user: {
      name: 'John',
      address: {
        street: '123 Main St',
        city: 'New York'
      }
    },
    orders: [
      { id: 1, amount: 100 },
      { id: 2, amount: 200 }
    ]
  },
  {
    user: {
      name: 'Jane',
      address: {
        street: '456 Oak Ave',
        city: 'Los Angeles'
      }
    },
    orders: [
      { id: 3, amount: 150 }
    ]
  }
];

const factory = new SchemaFactory(nestedDocuments);
const schema = factory.inferSchema();

console.log(schema);
// Output:
// {
//   user: {
//     name: 'string',
//     address: {
//       street: 'string',
//       city: 'string'
//     }
//   },
//   orders: {
//     0: {
//       id: 'number',
//       amount: 'number'
//     }
//   }
// }
```

### Extracting Field Values

```typescript
const factory = new SchemaFactory(nestedDocuments);

// Extract all user names
const names = factory.getFieldValues('user.name');
console.log(names); // ['John', 'Jane']

// Extract all order amounts
const amounts = factory.getFieldValues('orders.amount');
console.log(amounts); // [100, 200, 150]

// Extract all cities
const cities = factory.getFieldValues('user.address.city');
console.log(cities); // ['New York', 'Los Angeles']
```

### Working with Arrays

```typescript
const arrayDocuments = [
  { tags: ['javascript', 'typescript', 'web'] },
  { tags: ['python', 'data-science'] },
  { tags: ['javascript', 'react'] }
];

const factory = new SchemaFactory(arrayDocuments);
const allTags = factory.getFieldValues('tags');
console.log(allTags); // ['javascript', 'typescript', 'web', 'python', 'data-science', 'react']
```

## API Reference

### SchemaFactory

#### Constructor

```typescript
new SchemaFactory(documents: any[])
```

Creates a new SchemaFactory instance with the provided documents.

**Parameters:**
- `documents` - Array of objects to analyze

#### Methods

##### inferSchema()

```typescript
inferSchema(): any | null
```

Infers the schema structure from the provided documents.

**Returns:**
- An object representing the inferred schema, or `null` if no documents are provided
- Each property in the schema represents the JavaScript type (`string`, `number`, `boolean`, `object`, etc.)

##### getFieldValues(path)

```typescript
getFieldValues(path: string): any[]
```

Extracts all values for a specific field path across all documents.

**Parameters:**
- `path` - Dot-notation path to the field (e.g., `'user.address.city'`)

**Returns:**
- Array of all values found at the specified path, with duplicates removed

## Path Syntax

The library supports dot-notation paths for accessing nested properties:

- `'name'` - Access top-level property
- `'user.name'` - Access nested property
- `'orders.amount'` - Access properties in arrays
- `'user.address.city'` - Deep nested access

## Examples

### Healthcare Data Schema Inference

```typescript
const patientRecords = [
  {
    patientId: 'P001',
    demographics: {
      name: 'John Doe',
      age: 45,
      gender: 'male'
    },
    conditions: [
      { code: 'I10', description: 'Hypertension' },
      { code: 'E11', description: 'Type 2 diabetes' }
    ]
  },
  {
    patientId: 'P002',
    demographics: {
      name: 'Jane Smith',
      age: 38,
      gender: 'female'
    },
    conditions: [
      { code: 'I10', description: 'Hypertension' }
    ]
  }
];

const factory = new SchemaFactory(patientRecords);
const schema = factory.inferSchema();
const allConditionCodes = factory.getFieldValues('conditions.code');
```

### E-commerce Product Analysis

```typescript
const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    categories: ['Electronics', 'Computers'],
    reviews: [
      { rating: 5, comment: 'Great product!' },
      { rating: 4, comment: 'Good value' }
    ]
  },
  {
    id: 2,
    name: 'Phone',
    price: 699.99,
    categories: ['Electronics', 'Mobile'],
    reviews: [
      { rating: 5, comment: 'Excellent' }
    ]
  }
];

const factory = new SchemaFactory(products);
const allRatings = factory.getFieldValues('reviews.rating');
const allCategories = factory.getFieldValues('categories');
```

## Development

### Building the Project

```bash
npm run build
```

### Development Mode

```bash
npm run dev
```

### Cleaning Build Files

```bash
npm run clean
```

## License

MIT

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Issues

If you encounter any issues or have suggestions for improvements, please file an issue on the GitHub repository.
