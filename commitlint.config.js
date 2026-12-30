export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'design', 'refactor', 'docs', 'test', 'chore', 'ci', 'revert'],
    ],
    'subject-case': [0],
  },
}
