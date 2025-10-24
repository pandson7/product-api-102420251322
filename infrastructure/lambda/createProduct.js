const { createResponse, successResponse, errorResponse, validateProduct, createProduct } = require('./utils');

exports.handler = async (event) => {
  try {
    console.log('Create product request:', JSON.stringify(event, null, 2));
    
    let productData;
    try {
      productData = JSON.parse(event.body);
    } catch (parseError) {
      return errorResponse(400, 'INVALID_JSON', 'Invalid JSON in request body');
    }
    
    const validationErrors = validateProduct(productData);
    if (validationErrors.length > 0) {
      return errorResponse(400, 'VALIDATION_ERROR', validationErrors.join(', '));
    }
    
    const product = await createProduct(productData);
    
    return createResponse(201, {
      success: true,
      data: product,
      message: 'Product created successfully',
    });
  } catch (error) {
    console.error('Error creating product:', error);
    return errorResponse(500, 'INTERNAL_ERROR', 'Failed to create product');
  }
};
