## Project Rules

- Keep form validation schemas in `src/lib/validations` and infer TypeScript form types from Zod schemas.
- Every invalid form control must expose `aria-invalid` and reference a rendered error message with `aria-describedby`.
- Never log passwords, tokens, or other secrets; simulated submissions may only log non-sensitive metadata.
- Add or update focused tests for validation behavior and run `npm test` before committing form changes.
