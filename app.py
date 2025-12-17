import aws_cdk as cdk
from my_cdk_project.stages.dev_stage import DevStage
from my_cdk_project.stacks.app_stack import AppStack

app = cdk.App()
dev = DevStage(app)

AppStack(dev)

app.synth()

