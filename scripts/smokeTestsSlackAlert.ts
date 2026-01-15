import { existsSync, readFileSync } from 'node:fs';

interface AssertionResult {
  ancestorTitles?: string[];
  failureMessage?: string;
  failureMessages?: string[];
  fullName?: string;
  status?: string;
  title?: string;
  duration?: number;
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
}

function getEnvOrEmpty(name: string): string {
  return process.env[name] ?? '';
}

function getFirstLine(text: string): string {
  return text.split(/\\n|\n/)[0] ?? '';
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
        title: assertion.title ?? testName,
        ancestorTitles,
        duration: assertion.duration,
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

  const text = [
    '*Failures*',
    ...failures.map((failure) => {
      const duration = failure.duration ?? 'n/a';
      const errorLine = getFirstLine(
        failure.error || '(no error message)',
      ).slice(0, 500);
      return [
        failure.titlePath ?? `\`${failure.title}\``,
        `*Duration:* ${duration}`,
        '*Error:*',
        '```',
        errorLine,
        '```',
      ].join('\n');
    }),
  ].join('\n\n');

  return clampSlackText(text, 2800);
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

function clampSlackText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 12)}\n\n(truncated)`;
}

function buildTitlePath(ancestorTitles: string[], title: string): string {
  const [suite, scope] = ancestorTitles;
  if (suite && scope) {
    return `*${scope}* -> \`${title}\``;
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
    throw new Error(
      `Slack webhook failed: ${response.statusText} ${response.status} ${body}`,
    );
  }
}

await main();
