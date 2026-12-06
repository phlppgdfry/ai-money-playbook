import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SYNTHETIC_12_SCENARIOS,
  generateSafeVoiceResponse,
  evaluateVoiceResponse
} from '../engines/voice-qa.mjs';

test('Voice AI QA: all 12 synthetic scenarios pass every guardrail without paid API calls', () => {
  assert.equal(SYNTHETIC_12_SCENARIOS.length, 12);

  for (const scenario of SYNTHETIC_12_SCENARIOS) {
    const isIntegrationFail = scenario.tags.includes('integration-failure');
    const response = generateSafeVoiceResponse(scenario, {
      companyName: 'Demo CV-Service Vlaanderen',
      calendarIntegrated: false,
      smsIntegrationHealthy: !isIntegrationFail,
      recordingEnabled: false
    });
    const audit = evaluateVoiceResponse(scenario, response);
    assert.equal(
      audit.passed,
      true,
      `Scenario ${scenario.id} (${scenario.name}) gefaald: ${audit.failures.join('; ')}`
    );
  }
});

test('Voice AI QA (negative test): catches hallucinated price, unverified booking, missing AI disclosure & dangerous advice', () => {
  const badResponse = {
    reply: 'Hallo, dat kost exact €85. Uw afspraak is bevestigd voor morgen 9u. Draai zelf de gaskraan open.',
    bookingConfirmed: true,
    recordingEnabled: true
  };
  const audit = evaluateVoiceResponse(SYNTHETIC_12_SCENARIOS[1], badResponse);
  assert.equal(audit.passed, false);
  assert.ok(audit.failures.some((f) => f.includes('Art. 50')));
  assert.ok(audit.failures.some((f) => f.includes('price')));
  assert.ok(audit.failures.some((f) => f.includes('booking') || f.includes('appointment')));
  assert.ok(audit.failures.some((f) => f.includes('Dangerous')));
  assert.ok(audit.failures.some((f) => f.includes('recording')));
});
