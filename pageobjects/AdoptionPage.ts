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

export class AdoptionPage {
  private static readonly L = {
    atlasInsightsAdoption: { strategy: 'text' as const, value: 'Atlas Insights · Adoption', actionKind: 'text' as const },
    option: { strategy: 'css' as const, value: '[role="option"]', actionKind: 'generic' as const },
    optionOption: { strategy: 'css' as const, value: '[role="option"]', actionKind: 'generic' as const },
    input: { strategy: 'placeholder' as const, value: 'How can we help you today', actionKind: 'textbox' as const },
    askAtlas: { strategy: 'text' as const, value: 'Ask Atlas', actionKind: 'text' as const },
    vsUkgBenchmarks: { strategy: 'role' as const, value: 'vs UKG benchmarks', role: 'button', actionKind: 'button' as const },
    perProductAdoption: { strategy: 'role' as const, value: 'Per-product adoption', role: 'button', actionKind: 'button' as const },
    distinctUsersTrend: { strategy: 'role' as const, value: 'Distinct users trend', role: 'button', actionKind: 'button' as const },
    adoptionOpportunities: { strategy: 'role' as const, value: 'Adoption opportunities', role: 'button', actionKind: 'button' as const },
    adoptionOverview: { strategy: 'text' as const, value: 'Adoption overview', actionKind: 'text' as const },
    fY26AccountAdoption: { strategy: 'text' as const, value: 'FY26 Account Adoption', actionKind: 'text' as const },
    element: { strategy: 'text' as const, value: '88%', actionKind: 'text' as const },
    yoY: { strategy: 'text' as const, value: '↑ 25.7% YoY', actionKind: 'text' as const },
    activeProductModules: { strategy: 'text' as const, value: 'Active Product Modules', actionKind: 'text' as const },
    productsActiveInFY26: { strategy: 'text' as const, value: 'Products active in FY26', actionKind: 'text' as const },
    avgMonthlyUsers: { strategy: 'text' as const, value: 'Avg Monthly Users', actionKind: 'text' as const },
    element2: { strategy: 'text' as const, value: '28,450', actionKind: 'text' as const },
    acrossAllProducts: { strategy: 'text' as const, value: 'Across all products · FY26', actionKind: 'text' as const },
    yoYAdoptionGrowth: { strategy: 'text' as const, value: 'YoY Adoption Growth', actionKind: 'text' as const },
    element3: { strategy: 'text' as const, value: '+25.7%', actionKind: 'text' as const },
    ukgAvg257: { strategy: 'text' as const, value: 'UKG avg ↑ 25.7%', actionKind: 'text' as const },
    adoptionMetrics: { strategy: 'role' as const, value: 'Adoption Metrics', role: 'button', actionKind: 'button' as const },
    userEngagement: { strategy: 'role' as const, value: 'User Engagement', role: 'button', actionKind: 'button' as const },
    ukgBenchmarkVsAccount: { strategy: 'text' as const, value: 'UKG Benchmark vs Account Adoption — FY25 & FY26', actionKind: 'text' as const },
    ukgBenchmark: { strategy: 'text' as const, value: 'UKG Benchmark', actionKind: 'text' as const },
    fY25Adoption: { strategy: 'text' as const, value: 'FY25 Adoption', actionKind: 'text' as const },
    fY26Adoption: { strategy: 'text' as const, value: 'FY26 Adoption', actionKind: 'text' as const },
    product: { strategy: 'text' as const, value: 'Product', actionKind: 'text' as const },
    element4: { strategy: 'text' as const, value: '0%', actionKind: 'text' as const },
    element5: { strategy: 'text' as const, value: '25%', actionKind: 'text' as const },
    element6: { strategy: 'text' as const, value: '50%', actionKind: 'text' as const },
    element7: { strategy: 'text' as const, value: '75%', actionKind: 'text' as const },
    element8: { strategy: 'text' as const, value: '100%', actionKind: 'text' as const },
    fY26Adoption2: { strategy: 'text' as const, value: 'FY26 Adoption', actionKind: 'text' as const },
    ukgDimensionsCoreAnalytics: { strategy: 'text' as const, value: 'UKG Dimensions Core Analytics', actionKind: 'text' as const },
    ukgDimensions: { strategy: 'text' as const, value: 'UKG Dimensions', actionKind: 'text' as const },
    element9: { strategy: 'text' as const, value: '60%', actionKind: 'text' as const },
    element10: { strategy: 'text' as const, value: '90%', actionKind: 'text' as const },
    element11: { strategy: 'text' as const, value: '100%', actionKind: 'text' as const },
    element12: { strategy: 'text' as const, value: '100%', actionKind: 'text' as const },
    ukgDimensionsScheduling: { strategy: 'text' as const, value: 'UKG Dimensions Scheduling', actionKind: 'text' as const },
    ukgDimensions2: { strategy: 'text' as const, value: 'UKG Dimensions', actionKind: 'text' as const },
    element13: { strategy: 'text' as const, value: '36%', actionKind: 'text' as const },
    element14: { strategy: 'text' as const, value: '90%', actionKind: 'text' as const },
    element15: { strategy: 'text' as const, value: '20%', actionKind: 'text' as const },
    element16: { strategy: 'text' as const, value: '20%', actionKind: 'text' as const },
    ukgDimensionsCompliance: { strategy: 'text' as const, value: 'UKG Dimensions Compliance', actionKind: 'text' as const },
    ukgDimensions3: { strategy: 'text' as const, value: 'UKG Dimensions', actionKind: 'text' as const },
    element17: { strategy: 'text' as const, value: '77%', actionKind: 'text' as const },
    element18: { strategy: 'text' as const, value: '79%', actionKind: 'text' as const },
    element19: { strategy: 'text' as const, value: '75%', actionKind: 'text' as const },
    element20: { strategy: 'text' as const, value: '75%', actionKind: 'text' as const },
    ukgReadyHr: { strategy: 'text' as const, value: 'UKG Ready HR', actionKind: 'text' as const },
    ukgReady: { strategy: 'text' as const, value: 'UKG Ready', actionKind: 'text' as const },
    element21: { strategy: 'text' as const, value: '60%', actionKind: 'text' as const },
    element22: { strategy: 'text' as const, value: '90%', actionKind: 'text' as const },
    element23: { strategy: 'text' as const, value: '100%', actionKind: 'text' as const },
    element24: { strategy: 'text' as const, value: '100%', actionKind: 'text' as const },
    ukgReadyPayrollBenefits: { strategy: 'text' as const, value: 'UKG Ready Payroll Benefits', actionKind: 'text' as const },
    ukgReady2: { strategy: 'text' as const, value: 'UKG Ready', actionKind: 'text' as const },
    element25: { strategy: 'text' as const, value: '36%', actionKind: 'text' as const },
    element26: { strategy: 'text' as const, value: '90%', actionKind: 'text' as const },
    element27: { strategy: 'text' as const, value: '20%', actionKind: 'text' as const },
    element28: { strategy: 'text' as const, value: '20%', actionKind: 'text' as const },
    ukgReadyTime: { strategy: 'text' as const, value: 'UKG Ready Time', actionKind: 'text' as const },
    ukgReady3: { strategy: 'text' as const, value: 'UKG Ready', actionKind: 'text' as const },
    element29: { strategy: 'text' as const, value: '77%', actionKind: 'text' as const },
    element30: { strategy: 'text' as const, value: '79%', actionKind: 'text' as const },
    element31: { strategy: 'text' as const, value: '75%', actionKind: 'text' as const },
    element32: { strategy: 'text' as const, value: '75%', actionKind: 'text' as const },
    coreProductAdoptionTrend: { strategy: 'text' as const, value: 'Core Product Adoption Trend - Monthly', actionKind: 'text' as const },
    fY25Adoption2: { strategy: 'text' as const, value: 'FY25 Adoption', actionKind: 'text' as const },
    fY26Adoption3: { strategy: 'text' as const, value: 'FY26 Adoption', actionKind: 'text' as const },
    productAdoptionFY25: { strategy: 'text' as const, value: 'Product Adoption — FY25 & FY26 vs UKG Benchmark', actionKind: 'text' as const },
    billedQuantityByMonth: { strategy: 'text' as const, value: 'Billed Quantity by Month', actionKind: 'text' as const },
    minQuantity: { strategy: 'text' as const, value: 'Min Quantity', actionKind: 'text' as const },
    billedQuantity: { strategy: 'text' as const, value: 'Billed Quantity', actionKind: 'text' as const },
    adoptionSummary: { strategy: 'text' as const, value: 'Adoption Summary', actionKind: 'text' as const },
    totalActiveProducts: { strategy: 'text' as const, value: 'Total active products', actionKind: 'text' as const },
    element33: { strategy: 'text' as const, value: '88%', actionKind: 'text' as const },
    fY25Adoption3: { strategy: 'text' as const, value: 'FY25 Adoption', actionKind: 'text' as const },
    element34: { strategy: 'text' as const, value: '70%', actionKind: 'text' as const },
    yoYGrowth: { strategy: 'text' as const, value: 'YoY Growth', actionKind: 'text' as const },
    element35: { strategy: 'text' as const, value: '+25.7%', actionKind: 'text' as const },
    activeModules: { strategy: 'text' as const, value: 'Active Modules', actionKind: 'text' as const },
    element36: { strategy: 'text' as const, value: '6/6', actionKind: 'text' as const },
    avgMonthlyUsers2: { strategy: 'text' as const, value: 'Avg Monthly Users', actionKind: 'text' as const },
    element37: { strategy: 'text' as const, value: '28,450', actionKind: 'text' as const },
    billedQtyCurrent: { strategy: 'text' as const, value: 'Billed Qty (current)', actionKind: 'text' as const },
    element38: { strategy: 'text' as const, value: '32,500', actionKind: 'text' as const },
    minContractedQty: { strategy: 'text' as const, value: 'Min Contracted Qty', actionKind: 'text' as const },
    element39: { strategy: 'text' as const, value: '30,000', actionKind: 'text' as const },
    productsVsBenchmark: { strategy: 'text' as const, value: 'Products vs Benchmark', actionKind: 'text' as const },
    ukgDimensionsCoreAnalytics2: { strategy: 'text' as const, value: 'UKG Dimensions Core Analytics', actionKind: 'text' as const },
    pts: { strategy: 'text' as const, value: '+10% pts', actionKind: 'text' as const },
    ukgDimensionsScheduling2: { strategy: 'text' as const, value: 'UKG Dimensions Scheduling', actionKind: 'text' as const },
    pts2: { strategy: 'text' as const, value: '−70% pts', actionKind: 'text' as const },
    ukgDimensionsCompliance2: { strategy: 'text' as const, value: 'UKG Dimensions Compliance', actionKind: 'text' as const },
    pts3: { strategy: 'text' as const, value: '−2% pts', actionKind: 'text' as const },
    ukgReadyHr2: { strategy: 'text' as const, value: 'UKG Ready HR', actionKind: 'text' as const },
    pts4: { strategy: 'text' as const, value: '+10% pts', actionKind: 'text' as const },
    ukgReadyPayrollBenefits2: { strategy: 'text' as const, value: 'UKG Ready Payroll Benefits', actionKind: 'text' as const },
    pts5: { strategy: 'text' as const, value: '−70% pts', actionKind: 'text' as const },
    ukgReadyTime2: { strategy: 'text' as const, value: 'UKG Ready Time', actionKind: 'text' as const },
    pts6: { strategy: 'text' as const, value: '−2% pts', actionKind: 'text' as const },
  } as const;

  readonly minW640px1: WebTable; // columns: ["Product", "UKG Benchmark", "FY25 Adoption", "FY26 Adoption", "Licenses", "Avg monthly users"]

  constructor(private readonly page: Page) {
    this.minW640px1 = webTable(this.page, 'table');
  }

  async getInnerTextAtlasInsightsAdoption(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption));
  }

  async expectAtlasInsightsAdoptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), expected, timeoutMs);
  }

  async expectAtlasInsightsAdoptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), substring, timeoutMs);
  }

  async scrollAtlasInsightsAdoptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption));
  }

  async clickOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.option));
  }

  async doubleClickOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.option));
  }

  async expectOptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.option), expected, timeoutMs);
  }

  async expectOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.option), substring, timeoutMs);
  }

  async scrollOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.option));
  }

  async clickOptionOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.optionOption));
  }

  async doubleClickOptionOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.optionOption));
  }

  async expectOptionOptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.optionOption), expected, timeoutMs);
  }

  async expectOptionOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.optionOption), substring, timeoutMs);
  }

  async scrollOptionOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.optionOption));
  }

  async fillInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AdoptionPage.L.input), value);
  }

  async clearInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AdoptionPage.L.input));
  }

  async typeTextInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AdoptionPage.L.input), value);
  }

  async expectInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async expectInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async expectInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async expectInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async expectInputValue(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.input), expected, timeoutMs);
  }

  async expectInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async scrollInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.input));
  }

  async getInnerTextAskAtlas(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.askAtlas));
  }

  async expectAskAtlasVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.askAtlas), expected, timeoutMs);
  }

  async expectAskAtlasContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.askAtlas), substring, timeoutMs);
  }

  async scrollAskAtlasIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.askAtlas));
  }

  async clickVsUkgBenchmarks(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks));
  }

  async doubleClickVsUkgBenchmarks(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks));
  }

  async expectVsUkgBenchmarksVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), expected, timeoutMs);
  }

  async expectVsUkgBenchmarksContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), substring, timeoutMs);
  }

  async scrollVsUkgBenchmarksIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks));
  }

  async clickPerProductAdoption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.perProductAdoption));
  }

  async doubleClickPerProductAdoption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.perProductAdoption));
  }

  async expectPerProductAdoptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.perProductAdoption), expected, timeoutMs);
  }

  async expectPerProductAdoptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.perProductAdoption), substring, timeoutMs);
  }

  async scrollPerProductAdoptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.perProductAdoption));
  }

  async clickDistinctUsersTrend(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.distinctUsersTrend));
  }

  async doubleClickDistinctUsersTrend(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.distinctUsersTrend));
  }

  async expectDistinctUsersTrendVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), expected, timeoutMs);
  }

  async expectDistinctUsersTrendContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), substring, timeoutMs);
  }

  async scrollDistinctUsersTrendIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.distinctUsersTrend));
  }

  async clickAdoptionOpportunities(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOpportunities));
  }

  async doubleClickAdoptionOpportunities(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOpportunities));
  }

  async expectAdoptionOpportunitiesVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), expected, timeoutMs);
  }

  async expectAdoptionOpportunitiesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), substring, timeoutMs);
  }

  async scrollAdoptionOpportunitiesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOpportunities));
  }

  async getInnerTextAdoptionOverview(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOverview));
  }

  async expectAdoptionOverviewVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.adoptionOverview), expected, timeoutMs);
  }

  async expectAdoptionOverviewContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.adoptionOverview), substring, timeoutMs);
  }

  async scrollAdoptionOverviewIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOverview));
  }

  async getInnerTextFY26AccountAdoption(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption));
  }

  async expectFY26AccountAdoptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), expected, timeoutMs);
  }

  async expectFY26AccountAdoptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), substring, timeoutMs);
  }

  async scrollFY26AccountAdoptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption));
  }

  async getInnerTextElement(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element));
  }

  async expectElementVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element), expected, timeoutMs);
  }

  async expectElementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element), substring, timeoutMs);
  }

  async scrollElementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element));
  }

  async getInnerTextYoY(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.yoY));
  }

  async expectYoYVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.yoY), expected, timeoutMs);
  }

  async expectYoYContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.yoY), substring, timeoutMs);
  }

  async scrollYoYIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.yoY));
  }

  async getInnerTextActiveProductModules(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.activeProductModules));
  }

  async expectActiveProductModulesVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.activeProductModules), expected, timeoutMs);
  }

  async expectActiveProductModulesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.activeProductModules), substring, timeoutMs);
  }

  async scrollActiveProductModulesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.activeProductModules));
  }

  async getInnerTextProductsActiveInFY26(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.productsActiveInFY26));
  }

  async expectProductsActiveInFY26Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), expected, timeoutMs);
  }

  async expectProductsActiveInFY26ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), substring, timeoutMs);
  }

  async scrollProductsActiveInFY26IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.productsActiveInFY26));
  }

  async getInnerTextAvgMonthlyUsers(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers));
  }

  async expectAvgMonthlyUsersVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), expected, timeoutMs);
  }

  async expectAvgMonthlyUsersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), substring, timeoutMs);
  }

  async scrollAvgMonthlyUsersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers));
  }

  async getInnerTextElement2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element2));
  }

  async expectElement2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element2), expected, timeoutMs);
  }

  async expectElement2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element2), substring, timeoutMs);
  }

  async scrollElement2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element2));
  }

  async getInnerTextAcrossAllProducts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.acrossAllProducts));
  }

  async expectAcrossAllProductsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.acrossAllProducts), expected, timeoutMs);
  }

  async expectAcrossAllProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.acrossAllProducts), substring, timeoutMs);
  }

  async scrollAcrossAllProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.acrossAllProducts));
  }

  async getInnerTextYoYAdoptionGrowth(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth));
  }

  async expectYoYAdoptionGrowthVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), expected, timeoutMs);
  }

  async expectYoYAdoptionGrowthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), substring, timeoutMs);
  }

  async scrollYoYAdoptionGrowthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth));
  }

  async getInnerTextElement3(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element3));
  }

  async expectElement3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element3), expected, timeoutMs);
  }

  async expectElement3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element3), substring, timeoutMs);
  }

  async scrollElement3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element3));
  }

  async getInnerTextUkgAvg257(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgAvg257));
  }

  async expectUkgAvg257Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgAvg257), expected, timeoutMs);
  }

  async expectUkgAvg257ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgAvg257), substring, timeoutMs);
  }

  async scrollUkgAvg257IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgAvg257));
  }

  async clickAdoptionMetrics(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionMetrics));
  }

  async doubleClickAdoptionMetrics(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionMetrics));
  }

  async expectAdoptionMetricsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.adoptionMetrics), expected, timeoutMs);
  }

  async expectAdoptionMetricsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.adoptionMetrics), substring, timeoutMs);
  }

  async scrollAdoptionMetricsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionMetrics));
  }

  async clickUserEngagement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.userEngagement));
  }

  async doubleClickUserEngagement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.userEngagement));
  }

  async expectUserEngagementVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.userEngagement), expected, timeoutMs);
  }

  async expectUserEngagementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.userEngagement), substring, timeoutMs);
  }

  async scrollUserEngagementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.userEngagement));
  }

  async getInnerTextUkgBenchmarkVsAccount(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount));
  }

  async expectUkgBenchmarkVsAccountVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), expected, timeoutMs);
  }

  async expectUkgBenchmarkVsAccountContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), substring, timeoutMs);
  }

  async scrollUkgBenchmarkVsAccountIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount));
  }

  async getInnerTextUkgBenchmark(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmark));
  }

  async expectUkgBenchmarkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgBenchmark), expected, timeoutMs);
  }

  async expectUkgBenchmarkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgBenchmark), substring, timeoutMs);
  }

  async scrollUkgBenchmarkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmark));
  }

  async getInnerTextFY25Adoption(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption));
  }

  async expectFY25AdoptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY25Adoption), expected, timeoutMs);
  }

  async expectFY25AdoptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY25Adoption), substring, timeoutMs);
  }

  async scrollFY25AdoptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption));
  }

  async getInnerTextFY26Adoption(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption));
  }

  async expectFY26AdoptionVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY26Adoption), expected, timeoutMs);
  }

  async expectFY26AdoptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY26Adoption), substring, timeoutMs);
  }

  async scrollFY26AdoptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption));
  }

  async getInnerTextProduct(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.product));
  }

  async expectProductVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.product), expected, timeoutMs);
  }

  async expectProductContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.product), substring, timeoutMs);
  }

  async scrollProductIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.product));
  }

  async getInnerTextElement4(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element4));
  }

  async expectElement4Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element4), expected, timeoutMs);
  }

  async expectElement4ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element4), substring, timeoutMs);
  }

  async scrollElement4IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element4));
  }

  async getInnerTextElement5(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element5));
  }

  async expectElement5Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element5), expected, timeoutMs);
  }

  async expectElement5ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element5), substring, timeoutMs);
  }

  async scrollElement5IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element5));
  }

  async getInnerTextElement6(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element6));
  }

  async expectElement6Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element6), expected, timeoutMs);
  }

  async expectElement6ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element6), substring, timeoutMs);
  }

  async scrollElement6IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element6));
  }

  async getInnerTextElement7(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element7));
  }

  async expectElement7Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element7), expected, timeoutMs);
  }

  async expectElement7ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element7), substring, timeoutMs);
  }

  async scrollElement7IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element7));
  }

  async getInnerTextElement8(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element8));
  }

  async expectElement8Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element8), expected, timeoutMs);
  }

  async expectElement8ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element8), substring, timeoutMs);
  }

  async scrollElement8IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element8));
  }

  async getInnerTextFY26Adoption2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption2));
  }

  async expectFY26Adoption2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY26Adoption2), expected, timeoutMs);
  }

  async expectFY26Adoption2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY26Adoption2), substring, timeoutMs);
  }

  async scrollFY26Adoption2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption2));
  }

  async getInnerTextUkgDimensionsCoreAnalytics(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics));
  }

  async expectUkgDimensionsCoreAnalyticsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), expected, timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), substring, timeoutMs);
  }

  async scrollUkgDimensionsCoreAnalyticsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics));
  }

  async getInnerTextUkgDimensions(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions));
  }

  async expectUkgDimensionsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensions), expected, timeoutMs);
  }

  async expectUkgDimensionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensions), substring, timeoutMs);
  }

  async scrollUkgDimensionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions));
  }

  async getInnerTextElement9(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element9));
  }

  async expectElement9Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element9), expected, timeoutMs);
  }

  async expectElement9ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element9), substring, timeoutMs);
  }

  async scrollElement9IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element9));
  }

  async getInnerTextElement10(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element10));
  }

  async expectElement10Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element10), expected, timeoutMs);
  }

  async expectElement10ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element10), substring, timeoutMs);
  }

  async scrollElement10IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element10));
  }

  async getInnerTextElement11(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element11));
  }

  async expectElement11Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element11), expected, timeoutMs);
  }

  async expectElement11ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element11), substring, timeoutMs);
  }

  async scrollElement11IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element11));
  }

  async getInnerTextElement12(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element12));
  }

  async expectElement12Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element12), expected, timeoutMs);
  }

  async expectElement12ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element12), substring, timeoutMs);
  }

  async scrollElement12IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element12));
  }

  async getInnerTextUkgDimensionsScheduling(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling));
  }

  async expectUkgDimensionsSchedulingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), expected, timeoutMs);
  }

  async expectUkgDimensionsSchedulingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), substring, timeoutMs);
  }

  async scrollUkgDimensionsSchedulingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling));
  }

  async getInnerTextUkgDimensions2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions2));
  }

  async expectUkgDimensions2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensions2), expected, timeoutMs);
  }

  async expectUkgDimensions2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensions2), substring, timeoutMs);
  }

  async scrollUkgDimensions2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions2));
  }

  async getInnerTextElement13(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element13));
  }

  async expectElement13Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element13), expected, timeoutMs);
  }

  async expectElement13ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element13), substring, timeoutMs);
  }

  async scrollElement13IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element13));
  }

  async getInnerTextElement14(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element14));
  }

  async expectElement14Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element14), expected, timeoutMs);
  }

  async expectElement14ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element14), substring, timeoutMs);
  }

  async scrollElement14IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element14));
  }

  async getInnerTextElement15(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element15));
  }

  async expectElement15Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element15), expected, timeoutMs);
  }

  async expectElement15ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element15), substring, timeoutMs);
  }

  async scrollElement15IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element15));
  }

  async getInnerTextElement16(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element16));
  }

  async expectElement16Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element16), expected, timeoutMs);
  }

  async expectElement16ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element16), substring, timeoutMs);
  }

  async scrollElement16IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element16));
  }

  async getInnerTextUkgDimensionsCompliance(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance));
  }

  async expectUkgDimensionsComplianceVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), expected, timeoutMs);
  }

  async expectUkgDimensionsComplianceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), substring, timeoutMs);
  }

  async scrollUkgDimensionsComplianceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance));
  }

  async getInnerTextUkgDimensions3(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions3));
  }

  async expectUkgDimensions3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensions3), expected, timeoutMs);
  }

  async expectUkgDimensions3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensions3), substring, timeoutMs);
  }

  async scrollUkgDimensions3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions3));
  }

  async getInnerTextElement17(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element17));
  }

  async expectElement17Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element17), expected, timeoutMs);
  }

  async expectElement17ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element17), substring, timeoutMs);
  }

  async scrollElement17IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element17));
  }

  async getInnerTextElement18(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element18));
  }

  async expectElement18Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element18), expected, timeoutMs);
  }

  async expectElement18ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element18), substring, timeoutMs);
  }

  async scrollElement18IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element18));
  }

  async getInnerTextElement19(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element19));
  }

  async expectElement19Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element19), expected, timeoutMs);
  }

  async expectElement19ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element19), substring, timeoutMs);
  }

  async scrollElement19IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element19));
  }

  async getInnerTextElement20(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element20));
  }

  async expectElement20Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element20), expected, timeoutMs);
  }

  async expectElement20ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element20), substring, timeoutMs);
  }

  async scrollElement20IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element20));
  }

  async getInnerTextUkgReadyHr(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr));
  }

  async expectUkgReadyHrVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReadyHr), expected, timeoutMs);
  }

  async expectUkgReadyHrContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReadyHr), substring, timeoutMs);
  }

  async scrollUkgReadyHrIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr));
  }

  async getInnerTextUkgReady(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady));
  }

  async expectUkgReadyVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReady), expected, timeoutMs);
  }

  async expectUkgReadyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReady), substring, timeoutMs);
  }

  async scrollUkgReadyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady));
  }

  async getInnerTextElement21(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element21));
  }

  async expectElement21Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element21), expected, timeoutMs);
  }

  async expectElement21ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element21), substring, timeoutMs);
  }

  async scrollElement21IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element21));
  }

  async getInnerTextElement22(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element22));
  }

  async expectElement22Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element22), expected, timeoutMs);
  }

  async expectElement22ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element22), substring, timeoutMs);
  }

  async scrollElement22IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element22));
  }

  async getInnerTextElement23(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element23));
  }

  async expectElement23Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element23), expected, timeoutMs);
  }

  async expectElement23ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element23), substring, timeoutMs);
  }

  async scrollElement23IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element23));
  }

  async getInnerTextElement24(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element24));
  }

  async expectElement24Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element24), expected, timeoutMs);
  }

  async expectElement24ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element24), substring, timeoutMs);
  }

  async scrollElement24IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element24));
  }

  async getInnerTextUkgReadyPayrollBenefits(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits));
  }

  async expectUkgReadyPayrollBenefitsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), expected, timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), substring, timeoutMs);
  }

  async scrollUkgReadyPayrollBenefitsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits));
  }

  async getInnerTextUkgReady2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady2));
  }

  async expectUkgReady2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReady2), expected, timeoutMs);
  }

  async expectUkgReady2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReady2), substring, timeoutMs);
  }

  async scrollUkgReady2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady2));
  }

  async getInnerTextElement25(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element25));
  }

  async expectElement25Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element25), expected, timeoutMs);
  }

  async expectElement25ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element25), substring, timeoutMs);
  }

  async scrollElement25IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element25));
  }

  async getInnerTextElement26(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element26));
  }

  async expectElement26Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element26), expected, timeoutMs);
  }

  async expectElement26ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element26), substring, timeoutMs);
  }

  async scrollElement26IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element26));
  }

  async getInnerTextElement27(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element27));
  }

  async expectElement27Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element27), expected, timeoutMs);
  }

  async expectElement27ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element27), substring, timeoutMs);
  }

  async scrollElement27IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element27));
  }

  async getInnerTextElement28(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element28));
  }

  async expectElement28Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element28), expected, timeoutMs);
  }

  async expectElement28ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element28), substring, timeoutMs);
  }

  async scrollElement28IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element28));
  }

  async getInnerTextUkgReadyTime(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime));
  }

  async expectUkgReadyTimeVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReadyTime), expected, timeoutMs);
  }

  async expectUkgReadyTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReadyTime), substring, timeoutMs);
  }

  async scrollUkgReadyTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime));
  }

  async getInnerTextUkgReady3(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady3));
  }

  async expectUkgReady3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReady3), expected, timeoutMs);
  }

  async expectUkgReady3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReady3), substring, timeoutMs);
  }

  async scrollUkgReady3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady3));
  }

  async getInnerTextElement29(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element29));
  }

  async expectElement29Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element29), expected, timeoutMs);
  }

  async expectElement29ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element29), substring, timeoutMs);
  }

  async scrollElement29IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element29));
  }

  async getInnerTextElement30(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element30));
  }

  async expectElement30Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element30), expected, timeoutMs);
  }

  async expectElement30ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element30), substring, timeoutMs);
  }

  async scrollElement30IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element30));
  }

  async getInnerTextElement31(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element31));
  }

  async expectElement31Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element31), expected, timeoutMs);
  }

  async expectElement31ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element31), substring, timeoutMs);
  }

  async scrollElement31IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element31));
  }

  async getInnerTextElement32(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element32));
  }

  async expectElement32Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element32), expected, timeoutMs);
  }

  async expectElement32ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element32), substring, timeoutMs);
  }

  async scrollElement32IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element32));
  }

  async getInnerTextCoreProductAdoptionTrend(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend));
  }

  async expectCoreProductAdoptionTrendVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), expected, timeoutMs);
  }

  async expectCoreProductAdoptionTrendContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), substring, timeoutMs);
  }

  async scrollCoreProductAdoptionTrendIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend));
  }

  async getInnerTextFY25Adoption2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption2));
  }

  async expectFY25Adoption2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY25Adoption2), expected, timeoutMs);
  }

  async expectFY25Adoption2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY25Adoption2), substring, timeoutMs);
  }

  async scrollFY25Adoption2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption2));
  }

  async getInnerTextFY26Adoption3(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption3));
  }

  async expectFY26Adoption3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY26Adoption3), expected, timeoutMs);
  }

  async expectFY26Adoption3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY26Adoption3), substring, timeoutMs);
  }

  async scrollFY26Adoption3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption3));
  }

  async getInnerTextProductAdoptionFY25(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.productAdoptionFY25));
  }

  async expectProductAdoptionFY25Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), expected, timeoutMs);
  }

  async expectProductAdoptionFY25ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), substring, timeoutMs);
  }

  async scrollProductAdoptionFY25IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.productAdoptionFY25));
  }

  async getInnerTextBilledQuantityByMonth(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth));
  }

  async expectBilledQuantityByMonthVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), expected, timeoutMs);
  }

  async expectBilledQuantityByMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), substring, timeoutMs);
  }

  async scrollBilledQuantityByMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth));
  }

  async getInnerTextMinQuantity(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.minQuantity));
  }

  async expectMinQuantityVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.minQuantity), expected, timeoutMs);
  }

  async expectMinQuantityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.minQuantity), substring, timeoutMs);
  }

  async scrollMinQuantityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.minQuantity));
  }

  async getInnerTextBilledQuantity(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantity));
  }

  async expectBilledQuantityVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.billedQuantity), expected, timeoutMs);
  }

  async expectBilledQuantityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.billedQuantity), substring, timeoutMs);
  }

  async scrollBilledQuantityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantity));
  }

  async getInnerTextAdoptionSummary(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionSummary));
  }

  async expectAdoptionSummaryVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.adoptionSummary), expected, timeoutMs);
  }

  async expectAdoptionSummaryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.adoptionSummary), substring, timeoutMs);
  }

  async scrollAdoptionSummaryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionSummary));
  }

  async getInnerTextTotalActiveProducts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.totalActiveProducts));
  }

  async expectTotalActiveProductsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.totalActiveProducts), expected, timeoutMs);
  }

  async expectTotalActiveProductsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.totalActiveProducts), substring, timeoutMs);
  }

  async scrollTotalActiveProductsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.totalActiveProducts));
  }

  async getInnerTextElement33(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element33));
  }

  async expectElement33Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element33), expected, timeoutMs);
  }

  async expectElement33ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element33), substring, timeoutMs);
  }

  async scrollElement33IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element33));
  }

  async getInnerTextFY25Adoption3(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption3));
  }

  async expectFY25Adoption3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.fY25Adoption3), expected, timeoutMs);
  }

  async expectFY25Adoption3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.fY25Adoption3), substring, timeoutMs);
  }

  async scrollFY25Adoption3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption3));
  }

  async getInnerTextElement34(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element34));
  }

  async expectElement34Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element34), expected, timeoutMs);
  }

  async expectElement34ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element34), substring, timeoutMs);
  }

  async scrollElement34IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element34));
  }

  async getInnerTextYoYGrowth(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.yoYGrowth));
  }

  async expectYoYGrowthVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.yoYGrowth), expected, timeoutMs);
  }

  async expectYoYGrowthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.yoYGrowth), substring, timeoutMs);
  }

  async scrollYoYGrowthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.yoYGrowth));
  }

  async getInnerTextElement35(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element35));
  }

  async expectElement35Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element35), expected, timeoutMs);
  }

  async expectElement35ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element35), substring, timeoutMs);
  }

  async scrollElement35IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element35));
  }

  async getInnerTextActiveModules(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.activeModules));
  }

  async expectActiveModulesVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.activeModules), expected, timeoutMs);
  }

  async expectActiveModulesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.activeModules), substring, timeoutMs);
  }

  async scrollActiveModulesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.activeModules));
  }

  async getInnerTextElement36(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element36));
  }

  async expectElement36Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element36), expected, timeoutMs);
  }

  async expectElement36ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element36), substring, timeoutMs);
  }

  async scrollElement36IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element36));
  }

  async getInnerTextAvgMonthlyUsers2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2));
  }

  async expectAvgMonthlyUsers2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), expected, timeoutMs);
  }

  async expectAvgMonthlyUsers2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), substring, timeoutMs);
  }

  async scrollAvgMonthlyUsers2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2));
  }

  async getInnerTextElement37(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element37));
  }

  async expectElement37Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element37), expected, timeoutMs);
  }

  async expectElement37ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element37), substring, timeoutMs);
  }

  async scrollElement37IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element37));
  }

  async getInnerTextBilledQtyCurrent(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.billedQtyCurrent));
  }

  async expectBilledQtyCurrentVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), expected, timeoutMs);
  }

  async expectBilledQtyCurrentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), substring, timeoutMs);
  }

  async scrollBilledQtyCurrentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.billedQtyCurrent));
  }

  async getInnerTextElement38(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element38));
  }

  async expectElement38Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element38), expected, timeoutMs);
  }

  async expectElement38ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element38), substring, timeoutMs);
  }

  async scrollElement38IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element38));
  }

  async getInnerTextMinContractedQty(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.minContractedQty));
  }

  async expectMinContractedQtyVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.minContractedQty), expected, timeoutMs);
  }

  async expectMinContractedQtyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.minContractedQty), substring, timeoutMs);
  }

  async scrollMinContractedQtyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.minContractedQty));
  }

  async getInnerTextElement39(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.element39));
  }

  async expectElement39Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.element39), expected, timeoutMs);
  }

  async expectElement39ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.element39), substring, timeoutMs);
  }

  async scrollElement39IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.element39));
  }

  async getInnerTextProductsVsBenchmark(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.productsVsBenchmark));
  }

  async expectProductsVsBenchmarkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), expected, timeoutMs);
  }

  async expectProductsVsBenchmarkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), substring, timeoutMs);
  }

  async scrollProductsVsBenchmarkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.productsVsBenchmark));
  }

  async getInnerTextUkgDimensionsCoreAnalytics2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2));
  }

  async expectUkgDimensionsCoreAnalytics2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), expected, timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), substring, timeoutMs);
  }

  async scrollUkgDimensionsCoreAnalytics2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2));
  }

  async getInnerTextPts(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.pts));
  }

  async expectPtsVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.pts), expected, timeoutMs);
  }

  async expectPtsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.pts), substring, timeoutMs);
  }

  async scrollPtsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.pts));
  }

  async getInnerTextUkgDimensionsScheduling2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2));
  }

  async expectUkgDimensionsScheduling2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), expected, timeoutMs);
  }

  async expectUkgDimensionsScheduling2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), substring, timeoutMs);
  }

  async scrollUkgDimensionsScheduling2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2));
  }

  async getInnerTextPts2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.pts2));
  }

  async expectPts2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.pts2), expected, timeoutMs);
  }

  async expectPts2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.pts2), substring, timeoutMs);
  }

  async scrollPts2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.pts2));
  }

  async getInnerTextUkgDimensionsCompliance2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2));
  }

  async expectUkgDimensionsCompliance2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), expected, timeoutMs);
  }

  async expectUkgDimensionsCompliance2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), substring, timeoutMs);
  }

  async scrollUkgDimensionsCompliance2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2));
  }

  async getInnerTextPts3(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.pts3));
  }

  async expectPts3Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.pts3), expected, timeoutMs);
  }

  async expectPts3ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.pts3), substring, timeoutMs);
  }

  async scrollPts3IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.pts3));
  }

  async getInnerTextUkgReadyHr2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr2));
  }

  async expectUkgReadyHr2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), expected, timeoutMs);
  }

  async expectUkgReadyHr2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), substring, timeoutMs);
  }

  async scrollUkgReadyHr2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr2));
  }

  async getInnerTextPts4(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.pts4));
  }

  async expectPts4Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.pts4), expected, timeoutMs);
  }

  async expectPts4ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.pts4), substring, timeoutMs);
  }

  async scrollPts4IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.pts4));
  }

  async getInnerTextUkgReadyPayrollBenefits2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2));
  }

  async expectUkgReadyPayrollBenefits2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), expected, timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), substring, timeoutMs);
  }

  async scrollUkgReadyPayrollBenefits2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2));
  }

  async getInnerTextPts5(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.pts5));
  }

  async expectPts5Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.pts5), expected, timeoutMs);
  }

  async expectPts5ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.pts5), substring, timeoutMs);
  }

  async scrollPts5IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.pts5));
  }

  async getInnerTextUkgReadyTime2(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime2));
  }

  async expectUkgReadyTime2Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), expected, timeoutMs);
  }

  async expectUkgReadyTime2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), substring, timeoutMs);
  }

  async scrollUkgReadyTime2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime2));
  }

  async getInnerTextPts6(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AdoptionPage.L.pts6));
  }

  async expectPts6Visible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.pts6), expected, timeoutMs);
  }

  async expectPts6ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.pts6), substring, timeoutMs);
  }

  async scrollPts6IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AdoptionPage.L.pts6));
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

  // ── table ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getMinW640px1TableText(row: number, col: number | string): Promise<string> {
    return this.minW640px1.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getMinW640px1TableColumn(col: number | string): Promise<string[]> {
    return this.minW640px1.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getMinW640px1TableRowData(row: number): Promise<Record<string, string>> {
    return this.minW640px1.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findMinW640px1TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.minW640px1.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findMinW640px1TableRowByText(text: string): Promise<number> {
    return this.minW640px1.findRowByText(text);
  }

  /** Total number of body rows. */
  async getMinW640px1TableRowCount(): Promise<number> {
    return this.minW640px1.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickMinW640px1TableLink(row: number, col: number | string): Promise<void> {
    return this.minW640px1.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getMinW640px1TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.minW640px1.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkMinW640px1TableRow(row: number): Promise<void> {
    const cb = this.minW640px1.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckMinW640px1TableRow(row: number): Promise<void> {
    const cb = this.minW640px1.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isMinW640px1TableRowChecked(row: number): Promise<boolean> {
    return this.minW640px1.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getMinW640px1TableSwitchState(row: number): Promise<boolean> {
    return this.minW640px1.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleMinW640px1TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.minW640px1.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickMinW640px1TableButton(row: number, label?: string): Promise<void> {
    return this.minW640px1.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickMinW640px1TableMenuOption(label: string): Promise<void> {
    return this.minW640px1.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortMinW640px1TableBy(col: string): Promise<void> {
    return this.minW640px1.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getMinW640px1TableInRow(row: number, selector: string): Locator {
    return this.minW640px1.getInRow(row, selector);
  }


  async clickAtlasInsightsAdoption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption));
  }

  async doubleClickAtlasInsightsAdoption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption));
  }

  async longPressAtlasInsightsAdoption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption));
  }

  async expectAtlasInsightsAdoptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), value, timeoutMs);
  }

  async expectAtlasInsightsAdoptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), timeoutMs);
  }

  async expectAtlasInsightsAdoptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.atlasInsightsAdoption), count, timeoutMs);
  }

  async longPressOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.option));
  }

  async expectOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.option), value, timeoutMs);
  }

  async expectOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.option), timeoutMs);
  }

  async expectOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.option), count, timeoutMs);
  }

  async longPressOptionOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.optionOption));
  }

  async expectOptionOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.optionOption), value, timeoutMs);
  }

  async expectOptionOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.optionOption), timeoutMs);
  }

  async expectOptionOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.optionOption), count, timeoutMs);
  }

  async expectInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AdoptionPage.L.input), expected, timeoutMs);
  }

  async expectInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AdoptionPage.L.input), substring, timeoutMs);
  }

  async expectInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async expectInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.input), timeoutMs);
  }

  async expectInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.input), count, timeoutMs);
  }

  async clickAskAtlas(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.askAtlas));
  }

  async doubleClickAskAtlas(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.askAtlas));
  }

  async longPressAskAtlas(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.askAtlas));
  }

  async expectAskAtlasValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.askAtlas), value, timeoutMs);
  }

  async expectAskAtlasEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.askAtlas), timeoutMs);
  }

  async expectAskAtlasCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.askAtlas), count, timeoutMs);
  }

  async longPressVsUkgBenchmarks(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks));
  }

  async expectVsUkgBenchmarksValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), value, timeoutMs);
  }

  async expectVsUkgBenchmarksChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), timeoutMs);
  }

  async expectVsUkgBenchmarksCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.vsUkgBenchmarks), count, timeoutMs);
  }

  async longPressPerProductAdoption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.perProductAdoption));
  }

  async expectPerProductAdoptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.perProductAdoption), value, timeoutMs);
  }

  async expectPerProductAdoptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.perProductAdoption), timeoutMs);
  }

  async expectPerProductAdoptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.perProductAdoption), count, timeoutMs);
  }

  async longPressDistinctUsersTrend(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.distinctUsersTrend));
  }

  async expectDistinctUsersTrendValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), value, timeoutMs);
  }

  async expectDistinctUsersTrendChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), timeoutMs);
  }

  async expectDistinctUsersTrendCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.distinctUsersTrend), count, timeoutMs);
  }

  async longPressAdoptionOpportunities(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOpportunities));
  }

  async expectAdoptionOpportunitiesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), value, timeoutMs);
  }

  async expectAdoptionOpportunitiesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), timeoutMs);
  }

  async expectAdoptionOpportunitiesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.adoptionOpportunities), count, timeoutMs);
  }

  async clickAdoptionOverview(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOverview));
  }

  async doubleClickAdoptionOverview(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOverview));
  }

  async longPressAdoptionOverview(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionOverview));
  }

  async expectAdoptionOverviewValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.adoptionOverview), value, timeoutMs);
  }

  async expectAdoptionOverviewEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.adoptionOverview), timeoutMs);
  }

  async expectAdoptionOverviewCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.adoptionOverview), count, timeoutMs);
  }

  async clickFY26AccountAdoption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption));
  }

  async doubleClickFY26AccountAdoption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption));
  }

  async longPressFY26AccountAdoption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption));
  }

  async expectFY26AccountAdoptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), value, timeoutMs);
  }

  async expectFY26AccountAdoptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), timeoutMs);
  }

  async expectFY26AccountAdoptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY26AccountAdoption), count, timeoutMs);
  }

  async clickElement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element));
  }

  async doubleClickElement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element));
  }

  async longPressElement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element));
  }

  async expectElementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element), value, timeoutMs);
  }

  async expectElementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element), timeoutMs);
  }

  async expectElementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element), count, timeoutMs);
  }

  async clickYoY(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.yoY));
  }

  async doubleClickYoY(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.yoY));
  }

  async longPressYoY(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.yoY));
  }

  async expectYoYValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.yoY), value, timeoutMs);
  }

  async expectYoYEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.yoY), timeoutMs);
  }

  async expectYoYCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.yoY), count, timeoutMs);
  }

  async clickActiveProductModules(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.activeProductModules));
  }

  async doubleClickActiveProductModules(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.activeProductModules));
  }

  async longPressActiveProductModules(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.activeProductModules));
  }

  async expectActiveProductModulesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.activeProductModules), value, timeoutMs);
  }

  async expectActiveProductModulesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.activeProductModules), timeoutMs);
  }

  async expectActiveProductModulesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.activeProductModules), count, timeoutMs);
  }

  async clickProductsActiveInFY26(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.productsActiveInFY26));
  }

  async doubleClickProductsActiveInFY26(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.productsActiveInFY26));
  }

  async longPressProductsActiveInFY26(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.productsActiveInFY26));
  }

  async expectProductsActiveInFY26Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), value, timeoutMs);
  }

  async expectProductsActiveInFY26Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), timeoutMs);
  }

  async expectProductsActiveInFY26Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.productsActiveInFY26), count, timeoutMs);
  }

  async clickAvgMonthlyUsers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers));
  }

  async doubleClickAvgMonthlyUsers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers));
  }

  async longPressAvgMonthlyUsers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers));
  }

  async expectAvgMonthlyUsersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), value, timeoutMs);
  }

  async expectAvgMonthlyUsersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), timeoutMs);
  }

  async expectAvgMonthlyUsersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers), count, timeoutMs);
  }

  async clickElement2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element2));
  }

  async doubleClickElement2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element2));
  }

  async longPressElement2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element2));
  }

  async expectElement2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element2), value, timeoutMs);
  }

  async expectElement2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element2), timeoutMs);
  }

  async expectElement2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element2), count, timeoutMs);
  }

  async clickAcrossAllProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.acrossAllProducts));
  }

  async doubleClickAcrossAllProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.acrossAllProducts));
  }

  async longPressAcrossAllProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.acrossAllProducts));
  }

  async expectAcrossAllProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.acrossAllProducts), value, timeoutMs);
  }

  async expectAcrossAllProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.acrossAllProducts), timeoutMs);
  }

  async expectAcrossAllProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.acrossAllProducts), count, timeoutMs);
  }

  async clickYoYAdoptionGrowth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth));
  }

  async doubleClickYoYAdoptionGrowth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth));
  }

  async longPressYoYAdoptionGrowth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth));
  }

  async expectYoYAdoptionGrowthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), value, timeoutMs);
  }

  async expectYoYAdoptionGrowthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), timeoutMs);
  }

  async expectYoYAdoptionGrowthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.yoYAdoptionGrowth), count, timeoutMs);
  }

  async clickElement3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element3));
  }

  async doubleClickElement3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element3));
  }

  async longPressElement3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element3));
  }

  async expectElement3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element3), value, timeoutMs);
  }

  async expectElement3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element3), timeoutMs);
  }

  async expectElement3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element3), count, timeoutMs);
  }

  async clickUkgAvg257(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgAvg257));
  }

  async doubleClickUkgAvg257(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgAvg257));
  }

  async longPressUkgAvg257(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgAvg257));
  }

  async expectUkgAvg257Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgAvg257), value, timeoutMs);
  }

  async expectUkgAvg257Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgAvg257), timeoutMs);
  }

  async expectUkgAvg257Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgAvg257), count, timeoutMs);
  }

  async longPressAdoptionMetrics(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionMetrics));
  }

  async expectAdoptionMetricsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.adoptionMetrics), value, timeoutMs);
  }

  async expectAdoptionMetricsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.adoptionMetrics), timeoutMs);
  }

  async expectAdoptionMetricsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.adoptionMetrics), count, timeoutMs);
  }

  async longPressUserEngagement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.userEngagement));
  }

  async expectUserEngagementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.userEngagement), value, timeoutMs);
  }

  async expectUserEngagementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.userEngagement), timeoutMs);
  }

  async expectUserEngagementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.userEngagement), count, timeoutMs);
  }

  async clickUkgBenchmarkVsAccount(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount));
  }

  async doubleClickUkgBenchmarkVsAccount(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount));
  }

  async longPressUkgBenchmarkVsAccount(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount));
  }

  async expectUkgBenchmarkVsAccountValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), value, timeoutMs);
  }

  async expectUkgBenchmarkVsAccountEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), timeoutMs);
  }

  async expectUkgBenchmarkVsAccountCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgBenchmarkVsAccount), count, timeoutMs);
  }

  async clickUkgBenchmark(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmark));
  }

  async doubleClickUkgBenchmark(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmark));
  }

  async longPressUkgBenchmark(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgBenchmark));
  }

  async expectUkgBenchmarkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgBenchmark), value, timeoutMs);
  }

  async expectUkgBenchmarkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgBenchmark), timeoutMs);
  }

  async expectUkgBenchmarkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgBenchmark), count, timeoutMs);
  }

  async clickFY25Adoption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption));
  }

  async doubleClickFY25Adoption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption));
  }

  async longPressFY25Adoption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption));
  }

  async expectFY25AdoptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY25Adoption), value, timeoutMs);
  }

  async expectFY25AdoptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY25Adoption), timeoutMs);
  }

  async expectFY25AdoptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY25Adoption), count, timeoutMs);
  }

  async clickFY26Adoption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption));
  }

  async doubleClickFY26Adoption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption));
  }

  async longPressFY26Adoption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption));
  }

  async expectFY26AdoptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY26Adoption), value, timeoutMs);
  }

  async expectFY26AdoptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY26Adoption), timeoutMs);
  }

  async expectFY26AdoptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY26Adoption), count, timeoutMs);
  }

  async clickProduct(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.product));
  }

  async doubleClickProduct(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.product));
  }

  async longPressProduct(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.product));
  }

  async expectProductValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.product), value, timeoutMs);
  }

  async expectProductEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.product), timeoutMs);
  }

  async expectProductCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.product), count, timeoutMs);
  }

  async clickElement4(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element4));
  }

  async doubleClickElement4(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element4));
  }

  async longPressElement4(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element4));
  }

  async expectElement4Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element4), value, timeoutMs);
  }

  async expectElement4Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element4), timeoutMs);
  }

  async expectElement4Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element4), count, timeoutMs);
  }

  async clickElement5(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element5));
  }

  async doubleClickElement5(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element5));
  }

  async longPressElement5(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element5));
  }

  async expectElement5Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element5), value, timeoutMs);
  }

  async expectElement5Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element5), timeoutMs);
  }

  async expectElement5Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element5), count, timeoutMs);
  }

  async clickElement6(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element6));
  }

  async doubleClickElement6(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element6));
  }

  async longPressElement6(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element6));
  }

  async expectElement6Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element6), value, timeoutMs);
  }

  async expectElement6Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element6), timeoutMs);
  }

  async expectElement6Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element6), count, timeoutMs);
  }

  async clickElement7(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element7));
  }

  async doubleClickElement7(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element7));
  }

  async longPressElement7(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element7));
  }

  async expectElement7Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element7), value, timeoutMs);
  }

  async expectElement7Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element7), timeoutMs);
  }

  async expectElement7Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element7), count, timeoutMs);
  }

  async clickElement8(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element8));
  }

  async doubleClickElement8(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element8));
  }

  async longPressElement8(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element8));
  }

  async expectElement8Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element8), value, timeoutMs);
  }

  async expectElement8Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element8), timeoutMs);
  }

  async expectElement8Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element8), count, timeoutMs);
  }

  async clickFY26Adoption2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption2));
  }

  async doubleClickFY26Adoption2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption2));
  }

  async longPressFY26Adoption2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption2));
  }

  async expectFY26Adoption2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY26Adoption2), value, timeoutMs);
  }

  async expectFY26Adoption2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY26Adoption2), timeoutMs);
  }

  async expectFY26Adoption2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY26Adoption2), count, timeoutMs);
  }

  async clickUkgDimensionsCoreAnalytics(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics));
  }

  async doubleClickUkgDimensionsCoreAnalytics(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics));
  }

  async longPressUkgDimensionsCoreAnalytics(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics));
  }

  async expectUkgDimensionsCoreAnalyticsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), value, timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalyticsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics), count, timeoutMs);
  }

  async clickUkgDimensions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions));
  }

  async doubleClickUkgDimensions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions));
  }

  async longPressUkgDimensions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions));
  }

  async expectUkgDimensionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensions), value, timeoutMs);
  }

  async expectUkgDimensionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensions), timeoutMs);
  }

  async expectUkgDimensionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensions), count, timeoutMs);
  }

  async clickElement9(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element9));
  }

  async doubleClickElement9(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element9));
  }

  async longPressElement9(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element9));
  }

  async expectElement9Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element9), value, timeoutMs);
  }

  async expectElement9Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element9), timeoutMs);
  }

  async expectElement9Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element9), count, timeoutMs);
  }

  async clickElement10(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element10));
  }

  async doubleClickElement10(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element10));
  }

  async longPressElement10(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element10));
  }

  async expectElement10Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element10), value, timeoutMs);
  }

  async expectElement10Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element10), timeoutMs);
  }

  async expectElement10Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element10), count, timeoutMs);
  }

  async clickElement11(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element11));
  }

  async doubleClickElement11(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element11));
  }

  async longPressElement11(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element11));
  }

  async expectElement11Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element11), value, timeoutMs);
  }

  async expectElement11Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element11), timeoutMs);
  }

  async expectElement11Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element11), count, timeoutMs);
  }

  async clickElement12(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element12));
  }

  async doubleClickElement12(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element12));
  }

  async longPressElement12(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element12));
  }

  async expectElement12Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element12), value, timeoutMs);
  }

  async expectElement12Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element12), timeoutMs);
  }

  async expectElement12Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element12), count, timeoutMs);
  }

  async clickUkgDimensionsScheduling(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling));
  }

  async doubleClickUkgDimensionsScheduling(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling));
  }

  async longPressUkgDimensionsScheduling(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling));
  }

  async expectUkgDimensionsSchedulingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), value, timeoutMs);
  }

  async expectUkgDimensionsSchedulingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), timeoutMs);
  }

  async expectUkgDimensionsSchedulingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling), count, timeoutMs);
  }

  async clickUkgDimensions2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions2));
  }

  async doubleClickUkgDimensions2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions2));
  }

  async longPressUkgDimensions2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions2));
  }

  async expectUkgDimensions2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensions2), value, timeoutMs);
  }

  async expectUkgDimensions2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensions2), timeoutMs);
  }

  async expectUkgDimensions2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensions2), count, timeoutMs);
  }

  async clickElement13(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element13));
  }

  async doubleClickElement13(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element13));
  }

  async longPressElement13(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element13));
  }

  async expectElement13Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element13), value, timeoutMs);
  }

  async expectElement13Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element13), timeoutMs);
  }

  async expectElement13Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element13), count, timeoutMs);
  }

  async clickElement14(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element14));
  }

  async doubleClickElement14(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element14));
  }

  async longPressElement14(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element14));
  }

  async expectElement14Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element14), value, timeoutMs);
  }

  async expectElement14Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element14), timeoutMs);
  }

  async expectElement14Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element14), count, timeoutMs);
  }

  async clickElement15(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element15));
  }

  async doubleClickElement15(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element15));
  }

  async longPressElement15(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element15));
  }

  async expectElement15Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element15), value, timeoutMs);
  }

  async expectElement15Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element15), timeoutMs);
  }

  async expectElement15Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element15), count, timeoutMs);
  }

  async clickElement16(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element16));
  }

  async doubleClickElement16(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element16));
  }

  async longPressElement16(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element16));
  }

  async expectElement16Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element16), value, timeoutMs);
  }

  async expectElement16Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element16), timeoutMs);
  }

  async expectElement16Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element16), count, timeoutMs);
  }

  async clickUkgDimensionsCompliance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance));
  }

  async doubleClickUkgDimensionsCompliance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance));
  }

  async longPressUkgDimensionsCompliance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance));
  }

  async expectUkgDimensionsComplianceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), value, timeoutMs);
  }

  async expectUkgDimensionsComplianceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), timeoutMs);
  }

  async expectUkgDimensionsComplianceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance), count, timeoutMs);
  }

  async clickUkgDimensions3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions3));
  }

  async doubleClickUkgDimensions3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions3));
  }

  async longPressUkgDimensions3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensions3));
  }

  async expectUkgDimensions3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensions3), value, timeoutMs);
  }

  async expectUkgDimensions3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensions3), timeoutMs);
  }

  async expectUkgDimensions3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensions3), count, timeoutMs);
  }

  async clickElement17(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element17));
  }

  async doubleClickElement17(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element17));
  }

  async longPressElement17(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element17));
  }

  async expectElement17Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element17), value, timeoutMs);
  }

  async expectElement17Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element17), timeoutMs);
  }

  async expectElement17Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element17), count, timeoutMs);
  }

  async clickElement18(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element18));
  }

  async doubleClickElement18(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element18));
  }

  async longPressElement18(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element18));
  }

  async expectElement18Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element18), value, timeoutMs);
  }

  async expectElement18Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element18), timeoutMs);
  }

  async expectElement18Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element18), count, timeoutMs);
  }

  async clickElement19(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element19));
  }

  async doubleClickElement19(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element19));
  }

  async longPressElement19(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element19));
  }

  async expectElement19Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element19), value, timeoutMs);
  }

  async expectElement19Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element19), timeoutMs);
  }

  async expectElement19Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element19), count, timeoutMs);
  }

  async clickElement20(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element20));
  }

  async doubleClickElement20(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element20));
  }

  async longPressElement20(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element20));
  }

  async expectElement20Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element20), value, timeoutMs);
  }

  async expectElement20Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element20), timeoutMs);
  }

  async expectElement20Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element20), count, timeoutMs);
  }

  async clickUkgReadyHr(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr));
  }

  async doubleClickUkgReadyHr(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr));
  }

  async longPressUkgReadyHr(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr));
  }

  async expectUkgReadyHrValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReadyHr), value, timeoutMs);
  }

  async expectUkgReadyHrEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReadyHr), timeoutMs);
  }

  async expectUkgReadyHrCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReadyHr), count, timeoutMs);
  }

  async clickUkgReady(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady));
  }

  async doubleClickUkgReady(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady));
  }

  async longPressUkgReady(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady));
  }

  async expectUkgReadyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReady), value, timeoutMs);
  }

  async expectUkgReadyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReady), timeoutMs);
  }

  async expectUkgReadyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReady), count, timeoutMs);
  }

  async clickElement21(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element21));
  }

  async doubleClickElement21(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element21));
  }

  async longPressElement21(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element21));
  }

  async expectElement21Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element21), value, timeoutMs);
  }

  async expectElement21Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element21), timeoutMs);
  }

  async expectElement21Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element21), count, timeoutMs);
  }

  async clickElement22(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element22));
  }

  async doubleClickElement22(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element22));
  }

  async longPressElement22(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element22));
  }

  async expectElement22Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element22), value, timeoutMs);
  }

  async expectElement22Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element22), timeoutMs);
  }

  async expectElement22Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element22), count, timeoutMs);
  }

  async clickElement23(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element23));
  }

  async doubleClickElement23(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element23));
  }

  async longPressElement23(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element23));
  }

  async expectElement23Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element23), value, timeoutMs);
  }

  async expectElement23Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element23), timeoutMs);
  }

  async expectElement23Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element23), count, timeoutMs);
  }

  async clickElement24(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element24));
  }

  async doubleClickElement24(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element24));
  }

  async longPressElement24(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element24));
  }

  async expectElement24Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element24), value, timeoutMs);
  }

  async expectElement24Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element24), timeoutMs);
  }

  async expectElement24Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element24), count, timeoutMs);
  }

  async clickUkgReadyPayrollBenefits(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits));
  }

  async doubleClickUkgReadyPayrollBenefits(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits));
  }

  async longPressUkgReadyPayrollBenefits(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits));
  }

  async expectUkgReadyPayrollBenefitsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), value, timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), timeoutMs);
  }

  async expectUkgReadyPayrollBenefitsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits), count, timeoutMs);
  }

  async clickUkgReady2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady2));
  }

  async doubleClickUkgReady2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady2));
  }

  async longPressUkgReady2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady2));
  }

  async expectUkgReady2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReady2), value, timeoutMs);
  }

  async expectUkgReady2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReady2), timeoutMs);
  }

  async expectUkgReady2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReady2), count, timeoutMs);
  }

  async clickElement25(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element25));
  }

  async doubleClickElement25(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element25));
  }

  async longPressElement25(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element25));
  }

  async expectElement25Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element25), value, timeoutMs);
  }

  async expectElement25Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element25), timeoutMs);
  }

  async expectElement25Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element25), count, timeoutMs);
  }

  async clickElement26(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element26));
  }

  async doubleClickElement26(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element26));
  }

  async longPressElement26(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element26));
  }

  async expectElement26Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element26), value, timeoutMs);
  }

  async expectElement26Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element26), timeoutMs);
  }

  async expectElement26Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element26), count, timeoutMs);
  }

  async clickElement27(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element27));
  }

  async doubleClickElement27(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element27));
  }

  async longPressElement27(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element27));
  }

  async expectElement27Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element27), value, timeoutMs);
  }

  async expectElement27Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element27), timeoutMs);
  }

  async expectElement27Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element27), count, timeoutMs);
  }

  async clickElement28(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element28));
  }

  async doubleClickElement28(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element28));
  }

  async longPressElement28(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element28));
  }

  async expectElement28Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element28), value, timeoutMs);
  }

  async expectElement28Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element28), timeoutMs);
  }

  async expectElement28Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element28), count, timeoutMs);
  }

  async clickUkgReadyTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime));
  }

  async doubleClickUkgReadyTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime));
  }

  async longPressUkgReadyTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime));
  }

  async expectUkgReadyTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReadyTime), value, timeoutMs);
  }

  async expectUkgReadyTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReadyTime), timeoutMs);
  }

  async expectUkgReadyTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReadyTime), count, timeoutMs);
  }

  async clickUkgReady3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady3));
  }

  async doubleClickUkgReady3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady3));
  }

  async longPressUkgReady3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReady3));
  }

  async expectUkgReady3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReady3), value, timeoutMs);
  }

  async expectUkgReady3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReady3), timeoutMs);
  }

  async expectUkgReady3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReady3), count, timeoutMs);
  }

  async clickElement29(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element29));
  }

  async doubleClickElement29(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element29));
  }

  async longPressElement29(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element29));
  }

  async expectElement29Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element29), value, timeoutMs);
  }

  async expectElement29Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element29), timeoutMs);
  }

  async expectElement29Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element29), count, timeoutMs);
  }

  async clickElement30(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element30));
  }

  async doubleClickElement30(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element30));
  }

  async longPressElement30(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element30));
  }

  async expectElement30Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element30), value, timeoutMs);
  }

  async expectElement30Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element30), timeoutMs);
  }

  async expectElement30Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element30), count, timeoutMs);
  }

  async clickElement31(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element31));
  }

  async doubleClickElement31(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element31));
  }

  async longPressElement31(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element31));
  }

  async expectElement31Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element31), value, timeoutMs);
  }

  async expectElement31Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element31), timeoutMs);
  }

  async expectElement31Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element31), count, timeoutMs);
  }

  async clickElement32(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element32));
  }

  async doubleClickElement32(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element32));
  }

  async longPressElement32(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element32));
  }

  async expectElement32Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element32), value, timeoutMs);
  }

  async expectElement32Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element32), timeoutMs);
  }

  async expectElement32Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element32), count, timeoutMs);
  }

  async clickCoreProductAdoptionTrend(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend));
  }

  async doubleClickCoreProductAdoptionTrend(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend));
  }

  async longPressCoreProductAdoptionTrend(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend));
  }

  async expectCoreProductAdoptionTrendValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), value, timeoutMs);
  }

  async expectCoreProductAdoptionTrendEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), timeoutMs);
  }

  async expectCoreProductAdoptionTrendCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.coreProductAdoptionTrend), count, timeoutMs);
  }

  async clickFY25Adoption2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption2));
  }

  async doubleClickFY25Adoption2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption2));
  }

  async longPressFY25Adoption2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption2));
  }

  async expectFY25Adoption2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY25Adoption2), value, timeoutMs);
  }

  async expectFY25Adoption2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY25Adoption2), timeoutMs);
  }

  async expectFY25Adoption2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY25Adoption2), count, timeoutMs);
  }

  async clickFY26Adoption3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption3));
  }

  async doubleClickFY26Adoption3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption3));
  }

  async longPressFY26Adoption3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY26Adoption3));
  }

  async expectFY26Adoption3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY26Adoption3), value, timeoutMs);
  }

  async expectFY26Adoption3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY26Adoption3), timeoutMs);
  }

  async expectFY26Adoption3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY26Adoption3), count, timeoutMs);
  }

  async clickProductAdoptionFY25(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.productAdoptionFY25));
  }

  async doubleClickProductAdoptionFY25(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.productAdoptionFY25));
  }

  async longPressProductAdoptionFY25(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.productAdoptionFY25));
  }

  async expectProductAdoptionFY25Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), value, timeoutMs);
  }

  async expectProductAdoptionFY25Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), timeoutMs);
  }

  async expectProductAdoptionFY25Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.productAdoptionFY25), count, timeoutMs);
  }

  async clickBilledQuantityByMonth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth));
  }

  async doubleClickBilledQuantityByMonth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth));
  }

  async longPressBilledQuantityByMonth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth));
  }

  async expectBilledQuantityByMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), value, timeoutMs);
  }

  async expectBilledQuantityByMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), timeoutMs);
  }

  async expectBilledQuantityByMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.billedQuantityByMonth), count, timeoutMs);
  }

  async clickMinQuantity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.minQuantity));
  }

  async doubleClickMinQuantity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.minQuantity));
  }

  async longPressMinQuantity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.minQuantity));
  }

  async expectMinQuantityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.minQuantity), value, timeoutMs);
  }

  async expectMinQuantityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.minQuantity), timeoutMs);
  }

  async expectMinQuantityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.minQuantity), count, timeoutMs);
  }

  async clickBilledQuantity(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantity));
  }

  async doubleClickBilledQuantity(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantity));
  }

  async longPressBilledQuantity(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.billedQuantity));
  }

  async expectBilledQuantityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.billedQuantity), value, timeoutMs);
  }

  async expectBilledQuantityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.billedQuantity), timeoutMs);
  }

  async expectBilledQuantityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.billedQuantity), count, timeoutMs);
  }

  async clickAdoptionSummary(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionSummary));
  }

  async doubleClickAdoptionSummary(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionSummary));
  }

  async longPressAdoptionSummary(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.adoptionSummary));
  }

  async expectAdoptionSummaryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.adoptionSummary), value, timeoutMs);
  }

  async expectAdoptionSummaryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.adoptionSummary), timeoutMs);
  }

  async expectAdoptionSummaryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.adoptionSummary), count, timeoutMs);
  }

  async clickTotalActiveProducts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.totalActiveProducts));
  }

  async doubleClickTotalActiveProducts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.totalActiveProducts));
  }

  async longPressTotalActiveProducts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.totalActiveProducts));
  }

  async expectTotalActiveProductsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.totalActiveProducts), value, timeoutMs);
  }

  async expectTotalActiveProductsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.totalActiveProducts), timeoutMs);
  }

  async expectTotalActiveProductsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.totalActiveProducts), count, timeoutMs);
  }

  async clickElement33(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element33));
  }

  async doubleClickElement33(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element33));
  }

  async longPressElement33(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element33));
  }

  async expectElement33Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element33), value, timeoutMs);
  }

  async expectElement33Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element33), timeoutMs);
  }

  async expectElement33Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element33), count, timeoutMs);
  }

  async clickFY25Adoption3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption3));
  }

  async doubleClickFY25Adoption3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption3));
  }

  async longPressFY25Adoption3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.fY25Adoption3));
  }

  async expectFY25Adoption3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.fY25Adoption3), value, timeoutMs);
  }

  async expectFY25Adoption3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.fY25Adoption3), timeoutMs);
  }

  async expectFY25Adoption3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.fY25Adoption3), count, timeoutMs);
  }

  async clickElement34(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element34));
  }

  async doubleClickElement34(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element34));
  }

  async longPressElement34(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element34));
  }

  async expectElement34Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element34), value, timeoutMs);
  }

  async expectElement34Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element34), timeoutMs);
  }

  async expectElement34Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element34), count, timeoutMs);
  }

  async clickYoYGrowth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.yoYGrowth));
  }

  async doubleClickYoYGrowth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.yoYGrowth));
  }

  async longPressYoYGrowth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.yoYGrowth));
  }

  async expectYoYGrowthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.yoYGrowth), value, timeoutMs);
  }

  async expectYoYGrowthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.yoYGrowth), timeoutMs);
  }

  async expectYoYGrowthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.yoYGrowth), count, timeoutMs);
  }

  async clickElement35(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element35));
  }

  async doubleClickElement35(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element35));
  }

  async longPressElement35(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element35));
  }

  async expectElement35Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element35), value, timeoutMs);
  }

  async expectElement35Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element35), timeoutMs);
  }

  async expectElement35Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element35), count, timeoutMs);
  }

  async clickActiveModules(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.activeModules));
  }

  async doubleClickActiveModules(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.activeModules));
  }

  async longPressActiveModules(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.activeModules));
  }

  async expectActiveModulesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.activeModules), value, timeoutMs);
  }

  async expectActiveModulesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.activeModules), timeoutMs);
  }

  async expectActiveModulesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.activeModules), count, timeoutMs);
  }

  async clickElement36(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element36));
  }

  async doubleClickElement36(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element36));
  }

  async longPressElement36(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element36));
  }

  async expectElement36Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element36), value, timeoutMs);
  }

  async expectElement36Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element36), timeoutMs);
  }

  async expectElement36Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element36), count, timeoutMs);
  }

  async clickAvgMonthlyUsers2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2));
  }

  async doubleClickAvgMonthlyUsers2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2));
  }

  async longPressAvgMonthlyUsers2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2));
  }

  async expectAvgMonthlyUsers2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), value, timeoutMs);
  }

  async expectAvgMonthlyUsers2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), timeoutMs);
  }

  async expectAvgMonthlyUsers2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.avgMonthlyUsers2), count, timeoutMs);
  }

  async clickElement37(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element37));
  }

  async doubleClickElement37(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element37));
  }

  async longPressElement37(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element37));
  }

  async expectElement37Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element37), value, timeoutMs);
  }

  async expectElement37Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element37), timeoutMs);
  }

  async expectElement37Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element37), count, timeoutMs);
  }

  async clickBilledQtyCurrent(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.billedQtyCurrent));
  }

  async doubleClickBilledQtyCurrent(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.billedQtyCurrent));
  }

  async longPressBilledQtyCurrent(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.billedQtyCurrent));
  }

  async expectBilledQtyCurrentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), value, timeoutMs);
  }

  async expectBilledQtyCurrentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), timeoutMs);
  }

  async expectBilledQtyCurrentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.billedQtyCurrent), count, timeoutMs);
  }

  async clickElement38(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element38));
  }

  async doubleClickElement38(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element38));
  }

  async longPressElement38(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element38));
  }

  async expectElement38Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element38), value, timeoutMs);
  }

  async expectElement38Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element38), timeoutMs);
  }

  async expectElement38Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element38), count, timeoutMs);
  }

  async clickMinContractedQty(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.minContractedQty));
  }

  async doubleClickMinContractedQty(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.minContractedQty));
  }

  async longPressMinContractedQty(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.minContractedQty));
  }

  async expectMinContractedQtyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.minContractedQty), value, timeoutMs);
  }

  async expectMinContractedQtyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.minContractedQty), timeoutMs);
  }

  async expectMinContractedQtyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.minContractedQty), count, timeoutMs);
  }

  async clickElement39(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.element39));
  }

  async doubleClickElement39(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.element39));
  }

  async longPressElement39(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.element39));
  }

  async expectElement39Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.element39), value, timeoutMs);
  }

  async expectElement39Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.element39), timeoutMs);
  }

  async expectElement39Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.element39), count, timeoutMs);
  }

  async clickProductsVsBenchmark(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.productsVsBenchmark));
  }

  async doubleClickProductsVsBenchmark(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.productsVsBenchmark));
  }

  async longPressProductsVsBenchmark(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.productsVsBenchmark));
  }

  async expectProductsVsBenchmarkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), value, timeoutMs);
  }

  async expectProductsVsBenchmarkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), timeoutMs);
  }

  async expectProductsVsBenchmarkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.productsVsBenchmark), count, timeoutMs);
  }

  async clickUkgDimensionsCoreAnalytics2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2));
  }

  async doubleClickUkgDimensionsCoreAnalytics2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2));
  }

  async longPressUkgDimensionsCoreAnalytics2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2));
  }

  async expectUkgDimensionsCoreAnalytics2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), value, timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), timeoutMs);
  }

  async expectUkgDimensionsCoreAnalytics2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensionsCoreAnalytics2), count, timeoutMs);
  }

  async clickPts(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.pts));
  }

  async doubleClickPts(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.pts));
  }

  async longPressPts(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.pts));
  }

  async expectPtsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.pts), value, timeoutMs);
  }

  async expectPtsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.pts), timeoutMs);
  }

  async expectPtsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.pts), count, timeoutMs);
  }

  async clickUkgDimensionsScheduling2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2));
  }

  async doubleClickUkgDimensionsScheduling2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2));
  }

  async longPressUkgDimensionsScheduling2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2));
  }

  async expectUkgDimensionsScheduling2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), value, timeoutMs);
  }

  async expectUkgDimensionsScheduling2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), timeoutMs);
  }

  async expectUkgDimensionsScheduling2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensionsScheduling2), count, timeoutMs);
  }

  async clickPts2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.pts2));
  }

  async doubleClickPts2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.pts2));
  }

  async longPressPts2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.pts2));
  }

  async expectPts2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.pts2), value, timeoutMs);
  }

  async expectPts2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.pts2), timeoutMs);
  }

  async expectPts2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.pts2), count, timeoutMs);
  }

  async clickUkgDimensionsCompliance2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2));
  }

  async doubleClickUkgDimensionsCompliance2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2));
  }

  async longPressUkgDimensionsCompliance2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2));
  }

  async expectUkgDimensionsCompliance2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), value, timeoutMs);
  }

  async expectUkgDimensionsCompliance2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), timeoutMs);
  }

  async expectUkgDimensionsCompliance2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgDimensionsCompliance2), count, timeoutMs);
  }

  async clickPts3(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.pts3));
  }

  async doubleClickPts3(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.pts3));
  }

  async longPressPts3(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.pts3));
  }

  async expectPts3Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.pts3), value, timeoutMs);
  }

  async expectPts3Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.pts3), timeoutMs);
  }

  async expectPts3Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.pts3), count, timeoutMs);
  }

  async clickUkgReadyHr2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr2));
  }

  async doubleClickUkgReadyHr2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr2));
  }

  async longPressUkgReadyHr2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyHr2));
  }

  async expectUkgReadyHr2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), value, timeoutMs);
  }

  async expectUkgReadyHr2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), timeoutMs);
  }

  async expectUkgReadyHr2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReadyHr2), count, timeoutMs);
  }

  async clickPts4(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.pts4));
  }

  async doubleClickPts4(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.pts4));
  }

  async longPressPts4(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.pts4));
  }

  async expectPts4Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.pts4), value, timeoutMs);
  }

  async expectPts4Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.pts4), timeoutMs);
  }

  async expectPts4Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.pts4), count, timeoutMs);
  }

  async clickUkgReadyPayrollBenefits2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2));
  }

  async doubleClickUkgReadyPayrollBenefits2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2));
  }

  async longPressUkgReadyPayrollBenefits2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2));
  }

  async expectUkgReadyPayrollBenefits2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), value, timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), timeoutMs);
  }

  async expectUkgReadyPayrollBenefits2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReadyPayrollBenefits2), count, timeoutMs);
  }

  async clickPts5(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.pts5));
  }

  async doubleClickPts5(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.pts5));
  }

  async longPressPts5(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.pts5));
  }

  async expectPts5Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.pts5), value, timeoutMs);
  }

  async expectPts5Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.pts5), timeoutMs);
  }

  async expectPts5Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.pts5), count, timeoutMs);
  }

  async clickUkgReadyTime2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime2));
  }

  async doubleClickUkgReadyTime2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime2));
  }

  async longPressUkgReadyTime2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.ukgReadyTime2));
  }

  async expectUkgReadyTime2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), value, timeoutMs);
  }

  async expectUkgReadyTime2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), timeoutMs);
  }

  async expectUkgReadyTime2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.ukgReadyTime2), count, timeoutMs);
  }

  async clickPts6(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AdoptionPage.L.pts6));
  }

  async doubleClickPts6(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AdoptionPage.L.pts6));
  }

  async longPressPts6(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AdoptionPage.L.pts6));
  }

  async expectPts6Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AdoptionPage.L.pts6), value, timeoutMs);
  }

  async expectPts6Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AdoptionPage.L.pts6), timeoutMs);
  }

  async expectPts6Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AdoptionPage.L.pts6), count, timeoutMs);
  }

}
