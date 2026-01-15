import { existsSync, readFileSync } from 'node:fs';
import { inspect } from 'node:util';

interface AssertionResult {
  ancestorTitles?: string[];
  failureMessage?: string;
  failureMessages?: string[];
  fullName?: string;
  status?: string;
  title?: string;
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
}

function getEnvOrEmpty(name: string): string {
  return process.env[name] ?? '';
}

function getFirstLine(text: string): string {
  return text.split('\n')[0] ?? '';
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
        error: getFirstLine(failureMessage),
        context,
      });
    }
  }

  return failures.slice(0, 5);
}

function getEnvLabel(failures: FailureEntry[]): string {
  const combined = failures.map((failure) => failure.context).join('\n');
  const hasTestnet = /testnet/i.test(combined);
  const hasStagenet = /stagenet/i.test(combined);

  if (hasTestnet && hasStagenet) {
    return 'Testnet / Stagenet';
  }
  if (hasTestnet) {
    return 'Testnet';
  }
  if (hasStagenet) {
    return 'Stagenet';
  }
  return 'Unknown';
}

function buildFailuresText(failures: FailureEntry[]): string {
  if (failures.length === 0) {
    return '(could not extract failed tests)';
  }

  return [
    '*Failures*',
    ...failures.map(
      (failure) => `*Test:* ${failure.test}\n*Error:* ${failure.error}`,
    ),
  ].join('\n\n');
}

function buildPayload(failuresText: string, envLabel: string) {
  const repository = getEnvOrEmpty('GITHUB_REPOSITORY');
  const workflow = getEnvOrEmpty('GITHUB_WORKFLOW');
  const runUrl = `${getEnvOrEmpty('GITHUB_SERVER_URL')}/${repository}/actions/runs/${getEnvOrEmpty('GITHUB_RUN_ID')}`;

  return {
    text: 'Wayne Smoke Tests Failed',
    blocks: [
      {
        type: 'header',
        text: { type: 'plain_text', text: 'Wayne Smoke Tests Failed' },
      },
      {
        type: 'section',
        fields: [
          { type: 'mrkdwn', text: `*Environment*\n${envLabel}` },
          { type: 'mrkdwn', text: `*Repository*\n${repository}` },
          { type: 'mrkdwn', text: `*Workflow*\n${workflow}` },
          { type: 'mrkdwn', text: `*Run URL*\n${runUrl}` },
        ],
      },
      {
        type: 'section',
        text: { type: 'mrkdwn', text: failuresText },
      },
    ],
  };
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

  console.log(
    '\x1b[34m████████████████████▓▓▒▒░ smokeTestsSlackAlert.ts:146 ░▒▒▓▓████████████████████\x1b[0m',
  );
  console.log('* report = ');
  console.log(inspect(report, { colors: true, depth: null }));
  console.log(
    '\x1b[34m▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄\x1b[0m',
  );

  const failures = getUniqueFailures(report);
  const envLabel = getEnvLabel(failures);
  const failuresText = buildFailuresText(failures);
  const payload = buildPayload(failuresText, envLabel);

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Slack webhook failed: ${response.status} ${body}`);
  }
}

await main();
