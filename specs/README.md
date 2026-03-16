# Specs

This document includes details about a feature called 'Template Editor' from a AI-powered tax workflow platform that automates the manual work across intake, data entry, and delivery. It helps automate the tedious task of document collection and sending tax returns.

Below are the details of the template editor feature captured from a recording shared by one of its team members. 

When testing the template editor feature we are not only looking for UI issues. The goal is to ensure that Conditional logic, data structures, rollover behavior and rendering across different views remain consistent and stable

Template editor is used to build client questionnaire

First step is to create a template. 
You can either create a template from scratch using Add Template or use the Action button from an existing template to duplicate it(to use as a starting point). Once the template framework is created, the questionnaire is built in 2 layers. First the user adds sections. You can add multiple sections, rearrange them and add condition logic to it. You add questions inside each section. After adding a section, you add a new question by clicking on ’New Question.’ There are 12 different question types and one important feature is conditional logic.
From a QA perspective this creates challenges:
Renaming, answer options
Deleting or reordering questions(applies to section too) breaks the logic chain. One key testing objective is to make sure Conditional logic continues to function correctly after these kind of modifications.

Conditional logic(Follow-up questions) allows firms to build dynamic questionnaire where additional questions only appear only when they are relevant

For example: ‘New Child Section’ shown in video is triggered by another section(Personal information) and question(Did your address change since last tax filing) from another section

Client Entry

And another component is called client entries. Client Entry is a type of question. They are Repeatable data structure that allows clients to add multiple records, such as business, rental properties or dependents within the questionnaire. Each entry can have multiple tabs and questions. Client entry does not support follow-up questions. However it introduces additional structural complexity because each entry consists nested question and tab groups

The way she accessed an existing client entry is by going to an existing section called business and editing one of the follow up question which was of the type client entry. She then clicked on Enter Details button which opened the Enter Details pop up window

Consistency across different views - What they mean by this is, data rendering across Preview window data and client view data should match
A user Configures questions inside the template editor. This configuration must match what appears in preview page and client page. Making sure data is consistent across preview page and client view page. For example, one issue the team faces is, doing any edits on the template editor shows up properly in the preview page but not in client view page

After the client view, sometimes the exported questionnaire doesn’t look the same. For example if you rename or edit any question within a tab in the client entries or add another question, when you export the questionnaire the newly added question doesn’t show up in exported questionnaire. 
So, every action such as Adding, deleting, re-ordering, copying questions and section should produce consistent results across these representations. 

Rollovers
Rollover answer between questionnaire version after we do any additions is another thing that we want to make sure works.
Rollover answer is an answer from prior year questionnaire that can populate into the next year’s questionnaire. Client Entries tend to be more prompted to rollover related bugs because of nested structure and multiple records. For example if the firms do any editing then the previous year’s answer might not map correctly

Below are some screenshots relevant to the template editor feature

![alt text](<Add Template.png>)

![alt text](<Add Section.png>)

![alt text](<Add Section Pop Up.png>)

![alt text](<Section Type.png>)

![alt text](<New Question Button.png>)

![alt text](<Add Question Window.png>)

![alt text](<Question Types.png>)

![alt text](<Conditional Logic Ex1.png>)

![alt text](<Conditional Logic Ex 1.1.png>)

![alt text](<Conditional Logic Ex 2.png>)

![alt text](<Client entry.png>)
![alt text](<Client Entry - Enter Details.png>)
