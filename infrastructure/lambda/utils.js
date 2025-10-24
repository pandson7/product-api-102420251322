const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand, DeleteCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.TABLE_NAME;

// Response helpers
const createResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key',
  },
  body: JSON.stringify(body),
});

const successResponse = (data, message = 'Operation completed successfully') => 
  createResponse(200, { success: true, data, message });

const errorResponse = (statusCode, code, message) => 
  createResponse(statusCode, { success: false, error: { code, message } });

// Validation helpers
const validateProduct = (product) => {
  const errors = [];
  
  if (!product.name || typeof product.name !== 'string' || product.name.trim() === '') {
    errors.push('Name is required and must be a non-empty string');
  }
  
  if (!product.category || typeof product.category !== 'string' || product.category.trim() === '') {
    errors.push('Category is required and must be a non-empty string');
  }
  
  if (!product.brand || typeof product.brand !== 'string' || product.brand.trim() === '') {
    errors.push('Brand is required and must be a non-empty string');
  }
  
  return errors;
};

// Database operations
const getProduct = async (id) => {
  const command = new GetCommand({
    TableName: TABLE_NAME,
    Key: { id },
  });
  
  const result = await docClient.send(command);
  return result.Item;
};

const createProduct = async (productData) => {
  const now = new Date().toISOString();
  const product = {
    id: uuidv4(),
    name: productData.name.trim(),
    category: productData.category.trim(),
    brand: productData.brand.trim(),
    created_at: now,
    updated_at: now,
    attributes: productData.attributes || {},
  };
  
  const command = new PutCommand({
    TableName: TABLE_NAME,
    Item: product,
  });
  
  await docClient.send(command);
  return product;
};

const updateProduct = async (id, updateData) => {
  const now = new Date().toISOString();
  
  const updateExpression = [];
  const expressionAttributeNames = {};
  const expressionAttributeValues = {};
  
  if (updateData.name) {
    updateExpression.push('#name = :name');
    expressionAttributeNames['#name'] = 'name';
    expressionAttributeValues[':name'] = updateData.name.trim();
  }
  
  if (updateData.category) {
    updateExpression.push('category = :category');
    expressionAttributeValues[':category'] = updateData.category.trim();
  }
  
  if (updateData.brand) {
    updateExpression.push('brand = :brand');
    expressionAttributeValues[':brand'] = updateData.brand.trim();
  }
  
  if (updateData.attributes) {
    updateExpression.push('attributes = :attributes');
    expressionAttributeValues[':attributes'] = updateData.attributes;
  }
  
  updateExpression.push('updated_at = :updated_at');
  expressionAttributeValues[':updated_at'] = now;
  
  const command = new UpdateCommand({
    TableName: TABLE_NAME,
    Key: { id },
    UpdateExpression: `SET ${updateExpression.join(', ')}`,
    ExpressionAttributeNames: Object.keys(expressionAttributeNames).length > 0 ? expressionAttributeNames : undefined,
    ExpressionAttributeValues: expressionAttributeValues,
    ReturnValues: 'ALL_NEW',
  });
  
  const result = await docClient.send(command);
  return result.Attributes;
};

const deleteProduct = async (id) => {
  const command = new DeleteCommand({
    TableName: TABLE_NAME,
    Key: { id },
    ReturnValues: 'ALL_OLD',
  });
  
  const result = await docClient.send(command);
  return result.Attributes;
};

const listProducts = async (limit = 20, lastEvaluatedKey = null) => {
  const params = {
    TableName: TABLE_NAME,
    Limit: Math.min(limit, 100),
  };
  
  if (lastEvaluatedKey) {
    params.ExclusiveStartKey = lastEvaluatedKey;
  }
  
  const command = new ScanCommand(params);
  
  const result = await docClient.send(command);
  return {
    items: result.Items || [],
    lastEvaluatedKey: result.LastEvaluatedKey,
  };
};

module.exports = {
  createResponse,
  successResponse,
  errorResponse,
  validateProduct,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  listProducts,
};
