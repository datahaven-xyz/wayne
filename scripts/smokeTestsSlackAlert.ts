import { existsSync, readFileSync } from 'node:fs';

type AssertionMeta = Record<string, unknown>;

interface AssertionResult {
  ancestorTitles?: string[];
  failureMessage?: string;
  failureMessages?: string[];
  fullName?: string;
  status?: string;
  title?: string;
  duration?: number;
  meta?: AssertionMeta;
}

interface TestResult {
  assertionResults?: AssertionResult[];
}

interface SmokeReport {
  testResults?: TestResult[];
}

interface FailureEntry {
  test: string;
  error: string;
  context: string;
  title: string;
  ancestorTitles: string[];
  duration?: number;
  titlePath?: string;
  meta?: AssertionMeta;
}

function getEnvOrEmpty(name: string): string {
  return process.env[name] ?? '';
}

function stripStackTrace(text: string): string {
  return text
    .split(/\\n|\n/)
    .filter((line) => !line.trimStart().startsWith('at '))
    .join('\n')
    .trim();
}

function getUniqueFailures(report: SmokeReport): FailureEntry[] {
  const seen = new Set<string>();
  const failures: FailureEntry[] = [];
  const testResults = report.testResults ?? [];

  for (const testResult of testResults) {
    const assertionResults = testResult.assertionResults ?? [];
    for (const assertion of assertionResults) {
      if (assertion.status !== 'failed') {
        continue;
      }

      const testName =
        assertion.fullName || assertion.title || '(unknown test)';
      if (seen.has(testName)) {
        continue;
      }

      seen.add(testName);

      const failureMessage =
        assertion.failureMessages?.[0] ||
        assertion.failureMessage ||
        '(no error message)';

      const ancestorTitles = assertion.ancestorTitles ?? [];
      const context = `${testName} ${ancestorTitles.join(' ')}`.trim();

      failures.push({
        test: testName,
        error: stripStackTrace(failureMessage),
        context,
        title: assertion.title ?? testName,
        ancestorTitles,
        duration: assertion.duration,
        meta: assertion.meta,
      });
    }
  }

  return failures.slice(0, 5);
}

function formatMeta(meta?: AssertionMeta): string {
  if (!meta || Object.keys(meta).length === 0) {
    return '';
  }

  const entries = Object.entries(meta)
    .filter(
      ([, value]) => value !== undefined && value !== null && value !== '',
    )
    .map(([key, value]) => `${key}: ${String(value)}`);

  return ['*Meta:*', '```', ...entries, '```'].join('\n');
}

function buildFailuresText(failures: FailureEntry[]): string {
  if (failures.length === 0) {
    return '(could not extract failed tests)';
  }

  const text = failures
    .map((failure) => {
      const title = failure.titlePath ?? failure.title;
      const errorText = failure.error || '(no error message)';
      const metaLine = formatMeta(failure.meta);
      const lines = [title];
      if (metaLine) {
        lines.push(metaLine);
      }
      lines.push('*Error:*', '```', errorText, '```');
      return lines.join('\n');
    })
    .join('\n\n');

  return clampSlackText(text, 2800);
}

function buildPayload(failuresText: string) {
  const repository = getEnvOrEmpty('GITHUB_REPOSITORY');
  const runUrl = `${getEnvOrEmpty('GITHUB_SERVER_URL')}/${repository}/actions/runs/${getEnvOrEmpty('GITHUB_RUN_ID')}`;
  const text = [
    '❌ Wayne Smoke Tests Failed ❌',
    `Workflow: ${runUrl}`,
    '',
    '*Failures:*',
    failuresText,
  ].join('\n');

  return { text };
}

function clampSlackText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 12)}\n\n(truncated)`;
}

function buildTitlePath(ancestorTitles: string[], title: string): string {
  const [suite, scope] = ancestorTitles;
  if (suite && scope) {
    return `_*[${scope.trim().toUpperCase()}]*_ -> \`${title}\``;
  }
  if (suite) {
    return `\`${title}\``;
  }
  return `\`${title}\``;
}

async function main(): Promise<void> {
  const webhookUrl = getEnvOrEmpty('SLACK_WEBHOOK_URL');
  if (!webhookUrl) {
    console.log('SLACK_WEBHOOK_URL secret is not set; skipping.');
    return;
  }

  const reportPath =
    process.env.SMOKE_TESTS_REPORT_PATH ?? 'reports/smoke-tests.json';
  const reportExists = existsSync(reportPath);
  const report: SmokeReport = reportExists
    ? JSON.parse(readFileSync(reportPath, 'utf8'))
    : {};

  const failures = getUniqueFailures(report).map((failure) => {
    const ancestorTitles = failure.ancestorTitles ?? [];
    return {
      ...failure,
      titlePath: buildTitlePath(ancestorTitles, failure.title),
    };
  });
  const failuresText = buildFailuresText(failures);
  const payload = buildPayload(failuresText);

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Slack webhook failed: ${response.statusText} ${response.status} ${body}`,
    );
  }
}

await main();
