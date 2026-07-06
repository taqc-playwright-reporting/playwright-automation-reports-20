import type {
  Reporter,
  FullConfig,
  Suite,
  TestCase,
  TestResult,
  FullResult,
} from "@playwright/test/reporter";

class SummaryReporter implements Reporter {
  // TODO: поля для лічильників passed / skipped і масиву назв впалих тестів
  passedTestsCount = 0;
  skippedTestsCount = 0;
  failedTestCount = 0;
  failedTests: string[] = [];

  onBegin(config: FullConfig, suite: Suite) {
    // TODO: вивести, скільки всього тестів буде запущено
    const totalTestsCount = suite.allTests().length;
    console.log(`Running ${totalTestsCount} tests`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    // TODO: залежно від result.status оновити лічильник
    //       або додати test.title до списку впалих
    switch (result.status) {
      case "passed":
        this.passedTestsCount++;
        break;
      case "skipped":
        this.skippedTestsCount++;
        break;
      case "failed":
      case "timedOut":
      case "interrupted":
        this.failedTests.push(test.title);
        this.failedTestCount++;
        break;
    }
  }

  onEnd(result: FullResult) {
    // TODO: вивести підсумок (passed / failed / skipped)
    console.log(
      `Passed: ${this.passedTestsCount}, Skipped: ${this.skippedTestsCount} and Failed: ${this.failedTestCount}`,
    );
    // TODO: якщо є впалі — вивести їхні назви
    if (this.failedTestCount > 0)
      console.log(`Failed tests are: ${this.failedTests.join("\n")}`);
    // TODO: вивести загальний статус прогону (result.status)
    console.log(`Run status: ${result.status}`);
  }
}

export default SummaryReporter;
