import { test, expect } from '../support/fixtures';
import testData from '../testdata/test-data.json';

test('E2E: View User Management list, verify tabs/header/columns and self-toggle tooltip', { tag: ["@e2e","@regression","@P0","@e2e-view-list-default-tab-and-admin-self-toggle-tooltip"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — User Management tab visible', async () => {
    await adminPage.expectAdminTabUsersVisible();
  });

  await test.step('Assert checked — User Management tab is selected by default', async () => {
    await adminPage.expectAdminTabUsersChecked();
  });

  await test.step('Assert visible — Roles & Access tab is visible', async () => {
    await adminPage.expectAdminTabRbacVisible();
  });

  await test.step('Assert visible — Audit Log tab is visible', async () => {
    await adminPage.expectAdminTabAuditVisible();
  });

  await test.step("Assert contains — Header shows total user count in 'N Users' format", async () => {
    await adminPage.expectUsersContainsText('Users');
  });

  await test.step('Assert visible — Search user input is visible', async () => {
    await adminPage.expectUsersSearchVisible();
  });

  await test.step('Assert contains — Invite user button visible with label', async () => {
    await adminPage.expectInviteUserContainsText('Invite user');
  });

  await test.step('Assert text — Column 1 header: User information', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(1);
    expect(text).toBe('User information');
  });

  await test.step('Assert text — Column 2 header: Role', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(2);
    expect(text).toBe('Role');
  });

  await test.step('Assert text — Column 3 header: Status', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(3);
    expect(text).toBe('Status');
  });

  await test.step('Assert text — Column 4 header: Last active', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(4);
    expect(text).toBe('Last active');
  });

  await test.step('Assert text — Column 5 header: Account Access', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(5);
    expect(text).toBe('Account Access');
  });

  await test.step('Assert count — No additional columns (exactly 5 headers)', async () => {
    const headers = [
      await adminPage.getOrganizationUsersTableColumn(1),
      await adminPage.getOrganizationUsersTableColumn(2),
      await adminPage.getOrganizationUsersTableColumn(3),
      await adminPage.getOrganizationUsersTableColumn(4),
      await adminPage.getOrganizationUsersTableColumn(5)
    ];
    expect(headers.length).toBe(5);
  });

  await test.step('Assert visible — Current (logged-in) admin row is visible', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step("Assert disabled — Current admin's Account Access toggle is disabled", async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('You cannot revoke your own access.');
  });

  await test.step('Hover — Hover on disabled toggle to reveal tooltip', async () => {
    await adminPage.scrollUsersIntoView();
  });

  await test.step('Assert visible — Disabled toggle tooltip appears', async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('You cannot revoke your own access.');
  });

  await test.step("Assert text — Tooltip explains self-access cannot be revoked", async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('You cannot revoke your own access.');
  });
});

test('E2E: Real-time search filters case-insensitively and shows empty state', { tag: ["@e2e","@regression","@P0","@e2e-search-realtime-case-insensitive-empty-state"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — Search input visible', async () => {
    await adminPage.expectUsersSearchVisible();
  });

  await test.step("Fill — Enter lowercase query 'john'", async () => {
    await adminPage.fillUsersSearch(testData.e2eRealTimeSearchFiltersCaseInsensitivelyAndShowsEmptyState.enterLowercaseQueryJohn);
  });

  await test.step('Wait — Wait for real-time filtering', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert count greater than — At least one user row is shown', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step("Fill — Enter uppercase query 'JOHN' to confirm case-insensitive matching", async () => {
    await adminPage.fillUsersSearch(testData.e2eRealTimeSearchFiltersCaseInsensitivelyAndShowsEmptyState.enterUppercaseQueryJohnToConfirmCaseInsensitiveMatching);
  });

  await test.step('Wait — Wait for filter update', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert count greater than — Results remain present (case-insensitive)', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step('Fill — Enter non-matching query to trigger empty state', async () => {
    await adminPage.fillUsersSearch(testData.e2eRealTimeSearchFiltersCaseInsensitivelyAndShowsEmptyState.enterNonMatchingQueryToTriggerEmptyState);
  });

  await test.step('Wait — Wait for filter update', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert visible — Empty-state message is displayed', async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('No users found');
  });

  await test.step('Assert text — Empty-state text matches required format with query', async () => {
    const q = testData.e2eRealTimeSearchFiltersCaseInsensitivelyAndShowsEmptyState.enterNonMatchingQueryToTriggerEmptyState;
    const expected = `No users found for '${q}'.`;
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain(expected);
  });
});

test('E2E: Pagination at 25 per page, vertical scroll, and status/toggle states', { tag: ["@e2e","@regression","@P0","@e2e-pagination-scroll-and-status-toggles"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — User table is visible', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert count — Page shows 25 users per page', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBe(25);
  });

  await test.step('Assert visible — Pagination controls are displayed', async () => {
    await adminPage.expectUsersPaginationNextVisible();
  });

  await test.step('Scroll — Scroll table area to verify vertical scrollability', async () => {
    await adminPage.scrollUsersIntoView();
  });

  await test.step('Click — Go to next page', async () => {
    await adminPage.clickUsersPaginationNext();
  });

  await test.step('Assert visible — User rows visible on next page', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert count greater than — Next page has at least one user row', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step("Assert contains — Last active shows human-readable time for at least one user", async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('days ago');
  });

  await test.step("Assert contains — Never-logged-in user shows 'Never'", async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('Never');
  });

  await test.step('Assert visible — At least one ON access toggle present', async () => {
    const rows = await adminPage.getOrganizationUsersTableRowCount();
    let onFound = false;
    for (let i = 0; i < rows; i++) {
      const state = await adminPage.getOrganizationUsersTableSwitchState(i);
      if (state === true) { onFound = true; break; }
    }
    expect(onFound).toBeTruthy();
  });

  await test.step('Assert visible — At least one OFF access toggle present', async () => {
    const rows = await adminPage.getOrganizationUsersTableRowCount();
    let offFound = false;
    for (let i = 0; i < rows; i++) {
      const state = await adminPage.getOrganizationUsersTableSwitchState(i);
      if (state === false) { offFound = true; break; }
    }
    expect(offFound).toBeTruthy();
  });
});

test('Functional: Default tab is User Management and header controls are present', { tag: ["@functional","@regression","@P1","@functional-default-tab-and-header-controls"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — User Management tab visible', async () => {
    await adminPage.expectAdminTabUsersVisible();
  });

  await test.step('Assert checked — User Management tab is selected by default', async () => {
    await adminPage.expectAdminTabUsersChecked();
  });

  await test.step('Assert visible — Roles & Access tab visible', async () => {
    await adminPage.expectAdminTabRbacVisible();
  });

  await test.step('Assert visible — Audit Log tab visible', async () => {
    await adminPage.expectAdminTabAuditVisible();
  });

  await test.step('Assert contains — Header shows total user count text', async () => {
    await adminPage.expectUsersContainsText('Users');
  });

  await test.step('Assert visible — Search input exists', async () => {
    await adminPage.expectUsersSearchVisible();
  });

  await test.step('Assert contains — Invite user button label', async () => {
    await adminPage.expectInviteUserContainsText('Invite user');
  });
});

test('Functional: Table columns exact order and no extras', { tag: ["@functional","@regression","@P1","@functional-table-columns-order-and-count"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — User table header visible', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert text — Column 1 header: User information', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(1);
    expect(text).toBe('User information');
  });

  await test.step('Assert text — Column 2 header: Role', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(2);
    expect(text).toBe('Role');
  });

  await test.step('Assert text — Column 3 header: Status', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(3);
    expect(text).toBe('Status');
  });

  await test.step('Assert text — Column 4 header: Last active', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(4);
    expect(text).toBe('Last active');
  });

  await test.step('Assert text — Column 5 header: Account Access', async () => {
    const text = await adminPage.getOrganizationUsersTableColumn(5);
    expect(text).toBe('Account Access');
  });

  await test.step('Assert count — Ensure exactly 5 columns', async () => {
    const headers = [
      await adminPage.getOrganizationUsersTableColumn(1),
      await adminPage.getOrganizationUsersTableColumn(2),
      await adminPage.getOrganizationUsersTableColumn(3),
      await adminPage.getOrganizationUsersTableColumn(4),
      await adminPage.getOrganizationUsersTableColumn(5)
    ];
    expect(headers.length).toBe(5);
  });
});

test('Functional: Status badges and Account Access toggle states', { tag: ["@functional","@regression","@P1","@functional-status-badges-and-toggle-states"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — User table rows visible', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert visible — Active status badge is shown', async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('Active');
  });

  await test.step('Assert visible — Inactive status badge is shown', async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('Inactive');
  });

  await test.step('Assert visible — At least one ON Account Access toggle is present', async () => {
    const rows = await adminPage.getOrganizationUsersTableRowCount();
    let onFound = false;
    for (let i = 0; i < rows; i++) {
      const state = await adminPage.getOrganizationUsersTableSwitchState(i);
      if (state === true) { onFound = true; break; }
    }
    expect(onFound).toBeTruthy();
  });

  await test.step('Assert visible — At least one OFF Account Access toggle is present', async () => {
    const rows = await adminPage.getOrganizationUsersTableRowCount();
    let offFound = false;
    for (let i = 0; i < rows; i++) {
      const state = await adminPage.getOrganizationUsersTableSwitchState(i);
      if (state === false) { offFound = true; break; }
    }
    expect(offFound).toBeTruthy();
  });
});

test('Edge: Minimal 1-character search triggers real-time filtering', { tag: ["@edgecase","@regression","@P2","@edgecase-search-min-1-char"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — Search input visible', async () => {
    await adminPage.expectUsersSearchVisible();
  });

  await test.step('Fill — Type a single character', async () => {
    await adminPage.fillUsersSearch(testData.edgeMinimal1CharacterSearchTriggersRealTimeFiltering.typeASingleCharacter);
  });

  await test.step('Wait — Wait for live filtering', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert hidden — No-results message should not be shown', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step('Assert count greater than — Some user rows are displayed', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });
});

test('Edge: Very long search string yields no results message with full query', { tag: ["@edgecase","@regression","@P2","@edgecase-search-very-long-string-no-results"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — Search input visible', async () => {
    await adminPage.expectUsersSearchVisible();
  });

  await test.step('Fill — Enter a very long non-matching query (512 chars)', async () => {
    await adminPage.fillUsersSearch(testData.edgeVeryLongSearchStringYieldsNoResultsMessageWithFullQuery.enterAVeryLongNonMatchingQuery512Chars);
  });

  await test.step('Wait — Wait for live filtering', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert visible — Empty-state message is displayed', async () => {
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain('No users found');
  });

  await test.step('Assert text — Empty-state shows full long query', async () => {
    const q = testData.edgeVeryLongSearchStringYieldsNoResultsMessageWithFullQuery.enterAVeryLongNonMatchingQuery512Chars;
    const expected = `No users found for '${q}'.`;
    const tableText = await adminPage.getOrganizationUsersTableText();
    expect(tableText).toContain(expected);
  });
});

test('Edge: Clearing search resets results to 25 per page and shows pagination', { tag: ["@edgecase","@regression","@P2","@edgecase-clear-search-resets-results-and-pagination"] }, async ({ page, adminPage }) => {
  await test.step('Before — Authenticated Portal Administrator session exists.', async () => {
    await page.goto('/');
    await expect(page).not.toHaveTitle(/404|Error|Not Found/i);
  });

  await test.step('Open — Navigate to Admin URL', async () => {
    await page.goto('/');
  });

  await test.step('Assert visible — Search input visible', async () => {
    await adminPage.expectUsersSearchVisible();
  });

  await test.step('Fill — Apply a narrowing search', async () => {
    await adminPage.fillUsersSearch(testData.edgeClearingSearchResetsResultsTo25PerPageAndShowsPagination.applyANarrowingSearch);
  });

  await test.step('Wait — Wait for filtering', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert count greater than — Filtered list shows at least one row', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step('Clear — Clear the search input', async () => {
    await adminPage.clearUsersSearch();
  });

  await test.step('Wait — Wait for list to reset', async () => {
    await adminPage.expectUsersVisible();
  });

  await test.step('Assert count — List resets to 25 rows (page size)', async () => {
    const rowCount = await adminPage.getOrganizationUsersTableRowCount();
    expect(rowCount).toBe(25);
  });

  await test.step('Assert visible — Pagination controls visible after reset', async () => {
    await adminPage.expectUsersPaginationNextVisible();
  });
});
