const { successResponse, errorResponse, getProduct } = require('./utils');

exports.handler = async (event) => {
  try {
    console.log('Get product request:', JSON.stringify(event, null, 2));
    
    const productId = event.pathParameters?.id;
    
    if (!productId) {
      return errorResponse(400, 'MISSING_PARAMETER', 'Product ID is required');
    }
    
    const product = await getProduct(productId);
    
    if (!product) {
      return errorResponse(404, 'PRODUCT_NOT_FOUND', 'Product not found');
    }
    
    return successResponse(product, 'Product retrieved successfully');
  } catch (error) {
    console.error('Error getting product:', error);
    return errorResponse(500, 'INTERNAL_ERROR', 'Failed to retrieve product');
  }
};
