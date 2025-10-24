#!/bin/bash

# Product API Testing Script
# This script demonstrates all the API endpoints and their functionality

API_URL="https://pw77y8arn8.execute-api.us-east-1.amazonaws.com/prod"

echo "=== Product API Testing ==="
echo "API URL: $API_URL"
echo ""

echo "1. Testing GET /products (List all products)"
echo "Request: GET $API_URL/products"
curl -X GET "$API_URL/products" -H "Content-Type: application/json" | jq '.'
echo ""
echo ""

echo "2. Testing GET /products/{id} (Get specific product)"
# Get the first product ID from the list
PRODUCT_ID=$(curl -s -X GET "$API_URL/products" -H "Content-Type: application/json" | jq -r '.data.products[0].id')
echo "Request: GET $API_URL/products/$PRODUCT_ID"
curl -X GET "$API_URL/products/$PRODUCT_ID" -H "Content-Type: application/json" | jq '.'
echo ""
echo ""

echo "3. Testing POST /products (Create new product)"
echo "Request: POST $API_URL/products"
NEW_PRODUCT_RESPONSE=$(curl -s -X POST "$API_URL/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Smartphone",
    "category": "Electronics",
    "brand": "TestBrand",
    "attributes": {
      "price": 699.99,
      "description": "Latest smartphone with advanced features",
      "specifications": {
        "screen": "6.1 inch OLED",
        "storage": "128GB",
        "camera": "48MP Triple Camera",
        "battery": "4000mAh"
      },
      "tags": ["smartphone", "mobile", "latest"]
    }
  }')

echo "$NEW_PRODUCT_RESPONSE" | jq '.'
NEW_PRODUCT_ID=$(echo "$NEW_PRODUCT_RESPONSE" | jq -r '.data.id')
echo ""
echo ""

echo "4. Testing PUT /products/{id} (Update product)"
echo "Request: PUT $API_URL/products/$NEW_PRODUCT_ID"
curl -X PUT "$API_URL/products/$NEW_PRODUCT_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Smartphone Pro",
    "category": "Electronics",
    "brand": "TestBrand",
    "attributes": {
      "price": 799.99,
      "description": "Latest smartphone with advanced features - Pro Edition",
      "specifications": {
        "screen": "6.1 inch OLED",
        "storage": "256GB",
        "camera": "48MP Triple Camera with AI",
        "battery": "4500mAh"
      },
      "tags": ["smartphone", "mobile", "latest", "pro"]
    }
  }' | jq '.'
echo ""
echo ""

echo "5. Testing DELETE /products/{id} (Delete product)"
echo "Request: DELETE $API_URL/products/$NEW_PRODUCT_ID"
curl -X DELETE "$API_URL/products/$NEW_PRODUCT_ID" -H "Content-Type: application/json"
echo ""
echo "Status: Product deleted (204 No Content)"
echo ""

echo "6. Testing error handling - Get deleted product"
echo "Request: GET $API_URL/products/$NEW_PRODUCT_ID"
curl -X GET "$API_URL/products/$NEW_PRODUCT_ID" -H "Content-Type: application/json" | jq '.'
echo ""
echo ""

echo "7. Testing validation - Create product with missing fields"
echo "Request: POST $API_URL/products (missing brand)"
curl -X POST "$API_URL/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Invalid Product",
    "category": "Electronics"
  }' | jq '.'
echo ""
echo ""

echo "=== API Testing Complete ==="
echo ""
echo "Summary of available endpoints:"
echo "- GET    /products       - List all products with pagination"
echo "- GET    /products/{id}  - Get specific product by ID"
echo "- POST   /products       - Create new product"
echo "- PUT    /products/{id}  - Update existing product"
echo "- DELETE /products/{id}  - Delete product"
echo ""
echo "All endpoints support CORS and return JSON responses with consistent structure:"
echo "Success: {\"success\": true, \"data\": {...}, \"message\": \"...\"}"
echo "Error:   {\"success\": false, \"error\": {\"code\": \"...\", \"message\": \"...\"}}"
