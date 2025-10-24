const { successResponse, errorResponse, listProducts } = require('./utils');

exports.handler = async (event) => {
  try {
    console.log('List products request:', JSON.stringify(event, null, 2));
    
    const queryParams = event.queryStringParameters || {};
    const limit = parseInt(queryParams.limit) || 20;
    const lastEvaluatedKey = queryParams.lastEvaluatedKey ? JSON.parse(decodeURIComponent(queryParams.lastEvaluatedKey)) : null;
    
    const result = await listProducts(limit, lastEvaluatedKey);
    
    const response = {
      products: result.items,
      pagination: {
        limit,
        lastEvaluatedKey: result.lastEvaluatedKey ? encodeURIComponent(JSON.stringify(result.lastEvaluatedKey)) : null,
        hasMore: !!result.lastEvaluatedKey,
      },
    };
    
    return successResponse(response, `Retrieved ${result.items.length} products`);
  } catch (error) {
    console.error('Error listing products:', error);
    return errorResponse(500, 'INTERNAL_ERROR', 'Failed to retrieve products');
  }
};
