const globals = names => Object.fromEntries(names.split(' ').map(name => [name, 'readonly']))

export default [
  { ignores: ['dist/**', '.vercel/**'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals('AbortController AbortSignal clearInterval clearTimeout console document fetch Intl process setInterval setTimeout URL window'),
    },
    rules: { 'no-undef': 'error', 'no-dupe-keys': 'error', 'no-unreachable': 'error' },
  },
]
