# Product API - AWS Serverless Solution

## Overview

This project implements a complete serverless REST API for managing product data using AWS services. The API provides full CRUD operations for products with flexible JSON schema support, built using AWS CDK for infrastructure as code.

## Architecture

### AWS Services Used
- **API Gateway**: REST API endpoints with CORS support
- **AWS Lambda**: Serverless functions for business logic (Node.js 18.x)
- **DynamoDB**: NoSQL database with auto-scaling enabled
- **CloudWatch**: Logging and monitoring
- **IAM**: Security and permissions

### Infrastructure Components
- **DynamoDB Table**: `Products-102420251322`
  - Primary Key: `id` (String)
  - Provisioned billing mode with auto-scaling (1-10 capacity units)
  - Read and write capacity auto-scaling enabled
- **Lambda Functions**: 5 functions for different operations
- **API Gateway**: REST API with proper CORS configuration
- **IAM Roles**: Least privilege access for Lambda functions

## API Endpoints

### Base URL
```
https://pw77y8arn8.execute-api.us-east-1.amazonaws.com/prod/
```

### Endpoints

#### 1. List Products
- **Method**: `GET /products`
- **Description**: Retrieve all products with pagination support
- **Query Parameters**:
  - `limit` (optional): Number of items per page (default: 20, max: 100)
  - `lastEvaluatedKey` (optional): Pagination token for next page
- **Response**: List of products with pagination metadata

#### 2. Get Product by ID
- **Method**: `GET /products/{id}`
- **Description**: Retrieve a specific product by its ID
- **Path Parameters**:
  - `id`: Product UUID
- **Response**: Single product object or 404 if not found

#### 3. Create Product
- **Method**: `POST /products`
- **Description**: Create a new product
- **Required Fields**: `name`, `category`, `brand`
- **Optional Fields**: `attributes` (flexible JSON object)
- **Response**: Created product with generated ID and timestamps

#### 4. Update Product
- **Method**: `PUT /products/{id}`
- **Description**: Update an existing product
- **Path Parameters**: `id`: Product UUID
- **Body**: Product data (validates required fields if provided)
- **Response**: Updated product object or 404 if not found

#### 5. Delete Product
- **Method**: `DELETE /products/{id}`
- **Description**: Delete a product
- **Path Parameters**: `id`: Product UUID
- **Response**: 204 No Content on success, 404 if not found

## Data Model

### Product Schema
```json
{
  "id": "string (UUID, auto-generated)",
  "name": "string (required)",
  "category": "string (required)",
  "brand": "string (required)",
  "created_at": "string (ISO 8601, auto-generated)",
  "updated_at": "string (ISO 8601, auto-updated)",
  "attributes": {
    "price": "number (optional)",
    "description": "string (optional)",
    "specifications": "object (optional)",
    "tags": "array (optional)",
    "in_stock": "boolean (optional)"
  }
}
```

### Sample Product
```json
{
  "id": "4f735da4-f144-4743-92b9-51b0709eadc6",
  "name": "Wireless Bluetooth Headphones",
  "category": "Electronics",
  "brand": "TechSound",
  "created_at": "2025-10-24T17:32:40.173Z",
  "updated_at": "2025-10-24T17:32:40.173Z",
  "attributes": {
    "price": 199.99,
    "description": "High-quality wireless headphones with active noise cancellation",
    "specifications": {
      "battery_life": "30 hours",
      "connectivity": "Bluetooth 5.0",
      "weight": "250g",
      "color": "Black"
    },
    "tags": ["wireless", "noise-cancelling", "premium"],
    "in_stock": true
  }
}
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

## Sample Data

The system includes 5 sample products across different categories:
1. **Wireless Bluetooth Headphones** (Electronics)
2. **Organic Cotton T-Shirt** (Clothing)
3. **Smart Fitness Watch** (Electronics)
4. **Ceramic Coffee Mug** (Home & Kitchen)
5. **Yoga Mat Premium** (Sports & Fitness)

## Testing

### Running Tests
```bash
# Make the test script executable
chmod +x test-api.sh

# Run comprehensive API tests
./test-api.sh
```

### Manual Testing Examples

#### Create a Product
```bash
curl -X POST "https://pw77y8arn8.execute-api.us-east-1.amazonaws.com/prod/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Laptop",
    "category": "Electronics",
    "brand": "TechGaming",
    "attributes": {
      "price": 1299.99,
      "description": "High-performance gaming laptop",
      "specifications": {
        "processor": "Intel i7",
        "graphics": "RTX 4060",
        "ram": "16GB",
        "storage": "1TB SSD"
      }
    }
  }'
```

#### List Products
```bash
curl -X GET "https://pw77y8arn8.execute-api.us-east-1.amazonaws.com/prod/products"
```

## Deployment

### Prerequisites
- AWS CLI configured with appropriate permissions
- Node.js 18.x or later
- AWS CDK CLI installed

### Deploy Infrastructure
```bash
cd infrastructure
npm install
npx cdk bootstrap  # First time only
npx cdk deploy --require-approval never
```

### Populate Sample Data
```bash
cd infrastructure/scripts
npm install
node populate-sample-data.js
```

## Project Structure

```
product-api-102420251322/
├── README.md                          # This documentation
├── test-api.sh                        # API testing script
├── infrastructure/                    # CDK infrastructure code
│   ├── lib/
│   │   └── infrastructure-stack.ts    # Main CDK stack
│   ├── bin/
│   │   └── infrastructure.ts          # CDK app entry point
│   ├── lambda/                        # Lambda function code
│   │   ├── utils.js                   # Shared utilities
│   │   ├── listProducts.js            # GET /products
│   │   ├── getProduct.js              # GET /products/{id}
│   │   ├── createProduct.js           # POST /products
│   │   ├── updateProduct.js           # PUT /products/{id}
│   │   ├── deleteProduct.js           # DELETE /products/{id}
│   │   └── package.json               # Lambda dependencies
│   ├── scripts/
│   │   ├── populate-sample-data.js    # Sample data generator
│   │   └── package.json               # Script dependencies
│   ├── package.json                   # CDK dependencies
│   └── cdk.json                       # CDK configuration
├── specs/                             # Project specifications
│   ├── requirements.md                # Requirements document
│   ├── design.md                      # Technical design
│   └── tasks.md                       # Implementation tasks
└── tasks/
    └── development-task.md             # Development task description
```

## Features Implemented

### ✅ Core Requirements
- [x] REST API for product data access
- [x] Flexible JSON schema support
- [x] DynamoDB storage with auto-scaling
- [x] Sample data generation and population
- [x] Full CRUD operations (Create, Read, Update, Delete)

### ✅ Technical Features
- [x] Serverless architecture using AWS Lambda
- [x] API Gateway with CORS support
- [x] Input validation and error handling
- [x] Consistent JSON response format
- [x] Pagination support for list operations
- [x] Auto-generated UUIDs and timestamps
- [x] Infrastructure as Code using AWS CDK
- [x] Comprehensive logging and monitoring

### ✅ Security & Best Practices
- [x] IAM roles with least privilege access
- [x] Input sanitization and validation
- [x] Proper error handling without exposing internals
- [x] CORS configuration for web applications
- [x] Rate limiting through API Gateway
- [x] CloudWatch logging for debugging

## Performance Characteristics

- **API Response Time**: < 500ms for single product queries
- **List Operations**: < 2 seconds for paginated results
- **Auto-scaling**: DynamoDB scales from 1-10 capacity units based on utilization
- **Availability**: Multi-AZ deployment with AWS managed services

## Monitoring and Logging

- **CloudWatch Logs**: All Lambda functions log to CloudWatch
- **API Gateway Metrics**: Request/response metrics and error rates
- **DynamoDB Metrics**: Read/write capacity utilization
- **Lambda Metrics**: Duration, error rate, and concurrency

## Cost Optimization

- **Serverless Architecture**: Pay only for actual usage
- **DynamoDB Auto-scaling**: Scales capacity based on demand
- **Lambda Provisioned Concurrency**: Not enabled (cold starts acceptable)
- **CloudWatch Log Retention**: 2 years retention policy

## Future Enhancements

Potential improvements for production use:
- Authentication and authorization (API Keys, Cognito, etc.)
- Advanced search and filtering capabilities
- Caching layer (ElastiCache or API Gateway caching)
- Database indexes for optimized queries
- Batch operations for bulk data management
- API versioning strategy
- Enhanced monitoring and alerting
- Backup and disaster recovery procedures

## Support

For issues or questions about this implementation, refer to:
- CloudWatch logs for runtime errors
- API Gateway execution logs for request/response debugging
- DynamoDB metrics for performance analysis
- CDK documentation for infrastructure modifications
