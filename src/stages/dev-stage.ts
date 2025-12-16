import * as cdk from 'aws-cdk-lib';

export class Dev extends cdk.Stage {
  constructor(scope: cdk.App) {
    super(scope, 'dev', {
      env: {
        account: 'YOUR ACCOUNT ID HERE',
        region: 'us-east-1',
      },
    });
  }
}

