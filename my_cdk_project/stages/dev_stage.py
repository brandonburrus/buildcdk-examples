import aws_cdk as cdk

class DevStage(cdk.Stage):
    def __init__(self, app: cdk.App) -> None:
        super().__init__(app, 'dev',
            env=cdk.Environment(
                account='YOUR ACCOUNT ID HERE',
                region='us-east-1'
            )
        )
        
