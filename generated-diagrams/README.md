# Product API - Architecture Diagrams

This directory contains AWS architecture diagrams for the Product API serverless system.

## Generated Diagrams

### 1. product-api-architecture.png
**Basic Serverless Architecture Overview**
- Shows the high-level serverless architecture
- Client → API Gateway → Lambda Functions → DynamoDB
- Includes CloudWatch monitoring connections
- Left-to-right flow diagram

### 2. product-api-detailed-flow.png
**Detailed Data Flow Architecture**
- Comprehensive view of all API endpoints and operations
- Shows specific Lambda functions for each HTTP method:
  - GET /products (List with pagination)
  - GET /products/{id} (Get specific product)
  - POST /products (Create with validation)
  - PUT /products/{id} (Update product)
  - DELETE /products/{id} (Delete product)
- Includes IAM roles and security layer
- Top-to-bottom flow diagram

### 3. product-api-deployment.png
**Deployment and Infrastructure Architecture**
- Shows the deployment pipeline using AWS CDK
- Infrastructure as Code approach with CloudFormation
- Includes monitoring, security, and access control components
- Demonstrates the relationship between development tools and runtime infrastructure

## Architecture Components

### API Gateway
- REST API with CORS enabled
- Request routing to appropriate Lambda functions
- API throttling and key management

### Lambda Functions
- Node.js 18.x runtime
- Auto-scaling serverless compute
- Individual functions for each API operation
- CloudWatch integration for logging and metrics

### DynamoDB
- Products table with flexible JSON schema
- Primary key: `id` (String)
- On-demand billing model
- Supports product attributes: name, category, brand, timestamps, and flexible attributes

### Security & Monitoring
- IAM roles for least-privilege access
- CloudWatch Logs for application logging
- CloudWatch Metrics for performance monitoring
- API Gateway throttling and authentication

## File Locations
All diagrams are stored in:
`/home/pandson/echo-architect-artifacts/product-api-102420251322/generated-diagrams/generated-diagrams/`

## Design Specifications
Based on technical design document:
`/home/pandson/echo-architect-artifacts/product-api-102420251322/specs/design.md`
