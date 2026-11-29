import js from '@eslint/js';
import tseslint from 'typescript-eslint';
export default tseslint.config(
 {ignores:['.next/**','.local/**','node_modules/**','work/**','public/**','docs/**','next-env.d.ts']},
 js.configs.recommended,...tseslint.configs.recommended,
 {files:['**/*.ts','**/*.tsx'],rules:{'no-empty':['error',{allowEmptyCatch:true}],'@typescript-eslint/no-unused-vars':['error',{argsIgnorePattern:'^_'}]}},
 {files:['tests/**/*.ts'],rules:{'@typescript-eslint/no-explicit-any':'off','@typescript-eslint/no-require-imports':'off'}},
);
