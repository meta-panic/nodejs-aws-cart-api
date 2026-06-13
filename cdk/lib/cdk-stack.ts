import * as path from 'path';
import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as lambdaNodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';

export class CartApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const projectRoot = path.join(__dirname, '..', '..');

    const cartApiFn = new lambdaNodejs.NodejsFunction(this, 'CartApiFunction', {
      runtime: lambda.Runtime.NODEJS_22_X,
      entry: path.join(projectRoot, 'dist', 'src', 'lambda.js'),
      handler: 'handler',
      projectRoot,
      depsLockFilePath: path.join(projectRoot, 'package-lock.json'),
      memorySize: 512,
      timeout: cdk.Duration.seconds(30),
      bundling: {
        externalModules: [
          '@nestjs/microservices',
          '@nestjs/websockets',
          '@nestjs/platform-socket.io',
          '@nestjs/platform-fastify',
          'cache-manager',
          'class-transformer',
          'class-validator',
          '@fastify/static',
          'pg-native',
        ],
      },
      environment: {
        PGHOST: process.env.PGHOST || '',
        PGPORT: process.env.PGPORT || '5432',
        PGUSER: process.env.PGUSER || '',
        PGPASSWORD: process.env.PGPASSWORD || '',
        PGDATABASE: process.env.PGDATABASE || '',
      },
    });

    const api = new apigateway.RestApi(this, 'CartServiceApi', {
      restApiName: 'Cart Service API',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: apigateway.Cors.DEFAULT_HEADERS,
      },
    });

    api.addGatewayResponse('Default4xxCors', {
      type: apigateway.ResponseType.DEFAULT_4XX,
      responseHeaders: {
        'Access-Control-Allow-Origin': "'*'",
        'Access-Control-Allow-Headers': "'*'",
      },
    });

    api.addGatewayResponse('Default5xxCors', {
      type: apigateway.ResponseType.DEFAULT_5XX,
      responseHeaders: {
        'Access-Control-Allow-Origin': "'*'",
        'Access-Control-Allow-Headers': "'*'",
      },
    });

    api.root.addProxy({
      defaultIntegration: new apigateway.LambdaIntegration(cartApiFn),
      anyMethod: true,
    });

    new cdk.CfnOutput(this, 'CartApiUrl', {
      value: api.url,
      description: 'Cart Service API',
    });
  }
}
