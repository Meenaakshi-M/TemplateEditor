In this project, I used Playwright's Test Planner and Test Generator agents with Claude Haiku as the LLM. Below is the command to install the agents in VSCode

npx playwright init-agents --loop=vscode

## Test Planner Agent
Based on the demo of the Template Edior feature, I created a spec file(can be found at specs/FeatureSpecs.md) covering the End to End functionalities of the feature. This file was then used as an input context in my prompt to the agent. Test Plan created by the agent can be found here: specs/TestPlan.md

## Test Generator Agent
As a next step, I used the TestPlan created by the planner agent as the context for the generator agent. I then prompted the agent to generate test scripts for the template, section and question management scenario from the test plan. Genearated test scripts can be found here: tests/template-section-question-management.spec.ts

