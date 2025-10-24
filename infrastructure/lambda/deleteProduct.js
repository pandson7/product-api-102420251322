const { createResponse, errorResponse, deleteProduct } = require('./utils');

exports.handler = async (event) => {
  try {
    console.log('Delete product request:', JSON.stringify(event, null, 2));
    
    const productId = event.pathParameters?.id;
    
    if (!productId) {
      return errorResponse(400, 'MISSING_PARAMETER', 'Product ID is required');
    }
    
    const deletedProduct = await deleteProduct(productId);
    
    if (!deletedProduct) {
      return errorResponse(404, 'PRODUCT_NOT_FOUND', 'Product not found');
    }
    
    return createResponse(204, null);
  } catch (error) {
    console.error('Error deleting product:', error);
    return errorResponse(500, 'INTERNAL_ERROR', 'Failed to delete product');
  }
};
