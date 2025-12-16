import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';

export class AppStack extends cdk.Stack {
  constructor(scope: cdk.Stage) {
    super(scope, 'app');

    new s3.Bucket(this, 'example-bucket', {
      bucketName: 'bcdk-example-bucket-123456',
      versioned: true,
    });
  }
}

