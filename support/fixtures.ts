import { test as base, expect } from "@playwright/test";
import { AdminPage } from "../pageobjects/AdminPage";
import { AdoptionPage } from "../pageobjects/AdoptionPage";
import { BillingPage } from "../pageobjects/BillingPage";
import { CustomerPage } from "../pageobjects/CustomerPage";
import { ImplementationsPage } from "../pageobjects/ImplementationsPage";
import { LoginPage } from "../pageobjects/LoginPage";
import { OverviewPage } from "../pageobjects/OverviewPage";
import { SubscriptionsPage } from "../pageobjects/SubscriptionsPage";
import { SupportPage } from "../pageobjects/SupportPage";

type AppFixtures = {
  adminPage: AdminPage;
  adoptionPage: AdoptionPage;
  billingPage: BillingPage;
  customerPage: CustomerPage;
  implementationsPage: ImplementationsPage;
  loginPage: LoginPage;
  overviewPage: OverviewPage;
  subscriptionsPage: SubscriptionsPage;
  supportPage: SupportPage;
};

export const test = base.extend<AppFixtures>({
  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  adoptionPage: async ({ page }, use) => {
    await use(new AdoptionPage(page));
  },
  billingPage: async ({ page }, use) => {
    await use(new BillingPage(page));
  },
  customerPage: async ({ page }, use) => {
    await use(new CustomerPage(page));
  },
  implementationsPage: async ({ page }, use) => {
    await use(new ImplementationsPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  overviewPage: async ({ page }, use) => {
    await use(new OverviewPage(page));
  },
  subscriptionsPage: async ({ page }, use) => {
    await use(new SubscriptionsPage(page));
  },
  supportPage: async ({ page }, use) => {
    await use(new SupportPage(page));
  },
});

export { expect };
