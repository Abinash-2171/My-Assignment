import { test } from "@playwright/test";

test(`Verify Lead Creation and Conversion to Opportunity`, async ({page}) => {

   await page.goto(`https://login.salesforce.com/`);
   await page.locator(`#username`).fill("udaya18udai318@agentforce.com");
   await page.locator(`#password`).fill("Sales@123");
   await page.locator(`#Login`).click();
   //await page.waitForTimeout(3000);

   await page.locator(`.slds-icon-waffle`).click();
   await page.locator(`//button[text()='View All']`).click();
   //await page.waitForTimeout(5000);

   await page.getByPlaceholder(`Search`).fill(`Marketing`);
   await page.waitForTimeout(2000);

   await page.locator(`//p[text()=' CRM Classic']`).click();
  // await page.waitForTimeout(3000);

   await page.locator(`(//span[text()='Leads'])[1]`).click();
   //await page.waitForTimeout(3000);

   await page.locator(`//div[text()='New']`).click();
   //await page.waitForTimeout(2000);

   await page.locator("//button[@name='salutation']").click();
   await page.locator(`//span[@title='Mr.']`).click();
   await page.locator(`//input[@name='firstName']`).fill(`Abinash`);
   await page.locator(`//input[@name='lastName']`).fill(`S`); 
   await page.locator(`//input[@name='Company']`).fill(`Test Software pvt ltd,.`);
   await page.locator(`//button[@name='SaveEdit']`).click();
   await page.waitForTimeout(2000);
   
   await page.getByRole('button', {name:'Show more actions'}).click();
   //await page.locator(`//button[text()='Submit for Approval']/following::button[7]`).click();
   await page.locator(`text='Convert'`).click();

   await page.locator(`//span[text()='Opportunity']`).click();
   await page.getByRole('textbox', {name:'Opportunity Name'}).fill(`New Company Pvt ltd,.`); 
   await page.getByRole('button', {name:'Convert'}).click();
   await page.getByRole('button', {name:'Go to Leads'}).click();
   await page.waitForTimeout(2000);

})