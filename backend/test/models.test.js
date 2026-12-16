const assert = require('node:assert/strict');
const test = require('node:test');
const Issue = require('../src/models/Issue');
const User = require('../src/models/User');

test('User validation requires a name, valid email, and password hash', () => {
  const missingFields = new User({});
  const missingFieldsError = missingFields.validateSync();

  assert.ok(missingFieldsError);
  assert.ok(missingFieldsError.errors.name);
  assert.ok(missingFieldsError.errors.email);
  assert.ok(missingFieldsError.errors.passwordHash);

  const invalidEmail = new User({
    name: 'Taylor',
    email: 'not-an-email',
    passwordHash: 'stored-hash',
  });

  assert.ok(invalidEmail.validateSync().errors.email);
});

test('Issue validation enforces required fields and allowed enum values', () => {
  const invalidIssue = new Issue({
    title: '',
    description: '',
    project: '',
    priority: 'whenever',
    severity: 'cosmic',
    status: 'waiting',
    owner: 'not-an-object-id',
  });
  const validationError = invalidIssue.validateSync();

  assert.ok(validationError);
  for (const field of [
    'title',
    'description',
    'project',
    'priority',
    'severity',
    'status',
    'owner',
  ]) {
    assert.ok(validationError.errors[field], `expected ${field} validation error`);
  }
});

test('Issue defaults status to open and enables timestamps', () => {
  const issue = new Issue({
    title: 'Broken button',
    description: 'The submit button does not respond.',
    project: 'IssueTrack',
    priority: 'high',
    severity: 'major',
    owner: '507f1f77bcf86cd799439011',
  });

  assert.equal(issue.status, 'open');
  assert.equal(Issue.schema.options.timestamps, true);
  assert.equal(issue.validateSync(), undefined);
});
