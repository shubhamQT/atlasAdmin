import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";
import { webTable, type WebTable } from "../support/web-table";

export class AdminPage {
  private static readonly L = {
    adminTabUsers: { strategy: 'role' as const, value: 'User Management', role: 'button', actionKind: 'button' as const },
    adminTabRbac: { strategy: 'role' as const, value: 'Roles & Access', role: 'button', actionKind: 'button' as const },
    adminTabAudit: { strategy: 'role' as const, value: 'Audit Log', role: 'button', actionKind: 'button' as const },
    users: { strategy: 'text' as const, value: '46 Users', actionKind: 'text' as const },
    usersSearch: { strategy: 'testId' as const, value: 'users-search-input', actionKind: 'textbox' as const },
    inviteUser: { strategy: 'role' as const, value: 'Invite user', role: 'button', actionKind: 'button' as const },
    showing120Of46: { strategy: 'text' as const, value: 'Showing 1–20 of 46 users', actionKind: 'text' as const },
    usersPaginationPrevious: { strategy: 'role' as const, value: 'Previous page', role: 'button', actionKind: 'button' as const },
    usersPaginationPage1: { strategy: 'role' as const, value: '1', role: 'button', actionKind: 'button' as const },
    usersPaginationPage2: { strategy: 'role' as const, value: '2', role: 'button', actionKind: 'button' as const },
    usersPaginationPage3: { strategy: 'role' as const, value: '3', role: 'button', actionKind: 'button' as const },
    usersPaginationNext: { strategy: 'role' as const, value: 'Next page', role: 'button', actionKind: 'button' as const },
    sendFeedback: { strategy: 'role' as const, value: 'Send feedback', role: 'button', actionKind: 'button' as const },
    inviteModalClose: { strategy: 'role' as const, value: 'Close', role: 'button', actionKind: 'button' as const },
    emailAddress: { strategy: 'text' as const, value: 'Email address', actionKind: 'text' as const },
    inviteEmail: { strategy: 'testId' as const, value: 'invite-email-input', actionKind: 'textbox' as const },
    role: { strategy: 'text' as const, value: 'Role', actionKind: 'text' as const },
    inviteRoleSelect: { strategy: 'testId' as const, value: 'invite-role-select', actionKind: 'combobox' as const },
    inviteCancel: { strategy: 'role' as const, value: 'Cancel', role: 'button', actionKind: 'button' as const },
    inviteSend: { strategy: 'role' as const, value: 'Send', role: 'button', actionKind: 'button' as const },
    rolesDefinedIn: { strategy: 'text' as const, value: '4 Roles defined in your organization', actionKind: 'text' as const },
    clickARoleTo: { strategy: 'text' as const, value: 'Click a role to view permissions', actionKind: 'text' as const },
    roleCard1: { strategy: 'role' as const, value: 'Portal Administrator 93', role: 'button', actionKind: 'button' as const },
    roleCard2: { strategy: 'role' as const, value: 'Business Owner 73', role: 'button', actionKind: 'button' as const },
    roleCard3: { strategy: 'role' as const, value: 'Billing & Renewals User 61', role: 'button', actionKind: 'button' as const },
    roleCard4: { strategy: 'role' as const, value: 'Read Only Viewer 53', role: 'button', actionKind: 'button' as const },
    auditSearch: { strategy: 'testId' as const, value: 'audit-search-input', actionKind: 'textbox' as const },
    auditCategoryFilter: { strategy: 'testId' as const, value: 'audit-category-filter', actionKind: 'combobox' as const },
    auditStatusFilter: { strategy: 'testId' as const, value: 'audit-status-filter', actionKind: 'combobox' as const },
    auditExport: { strategy: 'role' as const, value: 'Export CSV', role: 'button', actionKind: 'button' as const },
    showing110Of119: { strategy: 'text' as const, value: 'Showing 1–10 of 119 events', actionKind: 'text' as const },
    auditPaginationPrevious: { strategy: 'role' as const, value: 'Previous page', role: 'button', actionKind: 'button' as const },
    auditPaginationPage1: { strategy: 'role' as const, value: '1', role: 'button', actionKind: 'button' as const },
    auditPaginationPage2: { strategy: 'role' as const, value: '2', role: 'button', actionKind: 'button' as const },
    auditPaginationPage12: { strategy: 'role' as const, value: '12', role: 'button', actionKind: 'button' as const },
    auditPaginationNext: { strategy: 'role' as const, value: 'Next page', role: 'button', actionKind: 'button' as const },
  } as const;

  readonly organizationUsers: WebTable; // columns: ["User information", "Role", "Status", "Last active", "Portal Access"]
  readonly auditLog: WebTable; // columns: ["Actor", "Category", "Action", "Timestamp", "IP", "Result"]

  constructor(private readonly page: Page) {
    this.organizationUsers = webTable(this.page, 'table[aria-label="Organization users"]');
    this.auditLog = webTable(this.page, 'table[aria-label="Audit log"]');
  }

  async clickAdminTabUsers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.adminTabUsers));
  }

  async doubleClickAdminTabUsers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.adminTabUsers));
  }

  async expectAdminTabUsersVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.adminTabUsers), expected, timeoutMs);
  }

  async expectAdminTabUsersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.adminTabUsers), substring, timeoutMs);
  }

  async scrollAdminTabUsersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.adminTabUsers));
  }

  async clickAdminTabRbac(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.adminTabRbac));
  }

  async doubleClickAdminTabRbac(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.adminTabRbac));
  }

  async expectAdminTabRbacVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.adminTabRbac), expected, timeoutMs);
  }

  async expectAdminTabRbacContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.adminTabRbac), substring, timeoutMs);
  }

  async scrollAdminTabRbacIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.adminTabRbac));
  }

  async clickAdminTabAudit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.adminTabAudit));
  }

  async doubleClickAdminTabAudit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.adminTabAudit));
  }

  async expectAdminTabAuditVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.adminTabAudit), expected, timeoutMs);
  }

  async expectAdminTabAuditContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.adminTabAudit), substring, timeoutMs);
  }

  async scrollAdminTabAuditIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.adminTabAudit));
  }

  async getInnerTextUsers(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.users));
  }

  async expectUsersVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.users), expected, timeoutMs);
  }

  async expectUsersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.users), substring, timeoutMs);
  }

  async scrollUsersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.users));
  }

  async fillUsersSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AdminPage.L.usersSearch), value);
  }

  async clearUsersSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AdminPage.L.usersSearch));
  }

  async typeTextUsersSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AdminPage.L.usersSearch), value);
  }

  async expectUsersSearchVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async expectUsersSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async expectUsersSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async expectUsersSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async expectUsersSearchValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.usersSearch), expected, timeoutMs);
  }

  async expectUsersSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async scrollUsersSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.usersSearch));
  }

  async clickInviteUser(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.inviteUser));
  }

  async doubleClickInviteUser(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.inviteUser));
  }

  async expectInviteUserVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.inviteUser), expected, timeoutMs);
  }

  async expectInviteUserContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.inviteUser), substring, timeoutMs);
  }

  async scrollInviteUserIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.inviteUser));
  }

  async getInnerTextShowing120Of46(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.showing120Of46));
  }

  async expectShowing120Of46Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.showing120Of46), expected, timeoutMs);
  }

  async expectShowing120Of46ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.showing120Of46), substring, timeoutMs);
  }

  async scrollShowing120Of46IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.showing120Of46));
  }

  async clickUsersPaginationPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPrevious));
  }

  async doubleClickUsersPaginationPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPrevious));
  }

  async expectUsersPaginationPreviousVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.usersPaginationPrevious), expected, timeoutMs);
  }

  async expectUsersPaginationPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.usersPaginationPrevious), substring, timeoutMs);
  }

  async scrollUsersPaginationPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPrevious));
  }

  async clickUsersPaginationPage1(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage1));
  }

  async doubleClickUsersPaginationPage1(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage1));
  }

  async expectUsersPaginationPage1Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.usersPaginationPage1), expected, timeoutMs);
  }

  async expectUsersPaginationPage1ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.usersPaginationPage1), substring, timeoutMs);
  }

  async scrollUsersPaginationPage1IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage1));
  }

  async clickUsersPaginationPage2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage2));
  }

  async doubleClickUsersPaginationPage2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage2));
  }

  async expectUsersPaginationPage2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.usersPaginationPage2), expected, timeoutMs);
  }

  async expectUsersPaginationPage2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.usersPaginationPage2), substring, timeoutMs);
  }

  async scrollUsersPaginationPage2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage2));
  }

  async clickUsersPaginationPage3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage3));
  }

  async doubleClickUsersPaginationPage3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage3));
  }

  async expectUsersPaginationPage3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.usersPaginationPage3), expected, timeoutMs);
  }

  async expectUsersPaginationPage3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.usersPaginationPage3), substring, timeoutMs);
  }

  async scrollUsersPaginationPage3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage3));
  }

  async clickUsersPaginationNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationNext));
  }

  async doubleClickUsersPaginationNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationNext));
  }

  async expectUsersPaginationNextVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.usersPaginationNext), expected, timeoutMs);
  }

  async expectUsersPaginationNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.usersPaginationNext), substring, timeoutMs);
  }

  async scrollUsersPaginationNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationNext));
  }

  async clickSendFeedback(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.sendFeedback));
  }

  async doubleClickSendFeedback(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.sendFeedback));
  }

  async expectSendFeedbackVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.sendFeedback), expected, timeoutMs);
  }

  async expectSendFeedbackContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.sendFeedback), substring, timeoutMs);
  }

  async scrollSendFeedbackIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.sendFeedback));
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /** Assert page title matches an expected string or regex. */
  async expectPageTitle(expected: string | RegExp, timeoutMs = 30_000): Promise<void> {
    await expect(this.page).toHaveTitle(expected, { timeout: timeoutMs });
  }

  /** Verify we are on the correct page using the title captured at record time. */
  async verifyOnPage(timeoutMs = 30_000): Promise<void> {
    await expect(this.page).toHaveTitle('Customer Experience Portal · UKG', { timeout: timeoutMs });
  }

  async clickInviteModalClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.inviteModalClose));
  }

  async doubleClickInviteModalClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.inviteModalClose));
  }

  async expectInviteModalCloseVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.inviteModalClose), expected, timeoutMs);
  }

  async expectInviteModalCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.inviteModalClose), substring, timeoutMs);
  }

  async scrollInviteModalCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.inviteModalClose));
  }

  async getInnerTextEmailAddress(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.emailAddress));
  }

  async expectEmailAddressVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.emailAddress), expected, timeoutMs);
  }

  async expectEmailAddressContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.emailAddress), substring, timeoutMs);
  }

  async scrollEmailAddressIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.emailAddress));
  }

  async fillInviteEmail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AdminPage.L.inviteEmail), value);
  }

  async clearInviteEmail(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AdminPage.L.inviteEmail));
  }

  async typeTextInviteEmail(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AdminPage.L.inviteEmail), value);
  }

  async expectInviteEmailVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async expectInviteEmailHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async expectInviteEmailEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async expectInviteEmailDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async expectInviteEmailValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.inviteEmail), expected, timeoutMs);
  }

  async expectInviteEmailFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async scrollInviteEmailIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.inviteEmail));
  }

  async getInnerTextRole(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.role));
  }

  async expectRoleVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.role), expected, timeoutMs);
  }

  async expectRoleContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.role), substring, timeoutMs);
  }

  async scrollRoleIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.role));
  }

  async selectInviteRoleSelect(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AdminPage.L.inviteRoleSelect), value);
  }

  async expectInviteRoleSelectVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async expectInviteRoleSelectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async expectInviteRoleSelectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async expectInviteRoleSelectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async expectInviteRoleSelectValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.inviteRoleSelect), expected, timeoutMs);
  }

  async expectInviteRoleSelectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async scrollInviteRoleSelectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.inviteRoleSelect));
  }

  async clickInviteCancel(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.inviteCancel));
  }

  async doubleClickInviteCancel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.inviteCancel));
  }

  async expectInviteCancelVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.inviteCancel), expected, timeoutMs);
  }

  async expectInviteCancelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.inviteCancel), substring, timeoutMs);
  }

  async scrollInviteCancelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.inviteCancel));
  }

  async clickInviteSend(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.inviteSend));
  }

  async doubleClickInviteSend(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.inviteSend));
  }

  async expectInviteSendVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.inviteSend), expected, timeoutMs);
  }

  async expectInviteSendContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.inviteSend), substring, timeoutMs);
  }

  async scrollInviteSendIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.inviteSend));
  }

  async getInnerTextRolesDefinedIn(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.rolesDefinedIn));
  }

  async expectRolesDefinedInVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.rolesDefinedIn), expected, timeoutMs);
  }

  async expectRolesDefinedInContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.rolesDefinedIn), substring, timeoutMs);
  }

  async scrollRolesDefinedInIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.rolesDefinedIn));
  }

  async getInnerTextClickARoleTo(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.clickARoleTo));
  }

  async expectClickARoleToVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.clickARoleTo), expected, timeoutMs);
  }

  async expectClickARoleToContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.clickARoleTo), substring, timeoutMs);
  }

  async scrollClickARoleToIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.clickARoleTo));
  }

  async clickRoleCard1(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.roleCard1));
  }

  async doubleClickRoleCard1(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.roleCard1));
  }

  async expectRoleCard1Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.roleCard1), expected, timeoutMs);
  }

  async expectRoleCard1ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.roleCard1), substring, timeoutMs);
  }

  async scrollRoleCard1IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.roleCard1));
  }

  async clickRoleCard2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.roleCard2));
  }

  async doubleClickRoleCard2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.roleCard2));
  }

  async expectRoleCard2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.roleCard2), expected, timeoutMs);
  }

  async expectRoleCard2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.roleCard2), substring, timeoutMs);
  }

  async scrollRoleCard2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.roleCard2));
  }

  async clickRoleCard3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.roleCard3));
  }

  async doubleClickRoleCard3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.roleCard3));
  }

  async expectRoleCard3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.roleCard3), expected, timeoutMs);
  }

  async expectRoleCard3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.roleCard3), substring, timeoutMs);
  }

  async scrollRoleCard3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.roleCard3));
  }

  async clickRoleCard4(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.roleCard4));
  }

  async doubleClickRoleCard4(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.roleCard4));
  }

  async expectRoleCard4Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.roleCard4), expected, timeoutMs);
  }

  async expectRoleCard4ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.roleCard4), substring, timeoutMs);
  }

  async scrollRoleCard4IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.roleCard4));
  }

  async fillAuditSearch(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AdminPage.L.auditSearch), value);
  }

  async clearAuditSearch(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AdminPage.L.auditSearch));
  }

  async typeTextAuditSearch(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AdminPage.L.auditSearch), value);
  }

  async expectAuditSearchVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async expectAuditSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async expectAuditSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async expectAuditSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async expectAuditSearchValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditSearch), expected, timeoutMs);
  }

  async expectAuditSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async scrollAuditSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditSearch));
  }

  async selectAuditCategoryFilter(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AdminPage.L.auditCategoryFilter), value);
  }

  async expectAuditCategoryFilterVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async expectAuditCategoryFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async expectAuditCategoryFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async expectAuditCategoryFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async expectAuditCategoryFilterValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditCategoryFilter), expected, timeoutMs);
  }

  async expectAuditCategoryFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async scrollAuditCategoryFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditCategoryFilter));
  }

  async selectAuditStatusFilter(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AdminPage.L.auditStatusFilter), value);
  }

  async expectAuditStatusFilterVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async expectAuditStatusFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async expectAuditStatusFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async expectAuditStatusFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async expectAuditStatusFilterValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditStatusFilter), expected, timeoutMs);
  }

  async expectAuditStatusFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async scrollAuditStatusFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditStatusFilter));
  }

  async clickAuditExport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.auditExport));
  }

  async doubleClickAuditExport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.auditExport));
  }

  async expectAuditExportVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditExport), expected, timeoutMs);
  }

  async expectAuditExportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditExport), substring, timeoutMs);
  }

  async scrollAuditExportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditExport));
  }

  async getInnerTextShowing110Of119(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdminPage.L.showing110Of119));
  }

  async expectShowing110Of119Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.showing110Of119), expected, timeoutMs);
  }

  async expectShowing110Of119ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.showing110Of119), substring, timeoutMs);
  }

  async scrollShowing110Of119IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.showing110Of119));
  }

  async clickAuditPaginationPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPrevious));
  }

  async doubleClickAuditPaginationPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPrevious));
  }

  async expectAuditPaginationPreviousVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditPaginationPrevious), expected, timeoutMs);
  }

  async expectAuditPaginationPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditPaginationPrevious), substring, timeoutMs);
  }

  async scrollAuditPaginationPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPrevious));
  }

  async clickAuditPaginationPage1(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage1));
  }

  async doubleClickAuditPaginationPage1(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage1));
  }

  async expectAuditPaginationPage1Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditPaginationPage1), expected, timeoutMs);
  }

  async expectAuditPaginationPage1ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditPaginationPage1), substring, timeoutMs);
  }

  async scrollAuditPaginationPage1IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage1));
  }

  async clickAuditPaginationPage2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage2));
  }

  async doubleClickAuditPaginationPage2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage2));
  }

  async expectAuditPaginationPage2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditPaginationPage2), expected, timeoutMs);
  }

  async expectAuditPaginationPage2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditPaginationPage2), substring, timeoutMs);
  }

  async scrollAuditPaginationPage2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage2));
  }

  async clickAuditPaginationPage12(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage12));
  }

  async doubleClickAuditPaginationPage12(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage12));
  }

  async expectAuditPaginationPage12Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditPaginationPage12), expected, timeoutMs);
  }

  async expectAuditPaginationPage12ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditPaginationPage12), substring, timeoutMs);
  }

  async scrollAuditPaginationPage12IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage12));
  }

  async clickAuditPaginationNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationNext));
  }

  async doubleClickAuditPaginationNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationNext));
  }

  async expectAuditPaginationNextVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditPaginationNext), expected, timeoutMs);
  }

  async expectAuditPaginationNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditPaginationNext), substring, timeoutMs);
  }

  async scrollAuditPaginationNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationNext));
  }

  // ── table[aria-label="Organization users"] ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getOrganizationUsersTableText(row: number, col: number | string): Promise<string> {
    return this.organizationUsers.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getOrganizationUsersTableColumn(col: number | string): Promise<string[]> {
    return this.organizationUsers.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getOrganizationUsersTableRowData(row: number): Promise<Record<string, string>> {
    return this.organizationUsers.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findOrganizationUsersTableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.organizationUsers.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findOrganizationUsersTableRowByText(text: string): Promise<number> {
    return this.organizationUsers.findRowByText(text);
  }

  /** Total number of body rows. */
  async getOrganizationUsersTableRowCount(): Promise<number> {
    return this.organizationUsers.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickOrganizationUsersTableLink(row: number, col: number | string): Promise<void> {
    return this.organizationUsers.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getOrganizationUsersTableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.organizationUsers.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkOrganizationUsersTableRow(row: number): Promise<void> {
    const cb = this.organizationUsers.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckOrganizationUsersTableRow(row: number): Promise<void> {
    const cb = this.organizationUsers.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isOrganizationUsersTableRowChecked(row: number): Promise<boolean> {
    return this.organizationUsers.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getOrganizationUsersTableSwitchState(row: number): Promise<boolean> {
    return this.organizationUsers.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleOrganizationUsersTableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.organizationUsers.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickOrganizationUsersTableButton(row: number, label?: string): Promise<void> {
    return this.organizationUsers.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickOrganizationUsersTableMenuOption(label: string): Promise<void> {
    return this.organizationUsers.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortOrganizationUsersTableBy(col: string): Promise<void> {
    return this.organizationUsers.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getOrganizationUsersTableInRow(row: number, selector: string): Locator {
    return this.organizationUsers.getInRow(row, selector);
  }

  // ── table[aria-label="Audit log"] ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getAuditLogTableText(row: number, col: number | string): Promise<string> {
    return this.auditLog.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getAuditLogTableColumn(col: number | string): Promise<string[]> {
    return this.auditLog.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getAuditLogTableRowData(row: number): Promise<Record<string, string>> {
    return this.auditLog.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findAuditLogTableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.auditLog.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findAuditLogTableRowByText(text: string): Promise<number> {
    return this.auditLog.findRowByText(text);
  }

  /** Total number of body rows. */
  async getAuditLogTableRowCount(): Promise<number> {
    return this.auditLog.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickAuditLogTableLink(row: number, col: number | string): Promise<void> {
    return this.auditLog.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getAuditLogTableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.auditLog.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkAuditLogTableRow(row: number): Promise<void> {
    const cb = this.auditLog.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckAuditLogTableRow(row: number): Promise<void> {
    const cb = this.auditLog.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isAuditLogTableRowChecked(row: number): Promise<boolean> {
    return this.auditLog.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getAuditLogTableSwitchState(row: number): Promise<boolean> {
    return this.auditLog.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleAuditLogTableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.auditLog.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickAuditLogTableButton(row: number, label?: string): Promise<void> {
    return this.auditLog.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickAuditLogTableMenuOption(label: string): Promise<void> {
    return this.auditLog.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortAuditLogTableBy(col: string): Promise<void> {
    return this.auditLog.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getAuditLogTableInRow(row: number, selector: string): Locator {
    return this.auditLog.getInRow(row, selector);
  }


  async longPressAdminTabUsers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.adminTabUsers));
  }

  async expectAdminTabUsersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.adminTabUsers), value, timeoutMs);
  }

  async expectAdminTabUsersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.adminTabUsers), timeoutMs);
  }

  async expectAdminTabUsersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.adminTabUsers), count, timeoutMs);
  }

  async longPressAdminTabRbac(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.adminTabRbac));
  }

  async expectAdminTabRbacValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.adminTabRbac), value, timeoutMs);
  }

  async expectAdminTabRbacChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.adminTabRbac), timeoutMs);
  }

  async expectAdminTabRbacCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.adminTabRbac), count, timeoutMs);
  }

  async longPressAdminTabAudit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.adminTabAudit));
  }

  async expectAdminTabAuditValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.adminTabAudit), value, timeoutMs);
  }

  async expectAdminTabAuditChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.adminTabAudit), timeoutMs);
  }

  async expectAdminTabAuditCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.adminTabAudit), count, timeoutMs);
  }

  async clickUsers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.users));
  }

  async doubleClickUsers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.users));
  }

  async longPressUsers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.users));
  }

  async expectUsersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.users), value, timeoutMs);
  }

  async expectUsersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.users), timeoutMs);
  }

  async expectUsersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.users), count, timeoutMs);
  }

  async expectUsersSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.usersSearch), expected, timeoutMs);
  }

  async expectUsersSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.usersSearch), substring, timeoutMs);
  }

  async expectUsersSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async expectUsersSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.usersSearch), timeoutMs);
  }

  async expectUsersSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.usersSearch), count, timeoutMs);
  }

  async longPressInviteUser(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.inviteUser));
  }

  async expectInviteUserValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.inviteUser), value, timeoutMs);
  }

  async expectInviteUserChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.inviteUser), timeoutMs);
  }

  async expectInviteUserCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.inviteUser), count, timeoutMs);
  }

  async clickShowing120Of46(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.showing120Of46));
  }

  async doubleClickShowing120Of46(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.showing120Of46));
  }

  async longPressShowing120Of46(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.showing120Of46));
  }

  async expectShowing120Of46Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.showing120Of46), value, timeoutMs);
  }

  async expectShowing120Of46Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.showing120Of46), timeoutMs);
  }

  async expectShowing120Of46Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.showing120Of46), count, timeoutMs);
  }

  async longPressUsersPaginationPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPrevious));
  }

  async expectUsersPaginationPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.usersPaginationPrevious), value, timeoutMs);
  }

  async expectUsersPaginationPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.usersPaginationPrevious), timeoutMs);
  }

  async expectUsersPaginationPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.usersPaginationPrevious), count, timeoutMs);
  }

  async longPressUsersPaginationPage1(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage1));
  }

  async expectUsersPaginationPage1Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.usersPaginationPage1), value, timeoutMs);
  }

  async expectUsersPaginationPage1Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.usersPaginationPage1), timeoutMs);
  }

  async expectUsersPaginationPage1Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.usersPaginationPage1), count, timeoutMs);
  }

  async longPressUsersPaginationPage2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage2));
  }

  async expectUsersPaginationPage2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.usersPaginationPage2), value, timeoutMs);
  }

  async expectUsersPaginationPage2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.usersPaginationPage2), timeoutMs);
  }

  async expectUsersPaginationPage2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.usersPaginationPage2), count, timeoutMs);
  }

  async longPressUsersPaginationPage3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationPage3));
  }

  async expectUsersPaginationPage3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.usersPaginationPage3), value, timeoutMs);
  }

  async expectUsersPaginationPage3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.usersPaginationPage3), timeoutMs);
  }

  async expectUsersPaginationPage3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.usersPaginationPage3), count, timeoutMs);
  }

  async longPressUsersPaginationNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.usersPaginationNext));
  }

  async expectUsersPaginationNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.usersPaginationNext), value, timeoutMs);
  }

  async expectUsersPaginationNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.usersPaginationNext), timeoutMs);
  }

  async expectUsersPaginationNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.usersPaginationNext), count, timeoutMs);
  }

  async longPressSendFeedback(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.sendFeedback));
  }

  async expectSendFeedbackValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.sendFeedback), value, timeoutMs);
  }

  async expectSendFeedbackChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.sendFeedback), timeoutMs);
  }

  async expectSendFeedbackCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.sendFeedback), count, timeoutMs);
  }

  async longPressInviteModalClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.inviteModalClose));
  }

  async expectInviteModalCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.inviteModalClose), value, timeoutMs);
  }

  async expectInviteModalCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.inviteModalClose), timeoutMs);
  }

  async expectInviteModalCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.inviteModalClose), count, timeoutMs);
  }

  async clickEmailAddress(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.emailAddress));
  }

  async doubleClickEmailAddress(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.emailAddress));
  }

  async longPressEmailAddress(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.emailAddress));
  }

  async expectEmailAddressValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.emailAddress), value, timeoutMs);
  }

  async expectEmailAddressEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.emailAddress), timeoutMs);
  }

  async expectEmailAddressCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.emailAddress), count, timeoutMs);
  }

  async expectInviteEmailText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.inviteEmail), expected, timeoutMs);
  }

  async expectInviteEmailContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.inviteEmail), substring, timeoutMs);
  }

  async expectInviteEmailChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async expectInviteEmailUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.inviteEmail), timeoutMs);
  }

  async expectInviteEmailCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.inviteEmail), count, timeoutMs);
  }

  async clickRole(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.role));
  }

  async doubleClickRole(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.role));
  }

  async longPressRole(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.role));
  }

  async expectRoleValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.role), value, timeoutMs);
  }

  async expectRoleEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.role), timeoutMs);
  }

  async expectRoleCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.role), count, timeoutMs);
  }

  async expectInviteRoleSelectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.inviteRoleSelect), expected, timeoutMs);
  }

  async expectInviteRoleSelectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.inviteRoleSelect), substring, timeoutMs);
  }

  async expectInviteRoleSelectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async expectInviteRoleSelectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.inviteRoleSelect), timeoutMs);
  }

  async expectInviteRoleSelectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.inviteRoleSelect), count, timeoutMs);
  }

  async longPressInviteCancel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.inviteCancel));
  }

  async expectInviteCancelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.inviteCancel), value, timeoutMs);
  }

  async expectInviteCancelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.inviteCancel), timeoutMs);
  }

  async expectInviteCancelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.inviteCancel), count, timeoutMs);
  }

  async longPressInviteSend(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.inviteSend));
  }

  async expectInviteSendValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.inviteSend), value, timeoutMs);
  }

  async expectInviteSendChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.inviteSend), timeoutMs);
  }

  async expectInviteSendCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.inviteSend), count, timeoutMs);
  }

  async clickRolesDefinedIn(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.rolesDefinedIn));
  }

  async doubleClickRolesDefinedIn(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.rolesDefinedIn));
  }

  async longPressRolesDefinedIn(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.rolesDefinedIn));
  }

  async expectRolesDefinedInValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.rolesDefinedIn), value, timeoutMs);
  }

  async expectRolesDefinedInEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.rolesDefinedIn), timeoutMs);
  }

  async expectRolesDefinedInCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.rolesDefinedIn), count, timeoutMs);
  }

  async clickClickARoleTo(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.clickARoleTo));
  }

  async doubleClickClickARoleTo(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.clickARoleTo));
  }

  async longPressClickARoleTo(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.clickARoleTo));
  }

  async expectClickARoleToValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.clickARoleTo), value, timeoutMs);
  }

  async expectClickARoleToEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.clickARoleTo), timeoutMs);
  }

  async expectClickARoleToCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.clickARoleTo), count, timeoutMs);
  }

  async longPressRoleCard1(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.roleCard1));
  }

  async expectRoleCard1Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.roleCard1), value, timeoutMs);
  }

  async expectRoleCard1Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.roleCard1), timeoutMs);
  }

  async expectRoleCard1Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.roleCard1), count, timeoutMs);
  }

  async longPressRoleCard2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.roleCard2));
  }

  async expectRoleCard2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.roleCard2), value, timeoutMs);
  }

  async expectRoleCard2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.roleCard2), timeoutMs);
  }

  async expectRoleCard2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.roleCard2), count, timeoutMs);
  }

  async longPressRoleCard3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.roleCard3));
  }

  async expectRoleCard3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.roleCard3), value, timeoutMs);
  }

  async expectRoleCard3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.roleCard3), timeoutMs);
  }

  async expectRoleCard3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.roleCard3), count, timeoutMs);
  }

  async longPressRoleCard4(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.roleCard4));
  }

  async expectRoleCard4Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.roleCard4), value, timeoutMs);
  }

  async expectRoleCard4Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.roleCard4), timeoutMs);
  }

  async expectRoleCard4Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.roleCard4), count, timeoutMs);
  }

  async expectAuditSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditSearch), expected, timeoutMs);
  }

  async expectAuditSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditSearch), substring, timeoutMs);
  }

  async expectAuditSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async expectAuditSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditSearch), timeoutMs);
  }

  async expectAuditSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditSearch), count, timeoutMs);
  }

  async expectAuditCategoryFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditCategoryFilter), expected, timeoutMs);
  }

  async expectAuditCategoryFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditCategoryFilter), substring, timeoutMs);
  }

  async expectAuditCategoryFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async expectAuditCategoryFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditCategoryFilter), timeoutMs);
  }

  async expectAuditCategoryFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditCategoryFilter), count, timeoutMs);
  }

  async expectAuditStatusFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdminPage.L.auditStatusFilter), expected, timeoutMs);
  }

  async expectAuditStatusFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdminPage.L.auditStatusFilter), substring, timeoutMs);
  }

  async expectAuditStatusFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async expectAuditStatusFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditStatusFilter), timeoutMs);
  }

  async expectAuditStatusFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditStatusFilter), count, timeoutMs);
  }

  async longPressAuditExport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.auditExport));
  }

  async expectAuditExportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditExport), value, timeoutMs);
  }

  async expectAuditExportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditExport), timeoutMs);
  }

  async expectAuditExportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditExport), count, timeoutMs);
  }

  async clickShowing110Of119(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdminPage.L.showing110Of119));
  }

  async doubleClickShowing110Of119(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdminPage.L.showing110Of119));
  }

  async longPressShowing110Of119(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.showing110Of119));
  }

  async expectShowing110Of119Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.showing110Of119), value, timeoutMs);
  }

  async expectShowing110Of119Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.showing110Of119), timeoutMs);
  }

  async expectShowing110Of119Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.showing110Of119), count, timeoutMs);
  }

  async longPressAuditPaginationPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPrevious));
  }

  async expectAuditPaginationPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditPaginationPrevious), value, timeoutMs);
  }

  async expectAuditPaginationPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditPaginationPrevious), timeoutMs);
  }

  async expectAuditPaginationPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditPaginationPrevious), count, timeoutMs);
  }

  async longPressAuditPaginationPage1(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage1));
  }

  async expectAuditPaginationPage1Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditPaginationPage1), value, timeoutMs);
  }

  async expectAuditPaginationPage1Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditPaginationPage1), timeoutMs);
  }

  async expectAuditPaginationPage1Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditPaginationPage1), count, timeoutMs);
  }

  async longPressAuditPaginationPage2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage2));
  }

  async expectAuditPaginationPage2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditPaginationPage2), value, timeoutMs);
  }

  async expectAuditPaginationPage2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditPaginationPage2), timeoutMs);
  }

  async expectAuditPaginationPage2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditPaginationPage2), count, timeoutMs);
  }

  async longPressAuditPaginationPage12(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationPage12));
  }

  async expectAuditPaginationPage12Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditPaginationPage12), value, timeoutMs);
  }

  async expectAuditPaginationPage12Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditPaginationPage12), timeoutMs);
  }

  async expectAuditPaginationPage12Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditPaginationPage12), count, timeoutMs);
  }

  async longPressAuditPaginationNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdminPage.L.auditPaginationNext));
  }

  async expectAuditPaginationNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdminPage.L.auditPaginationNext), value, timeoutMs);
  }

  async expectAuditPaginationNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdminPage.L.auditPaginationNext), timeoutMs);
  }

  async expectAuditPaginationNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdminPage.L.auditPaginationNext), count, timeoutMs);
  }

}
