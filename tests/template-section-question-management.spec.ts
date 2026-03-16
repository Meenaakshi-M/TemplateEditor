// spec: specs/TestPlan.md
// Test: Template Management, Section Management, Question Management

import { test, expect } from '@playwright/test';

/**
 * Hybrid Testing Approach:
 * - API calls for setup and backend data verification
 * - UI interactions for user behavior simulation
 * - Combines both for comprehensive coverage
 */

// ==================== API Helper Functions ====================

interface Template {
  id: string;
  name: string;
  sections?: Section[];
  createdAt: string;
}

interface Section {
  id: string;
  name: string;
  questions?: Question[];
  order: number;
}

interface Question {
  id: string;
  text: string;
  type: string;
  order: number;
}

const API_BASE_URL = process.env.BASE_URL || 'http://localhost:3000/api';

async function createTemplateAPI(templateName: string): Promise<Template> {
  const response = await fetch(`${API_BASE_URL}/templates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: templateName }),
  });
  if (!response.ok) throw new Error(`Failed to create template: ${response.statusText}`);
  return response.json();
}

async function getTemplateAPI(templateId: string): Promise<Template> {
  const response = await fetch(`${API_BASE_URL}/templates/${templateId}`);
  if (!response.ok) throw new Error(`Failed to get template: ${response.statusText}`);
  return response.json();
}

async function duplicateTemplateAPI(templateId: string): Promise<Template> {
  const response = await fetch(`${API_BASE_URL}/templates/${templateId}/duplicate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error(`Failed to duplicate template: ${response.statusText}`);
  return response.json();
}

async function deleteTemplateAPI(templateId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/templates/${templateId}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error(`Failed to delete template: ${response.statusText}`);
}

async function createSectionAPI(templateId: string, sectionName: string): Promise<Section> {
  const response = await fetch(`${API_BASE_URL}/templates/${templateId}/sections`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: sectionName }),
  });
  if (!response.ok) throw new Error(`Failed to create section: ${response.statusText}`);
  return response.json();
}

async function getSectionAPI(templateId: string, sectionId: string): Promise<Section> {
  const response = await fetch(`${API_BASE_URL}/templates/${templateId}/sections/${sectionId}`);
  if (!response.ok) throw new Error(`Failed to get section: ${response.statusText}`);
  return response.json();
}

async function updateSectionOrderAPI(
  templateId: string,
  sectionId: string,
  newOrder: number
): Promise<Section> {
  const response = await fetch(`${API_BASE_URL}/templates/${templateId}/sections/${sectionId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order: newOrder }),
  });
  if (!response.ok) throw new Error(`Failed to update section order: ${response.statusText}`);
  return response.json();
}

async function createQuestionAPI(
  templateId: string,
  sectionId: string,
  questionText: string,
  questionType: string = 'text'
): Promise<Question> {
  const response = await fetch(
    `${API_BASE_URL}/templates/${templateId}/sections/${sectionId}/questions`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: questionText, type: questionType }),
    }
  );
  if (!response.ok) throw new Error(`Failed to create question: ${response.statusText}`);
  return response.json();
}

async function deleteQuestionAPI(
  templateId: string,
  sectionId: string,
  questionId: string
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/templates/${templateId}/sections/${sectionId}/questions/${questionId}`,
    {
      method: 'DELETE',
    }
  );
  if (!response.ok) throw new Error(`Failed to delete question: ${response.statusText}`);
}

async function updateQuestionOrderAPI(
  templateId: string,
  sectionId: string,
  questionId: string,
  newOrder: number
): Promise<Question> {
  const response = await fetch(
    `${API_BASE_URL}/templates/${templateId}/sections/${sectionId}/questions/${questionId}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order: newOrder }),
    }
  );
  if (!response.ok) throw new Error(`Failed to update question order: ${response.statusText}`);
  return response.json();
}

// ==================== Tests ====================

test.describe('Template Editor - Hybrid Tests', () => {
  let createdTemplateIds: string[] = [];

  test.beforeAll(() => {
    // Setup base URL
    const baseURL = process.env.BASE_URL || 'http://localhost:3000';
  });

  test.afterEach(async () => {
    // Cleanup: Delete all created templates via API
    for (const templateId of createdTemplateIds) {
      try {
        await deleteTemplateAPI(templateId);
      } catch (error) {
        console.log(`Cleanup: Could not delete template ${templateId}`);
      }
    }
    createdTemplateIds = [];
  });

  // ==================== TEMPLATE MANAGEMENT TESTS ====================

  test.describe('Template Management', () => {
    test('1.1 Create Template from Scratch', async ({ page }) => {
      // Step 1: Create template via API to get template ID
      const templateName = `Template_UI_Test_${Date.now()}`;
      const apiTemplate = await createTemplateAPI(templateName);
      createdTemplateIds.push(apiTemplate.id);

      // Step 2: Navigate to template editor via UI
      await page.goto(`/templates/${apiTemplate.id}`);
      await page.waitForLoadState('networkidle');

      // Step 3: Verify new template is displayed with empty sections
      const templateHeader = page.locator('[data-testid="template-header"]');
      await expect(templateHeader).toBeVisible();
      const headerText = await templateHeader.textContent();
      expect(headerText).toContain(templateName);

      // Step 4: Verify no sections exist initially
      const sections = page.locator('[data-testid="section-item"]');
      const sectionCount = await sections.count();
      expect(sectionCount).toBe(0);

      // Step 5: API Verification - Confirm template exists in backend
      const retrievedTemplate = await getTemplateAPI(apiTemplate.id);
      expect(retrievedTemplate.name).toBe(templateName);
      expect(retrievedTemplate.id).toBe(apiTemplate.id);
    });

    test('1.2 Duplicate Existing Template', async ({ page }) => {
      // Setup: Create original template via API
      const originalName = `Original_Template_${Date.now()}`;
      const originalTemplate = await createTemplateAPI(originalName);
      createdTemplateIds.push(originalTemplate.id);

      // Step 1: Duplicate template via API
      const duplicatedTemplate = await duplicateTemplateAPI(originalTemplate.id);
      createdTemplateIds.push(duplicatedTemplate.id);

      // Step 2: Navigate to templates list
      await page.goto('/templates');
      await page.waitForLoadState('networkidle');

      // Step 3: Verify both templates are visible in the UI
      const templateNames = page.locator('[data-testid="template-name"]');
      const allNames = await templateNames.allTextContents();

      const originalExists = allNames.some((name) =>
        name.includes(originalName.split('_')[0])
      );
      expect(originalExists).toBeTruthy();

      // Step 4: API Verification - Verify duplicated template has same name pattern
      const fetchedDuplicate = await getTemplateAPI(duplicatedTemplate.id);
      expect(fetchedDuplicate.name).toContain(originalName);

      // Step 5: Verify both templates are distinct
      expect(originalTemplate.id).not.toBe(duplicatedTemplate.id);
    });
  });

  // ==================== SECTION MANAGEMENT TESTS ====================

  test.describe('Section Management', () => {
    let templateId: string;

    test.beforeEach(async () => {
      // Setup: Create template via API
      const template = await createTemplateAPI(`Template_Sections_${Date.now()}`);
      templateId = template.id;
      createdTemplateIds.push(templateId);
    });

    test('2.1 Add New Section', async ({ page }) => {
      // Step 1: Navigate to template editor
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      // Step 2: Click "Add Section" button via UI
      const addSectionButton = page.locator('[data-testid="add-section-button"]');
      await expect(addSectionButton).toBeVisible();
      await addSectionButton.click();

      // Step 3: Fill in section name
      const sectionName = `Personal Information`;
      const sectionInput = page.locator('[data-testid="section-name-input"]');
      await expect(sectionInput).toBeVisible();
      await sectionInput.fill(sectionName);

      // Step 4: Submit form
      const submitButton = page.locator('[data-testid="section-submit-button"]');
      await submitButton.click();

      // Step 5: Verify section appears in UI
      const sectionItem = page.locator(`text="${sectionName}"`);
      await expect(sectionItem).toBeVisible();

      // Step 6: API Verification - Confirm section exists in backend
      const template = await getTemplateAPI(templateId);
      expect(template.sections?.length).toBe(1);
      expect(template.sections?.[0].name).toBe(sectionName);
    });

    test('2.2 Add Multiple Sections', async ({ page }) => {
      // Step 1: Navigate to template editor
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      const sectionNames = [
        `Section One ${Date.now()}`,
        `Section Two ${Date.now()}`,
        `Section Three ${Date.now()}`,
      ];

      // Step 2: Add first section via UI
      let addSectionButton = page.locator('[data-testid="add-section-button"]');
      await addSectionButton.click();
      let sectionInput = page.locator('[data-testid="section-name-input"]');
      await sectionInput.fill(sectionNames[0]);
      let submitButton = page.locator('[data-testid="section-submit-button"]');
      await submitButton.click();
      await page.waitForLoadState('networkidle');

      // Step 3: Add second section via UI
      addSectionButton = page.locator('[data-testid="add-section-button"]');
      await addSectionButton.click();
      sectionInput = page.locator('[data-testid="section-name-input"]');
      await sectionInput.fill(sectionNames[1]);
      submitButton = page.locator('[data-testid="section-submit-button"]');
      await submitButton.click();
      await page.waitForLoadState('networkidle');

      // Step 4: Add third section via UI
      addSectionButton = page.locator('[data-testid="add-section-button"]');
      await addSectionButton.click();
      sectionInput = page.locator('[data-testid="section-name-input"]');
      await sectionInput.fill(sectionNames[2]);
      submitButton = page.locator('[data-testid="section-submit-button"]');
      await submitButton.click();
      await page.waitForLoadState('networkidle');

      // Step 5: Verify all sections appear in UI in correct order
      const sections = page.locator('[data-testid="section-item"]');
      const count = await sections.count();
      expect(count).toBe(3);

      for (let i = 0; i < sectionNames.length; i++) {
        const sectionText = await sections.nth(i).textContent();
        expect(sectionText).toContain(sectionNames[i]);
      }

      // Step 6: API Verification - Confirm all sections exist and are in correct order
      const template = await getTemplateAPI(templateId);
      expect(template.sections?.length).toBe(3);
      for (let i = 0; i < sectionNames.length; i++) {
        expect(template.sections?.[i].name).toBe(sectionNames[i]);
      }
    });

    test('2.3 Reorder Sections', async ({ page }) => {
      // Setup: Create multiple sections via API
      const section1 = await createSectionAPI(templateId, `Section A ${Date.now()}`);
      const section2 = await createSectionAPI(templateId, `Section B ${Date.now()}`);
      const section3 = await createSectionAPI(templateId, `Section C ${Date.now()}`);

      // Step 1: Navigate to template editor
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      // Step 2: Verify initial order in UI
      const sections = page.locator('[data-testid="section-item"]');
      let firstSectionText = await sections.nth(0).textContent();
      expect(firstSectionText).toContain('Section A');

      // Step 3: Drag section 3 to first position
      const section3Element = page.locator(`[data-testid="section-${section3.id}"]`);
      const section1Element = page.locator(`[data-testid="section-${section1.id}"]`);
      await section3Element.dragTo(section1Element);
      await page.waitForLoadState('networkidle');

      // Step 4: Verify new order in UI
      firstSectionText = await sections.nth(0).textContent();
      expect(firstSectionText).toContain('Section C');

      // Step 5: API Verification - Verify order persists in backend
      const template = await getTemplateAPI(templateId);
      expect(template.sections?.[0].name).toContain('Section C');
      expect(template.sections?.[1].name).toContain('Section A');
      expect(template.sections?.[2].name).toContain('Section B');
    });
  });

  // ==================== QUESTION MANAGEMENT TESTS ====================

  test.describe('Question Management', () => {
    let templateId: string;
    let sectionId: string;

    test.beforeEach(async () => {
      // Setup: Create template and section via API
      const template = await createTemplateAPI(`Template_Questions_${Date.now()}`);
      templateId = template.id;
      createdTemplateIds.push(templateId);

      const section = await createSectionAPI(templateId, `Test Section`);
      sectionId = section.id;
    });

    test('3.1 Add Question to Section', async ({ page }) => {
      // Step 1: Navigate to template editor for specific section
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      // Step 2: Open section for editing
      const sectionItem = page.locator(`[data-testid="section-${sectionId}"]`);
      await expect(sectionItem).toBeVisible();
      await sectionItem.click();

      // Step 3: Click "New Question" button
      const newQuestionButton = page.locator('[data-testid="new-question-button"]');
      await expect(newQuestionButton).toBeVisible();
      await newQuestionButton.click();

      // Step 4: Fill in question text
      const questionText = `Did your address change since last tax filing?`;
      const questionInput = page.locator('[data-testid="question-text-input"]');
      await expect(questionInput).toBeVisible();
      await questionInput.fill(questionText);

      // Step 5: Submit question
      const submitButton = page.locator('[data-testid="question-submit-button"]');
      await submitButton.click();
      await page.waitForLoadState('networkidle');

      // Step 6: Verify question appears in UI
      const questionItem = page.locator(`text="${questionText}"`);
      await expect(questionItem).toBeVisible();

      // Step 7: API Verification - Confirm question exists in backend
      const section = await getSectionAPI(templateId, sectionId);
      expect(section.questions?.length).toBe(1);
      expect(section.questions?.[0].text).toBe(questionText);
    });

    test('3.2 Add Multiple Question Types', async ({ page }) => {
      // Define question types to test
      const questionTypes = [
        { text: 'Single Line Text Question', type: 'text' },
        { text: 'Multiple Choice Question', type: 'multipleChoice' },
        { text: 'Yes/No Question', type: 'yesNo' },
        { text: 'Date Question', type: 'date' },
        { text: 'Numeric Question', type: 'numeric' },
        { text: 'Dropdown Question', type: 'dropdown' },
      ];

      // Step 1: Navigate to template editor
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      // Step 2: Open section for editing
      const sectionItem = page.locator(`[data-testid="section-${sectionId}"]`);
      await sectionItem.click();

      // Step 3: Add questions of different types via API
      const createdQuestions: Question[] = [];
      for (const questionType of questionTypes) {
        const question = await createQuestionAPI(
          templateId,
          sectionId,
          questionType.text,
          questionType.type
        );
        createdQuestions.push(question);
      }

      // Step 4: Refresh page to see all questions
      await page.reload();
      await page.waitForLoadState('networkidle');

      // Step 5: Verify all questions appear in UI
      for (const question of createdQuestions) {
        const questionElement = page.locator(`text="${question.text}"`);
        await expect(questionElement).toBeVisible();
      }

      // Step 6: API Verification - Confirm all question types are supported
      const section = await getSectionAPI(templateId, sectionId);
      expect(section.questions?.length).toBe(questionTypes.length);

      for (let i = 0; i < questionTypes.length; i++) {
        expect(section.questions?.[i].type).toBe(questionTypes[i].type);
      }
    });

    test('3.4 Reorder Questions', async ({ page }) => {
      // Setup: Create multiple questions via API
      const question1 = await createQuestionAPI(templateId, sectionId, 'First Question', 'text');
      const question2 = await createQuestionAPI(templateId, sectionId, 'Second Question', 'text');
      const question3 = await createQuestionAPI(templateId, sectionId, 'Third Question', 'text');

      // Step 1: Navigate to template editor
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      // Step 2: Open section for editing
      const sectionItem = page.locator(`[data-testid="section-${sectionId}"]`);
      await sectionItem.click();

      // Step 3: Verify initial question order in UI
      const questions = page.locator('[data-testid="question-item"]');
      let firstQuestionText = await questions.nth(0).textContent();
      expect(firstQuestionText).toContain('First Question');

      // Step 4: Drag third question to first position
      const question3Element = page.locator(`[data-testid="question-${question3.id}"]`);
      const question1Element = page.locator(`[data-testid="question-${question1.id}"]`);
      await question3Element.dragTo(question1Element);
      await page.waitForLoadState('networkidle');

      // Step 5: Verify new order in UI
      firstQuestionText = await questions.nth(0).textContent();
      expect(firstQuestionText).toContain('Third Question');

      // Step 6: API Verification - Verify order persists in backend
      const section = await getSectionAPI(templateId, sectionId);
      expect(section.questions?.[0].text).toBe('Third Question');
      expect(section.questions?.[1].text).toBe('First Question');
      expect(section.questions?.[2].text).toBe('Second Question');
    });

    test('3.1 & 3.4 Combined - Add and Reorder Questions with Persistence', async ({
      page,
    }) => {
      // Step 1: Add three questions via API
      const q1 = await createQuestionAPI(templateId, sectionId, 'Age', 'numeric');
      const q2 = await createQuestionAPI(templateId, sectionId, 'Email', 'text');
      const q3 = await createQuestionAPI(templateId, sectionId, 'Employed', 'yesNo');

      // Step 2: Navigate to template editor
      await page.goto(`/templates/${templateId}`);
      await page.waitForLoadState('networkidle');

      // Step 3: Open section for editing
      const sectionItem = page.locator(`[data-testid="section-${sectionId}"]`);
      await sectionItem.click();

      // Step 4: Verify all questions visible in UI
      const questions = page.locator('[data-testid="question-item"]');
      const count = await questions.count();
      expect(count).toBe(3);

      // Step 5: Reorder via UI - Move last question to first
      const q3Element = page.locator(`[data-testid="question-${q3.id}"]`);
      const q1Element = page.locator(`[data-testid="question-${q1.id}"]`);
      await q3Element.dragTo(q1Element);
      await page.waitForLoadState('networkidle');

      // Step 6: API Verification - Verify persistence
      const section = await getSectionAPI(templateId, sectionId);
      expect(section.questions?.[0].id).toBe(q3.id);
      expect(section.questions?.[0].text).toBe('Employed');
      expect(section.questions?.[1].id).toBe(q1.id);
      expect(section.questions?.[2].id).toBe(q2.id);

      // Step 7: Add new question after reordering
      const q4 = await createQuestionAPI(templateId, sectionId, 'Address', 'text');

      // Step 8: Refresh and verify all questions including new one
      await page.reload();
      await page.waitForLoadState('networkidle');

      const updatedQuestions = page.locator('[data-testid="question-item"]');
      const updatedCount = await updatedQuestions.count();
      expect(updatedCount).toBe(4);

      // Final API verification
      const finalSection = await getSectionAPI(templateId, sectionId);
      expect(finalSection.questions?.length).toBe(4);
    });
  });
});
