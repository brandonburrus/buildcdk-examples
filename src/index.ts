import * as cdk from 'aws-cdk-lib';
import { Dev } from './stages/dev-stage';
import { AppStack } from './stacks/app-stack';

const app = new cdk.App();
const dev = new Dev(app);

new AppStack(dev);
