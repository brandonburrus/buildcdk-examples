import { describe, it } from 'vitest';
import { App, Stage } from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { AppStack } from '../src/stacks/app-stack';

describe('app-stack', () => {
  it('should have an S3 bucket', () => {
    const app = new App();
    const stage = new Stage(app, 'TestStage');
    const stack = new AppStack(stage);
    const template = Template.fromStack(stack);

    template.resourceCountIs('AWS::S3::Bucket', 1)
    template.hasResourceProperties('AWS::S3::Bucket', {
      BucketName: 'bcdk-example-bucket-123456',
      VersioningConfiguration: {
        Status: 'Enabled'
      }
    });
  });
});
