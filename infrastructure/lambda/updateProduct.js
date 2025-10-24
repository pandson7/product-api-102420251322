const { successResponse, errorResponse, validateProduct, getProduct, updateProduct } = require('./utils');

exports.handler = async (event) => {
  try {
    console.log('Update product request:', JSON.stringify(event, null, 2));
    
    const productId = event.pathParameters?.id;
    
    if (!productId) {
      return errorResponse(400, 'MISSING_PARAMETER', 'Product ID is required');
    }
    
    let updateData;
    try {
      updateData = JSON.parse(event.body);
    } catch (parseError) {
      return errorResponse(400, 'INVALID_JSON', 'Invalid JSON in request body');
    }
    
    // Check if product exists
    const existingProduct = await getProduct(productId);
    if (!existingProduct) {
      return errorResponse(404, 'PRODUCT_NOT_FOUND', 'Product not found');
    }
    
    // Validate update data (only validate fields that are being updated)
    const fieldsToValidate = {};
    if (updateData.name !== undefined) fieldsToValidate.name = updateData.name;
    if (updateData.category !== undefined) fieldsToValidate.category = updateData.category;
    if (updateData.brand !== undefined) fieldsToValidate.brand = updateData.brand;
    
    if (Object.keys(fieldsToValidate).length > 0) {
      const validationErrors = validateProduct(fieldsToValidate);
      if (validationErrors.length > 0) {
        return errorResponse(400, 'VALIDATION_ERROR', validationErrors.join(', '));
      }
    }
    
    const updatedProduct = await updateProduct(productId, updateData);
    
    return successResponse(updatedProduct, 'Product updated successfully');
  } catch (error) {
    console.error('Error updating product:', error);
    return errorResponse(500, 'INTERNAL_ERROR', 'Failed to update product');
  }
};
