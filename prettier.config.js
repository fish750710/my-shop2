//  @ts-check

/** @type {import('prettier').Config} */
const config = {
  plugins: [
    '@trivago/prettier-plugin-sort-imports',
    'prettier-plugin-tailwindcss',
  ],

  /** @trivago/prettier-plugin-sort-imports start */
  importOrder: [
    '^react$', // React 放最前
    '<THIRD_PARTY_MODULES>', // 其他第三方
    '', // 空行分隔
    '^@repo/(.*)$', // monorepo 內部 package
    '^@/(.*)$', // alias
    '^[./]', // 相對路徑
  ],
  importOrderSeparation: false,
  importOrderSortSpecifiers: true,

  singleQuote: true,
  trailingComma: 'es5',
  tabWidth: 2,
  semi: false,
  printWidth: 80,
  arrowParens: 'always',
  bracketSpacing: true,
  jsxBracketSameLine: false,
  endOfLine: 'lf',
}

export default config
