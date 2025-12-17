import aws_cdk as cdk
from aws_cdk import aws_s3 as s3

class AppStack(cdk.Stack):
    def __init__(self, stage: cdk.Stage, **kwargs) -> None:
        super().__init__(stage, 'app', **kwargs)

        s3.Bucket(self, "example-bucket",
            bucket_name="bcdk-example-bucket-123456",
            versioned=True,
        )
