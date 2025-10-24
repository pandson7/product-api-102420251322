import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import * as path from 'path';

export class ProductApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '102420251322';

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, `ProductsTable-${suffix}`, {
      tableName: `Products-${suffix}`,
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    }).scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    }).scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    // Lambda Functions
    const commonLambdaProps = {
      runtime: lambda.Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
    };

    const listProductsFunction = new lambda.Function(this, `ListProducts-${suffix}`, {
      ...commonLambdaProps,
      functionName: `ListProducts-${suffix}`,
      handler: 'listProducts.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
    });

    const getProductFunction = new lambda.Function(this, `GetProduct-${suffix}`, {
      ...commonLambdaProps,
      functionName: `GetProduct-${suffix}`,
      handler: 'getProduct.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
    });

    const createProductFunction = new lambda.Function(this, `CreateProduct-${suffix}`, {
      ...commonLambdaProps,
      functionName: `CreateProduct-${suffix}`,
      handler: 'createProduct.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
    });

    const updateProductFunction = new lambda.Function(this, `UpdateProduct-${suffix}`, {
      ...commonLambdaProps,
      functionName: `UpdateProduct-${suffix}`,
      handler: 'updateProduct.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
    });

    const deleteProductFunction = new lambda.Function(this, `DeleteProduct-${suffix}`, {
      ...commonLambdaProps,
      functionName: `DeleteProduct-${suffix}`,
      handler: 'deleteProduct.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
    });

    // Grant DynamoDB permissions to Lambda functions
    const lambdaFunctions = [
      listProductsFunction,
      getProductFunction,
      createProductFunction,
      updateProductFunction,
      deleteProductFunction,
    ];

    lambdaFunctions.forEach(fn => {
      productsTable.grantReadWriteData(fn);
    });

    // API Gateway
    const api = new apigateway.RestApi(this, `ProductApi-${suffix}`, {
      restApiName: `Product API ${suffix}`,
      description: 'API for managing product data',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    // API Resources and Methods
    const products = api.root.addResource('products');
    
    // GET /products
    products.addMethod('GET', new apigateway.LambdaIntegration(listProductsFunction));
    
    // POST /products
    products.addMethod('POST', new apigateway.LambdaIntegration(createProductFunction));
    
    // Product by ID resource
    const productById = products.addResource('{id}');
    
    // GET /products/{id}
    productById.addMethod('GET', new apigateway.LambdaIntegration(getProductFunction));
    
    // PUT /products/{id}
    productById.addMethod('PUT', new apigateway.LambdaIntegration(updateProductFunction));
    
    // DELETE /products/{id}
    productById.addMethod('DELETE', new apigateway.LambdaIntegration(deleteProductFunction));

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL',
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name',
    });
  }
}
