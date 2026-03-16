# Template Editor Test Plan

## Feature Overview
Template Editor is a component of an AI-powered tax workflow platform used to build client questionnaires. It supports templates with sections, questions, conditional logic (follow-up questions), and client entries (repeatable data structures).

## Key Testing Objectives
1. **Template & Section Management** - Create, duplicate, add, and reorder sections
2. **Question Management** - Add, delete, reorder questions with 12 different question types
3. **Conditional Logic** - Ensure follow-up questions appear only when conditions are met and continue to function after modifications
4. **Client Entries** - Test repeatable data structures with nested questions and tabs
5. **Data Consistency** - Verify configuration matches across Template Editor, Preview, and Client views
6. **Export Consistency** - Ensure exported questionnaires match the template configuration
7. **Rollover Behavior** - Verify previous year answers map correctly when template is modified

---

## 1. Template Management
**Description:** Test creating, duplicating, and managing templates

### 1.1 Create Template from Scratch
**Steps:**
1. Navigate to Template Editor
2. Click "Add Template" button
3. Verify new template is created with empty sections

### 1.2 Duplicate Existing Template
**Steps:**
1. Locate existing template
2. Click Action button on template
3. Select "Duplicate" option
4. Verify new template is created as copy of original

---

## 2. Section Management
**Description:** Test section creation, reordering, and conditional logic

### 2.1 Add New Section
**Steps:**
1. Open template
2. Click "Add Section" button
3. Enter section name
4. Verify section is added to template

### 2.2 Add Multiple Sections
**Steps:**
1. Add first section
2. Add second section
3. Add third section
4. Verify all sections appear in correct order

### 2.3 Reorder Sections
**Steps:**
1. Create multiple sections
2. Drag and reorder sections
3. Verify order persists after save

### 2.4 Add Condition Logic to Section
**Steps:**
1. Create "Personal Information" section with question "Did your address change since last tax filing?"
2. Create "New Child Section"
3. Set conditional logic: Show "New Child Section" if "Did your address change since last tax filing?" = Yes
4. Verify "New Child Section" only appears when condition is met

---

## 3. Question Management
**Description:** Test adding and managing questions across 12 question types

### 3.1 Add Question to Section
**Steps:**
1. Create section
2. Click "New Question" button
3. Enter question text
4. Verify question appears in section

### 3.2 Add Multiple Question Types
**Steps:**
1. Add question of each type from 12 available types
2. Verify all question types are supported and properly configured

### 3.3 Delete Question
**Steps:**
1. Add question to section
2. Delete question
3. Verify question is removed
4. Verify conditional logic is updated appropriately

### 3.4 Reorder Questions
**Steps:**
1. Add multiple questions to section
2. Reorder questions via drag-and-drop
3. Verify order persists
4. Verify conditional logic references remain accurate

### 3.5 Edit Question Details
**Steps:**
1. Create question with answer options
2. Edit question text
3. Rename/edit answer options
4. Verify changes appear in Preview and Client views

---

## 4. Conditional Logic
**Description:** Test follow-up question functionality and persistence after modifications

### 4.1 Create Follow-up Question
**Steps:**
1. Create section "Personal Information" with question "Did your address change?"
2. Create follow-up question triggered by "Did your address change?" = Yes
3. Verify follow-up question only appears when condition is met

### 4.2 Conditional Logic Persists After Question Reorder
**Steps:**
1. Create section with multiple questions
2. Add follow-up question to first question
3. Reorder questions
4. Verify conditional logic still functions correctly

### 4.3 Conditional Logic Persists After Question Deletion
**Steps:**
1. Create questions with conditional logic chain
2. Delete a non-triggering question
3. Verify remaining conditional logic still functions

### 4.4 Cross-Section Conditional Logic
**Steps:**
1. Create section "Personal Information"
2. Create "New Child Section"
3. Set "New Child Section" to be triggered by question from "Personal Information"
4. Verify conditional logic works across sections

---

## 5. Client Entry Management
**Description:** Test repeatable data structures for multiple records

### 5.1 Add Client Entry Question Type
**Steps:**
1. Create section
2. Add question of type "Client Entry"
3. Verify Client Entry is created

### 5.2 Configure Client Entry with Multiple Tabs
**Steps:**
1. Create Client Entry
2. Add multiple tabs within entry
3. Add questions to each tab
4. Verify all tabs and questions appear in Client Entry

### 5.3 Enter Details in Client Entry
**Steps:**
1. Create Client Entry
2. Click "Enter Details" button
3. Add first record with data
4. Verify record is saved

### 5.4 Add Multiple Records in Client Entry
**Steps:**
1. Click "Enter Details" on Client Entry
2. Add first record
3. Click "Add Another" button
4. Add second record
5. Verify both records are saved and accessible

---

## 6. Data Consistency Across Views
**Description:** Ensure template configuration matches across all representations

### 6.1 Template Editor to Preview Consistency
**Steps:**
1. Create template with sections and questions
2. Open Preview view
3. Verify all sections, questions, and conditional logic match template editor

### 6.2 Template Editor to Client View Consistency
**Steps:**
1. Edit existing template (add/rename/reorder questions)
2. Switch to Client view
3. Verify all changes from template editor appear in Client view

### 6.3 Client Entry Display Consistency
**Steps:**
1. Edit Client Entry (add tab, add question)
2. Verify changes appear in Client view
3. Verify all nested structure matches template configuration

---

## 7. Export Consistency
**Description:** Verify exported questionnaires match template configuration

### 7.1 Export After Adding Question to Client Entry
**Steps:**
1. Open Client Entry in template
2. Add new question to tab
3. Export questionnaire
4. Verify newly added question appears in exported file

### 7.2 Export After Renaming Question
**Steps:**
1. Edit question name in template
2. Export questionnaire
3. Verify renamed question appears with new name in export

### 7.3 Export After Reordering Questions
**Steps:**
1. Reorder questions in section
2. Export questionnaire
3. Verify questions appear in correct order in export

---

## 8. Rollover Behavior
**Description:** Test answer rollover from previous questionnaire versions

### 8.1 Rollover Answer to New Template Version
**Steps:**
1. Complete questionnaire for year 1 with answers
2. Create year 2 template with same structure
3. Initialize rollover from year 1 questionnaire
4. Verify year 1 answers appear in year 2 questionnaire

### 8.2 Rollover After Template Modification
**Steps:**
1. Complete questionnaire for year 1
2. Modify year 2 template (add/delete/reorder questions)
3. Initialize rollover from year 1
4. Verify applicable answers map correctly to modified structure

### 8.3 Rollover in Client Entry
**Steps:**
1. Year 1: Add multiple records in Client Entry
2. Modify year 2 template (add tab or question in Client Entry)
3. Initialize rollover from year 1
4. Verify year 1 records appear and map to new structure correctly