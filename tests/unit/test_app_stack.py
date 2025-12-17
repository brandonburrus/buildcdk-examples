import aws_cdk as core
import aws_cdk.assertions as assertions

from my_cdk_project.stacks.app_stack import AppStack

# example tests. To run these tests, uncomment this file along with the example
# resource in buildcdk_examples/buildcdk_examples_stack.py
def test_sqs_queue_created():
    app = core.App()
    stack = AppStack(app)
    template = assertions.Template.from_stack(stack)

    template.has_resource_properties("AWS::S3::Bucket", {
        "BucketName": "bcdk-example-bucket-123456",
    })
