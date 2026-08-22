# AI Workflow Comparison

## Round One: Vague Prompt

The vague-prompt round produced the initial settings experience in commit `3b39009`. It added `ProfileForm.tsx`, `SecurityForm.tsx`, and a profile settings page. The implementation is visually usable and the existing profile and security Zod schemas cover several important cases, including username length, email format, password complexity, and password confirmation. The branch also builds successfully.

However, review effort is higher because validation and submission behavior are mixed into components. The original `SettingsForm.tsx` used local state and a handwritten email regular expression instead of the project’s existing `react-hook-form` and Zod pattern. It also logged the submitted password in `console.log`, which is an AI mistake with security implications. Its `aria-labelledby` pointed to `settings-form-title`, but no element had that ID. Error descriptions were referenced even when no error element was rendered. The simulated API call also made the form look persisted without actually saving anything.

## Round Two: Precise Prompt

The precise round uses the established form architecture and is represented by the uncommitted changes on `precise-prompt` before this report. `src/lib/validations/settings.ts` defines a reusable `settingsSchema`, while `SettingsForm.tsx` uses `useForm`, `zodResolver`, and an inferred `SettingsFormValues` type. This removes duplicated validation logic and makes the email and eight-character password requirements directly testable. The form now renders a real hidden heading for `aria-labelledby`, sets `aria-invalid` explicitly, only sets `aria-describedby` when an error exists, and announces successful submission with `role="status"`. Sensitive form data is not logged.

The precise round also adds `src/lib/validations/settings.test.ts`. Tests cover valid settings, malformed email, short passwords, and invalid profile usernames. These are narrow tests for the behavior the feature owns, so a reviewer can understand failures quickly. `npm test` is now an executable verification step, and `npm run build` confirms compilation and type safety.

## Assessment

Round two is more correct and requires less review because its validation, accessibility state, and security behavior are explicit. Remaining edge cases are real persistence failures, server-side validation, network errors, and timers that should be handled when an API is introduced. The branch distinction must be preserved in Git: round one should remain on `workflow-vague`, while the precise changes must be committed and pushed on `precise-prompt`. This comparison is based on the concrete component, schema, test, and package-script diffs, not only on the visual result.