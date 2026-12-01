# Changelog

All notable changes to **Nimbus** are documented in this file.

## [Unreleased] - Phase 1 (`chore/ci-test-baseline`)

### Fixed
- `types/lesson.ts`: Updated `LessonContent.code` type to `string | CodeFrame` to match string code snippets in `data/lessons/by-service/lambda.ts`.
- `contexts/AdventureContext.tsx`: Constructed a typed `Badge` object when awarding adventure completion badges instead of pushing a raw string.
- `hooks/useXP.ts`: Removed invalid `incrementStreak()` call that did not exist on `UserContextType`.
- `components/InputField.tsx`: Extended `TextInputProps` and forwarded props (`autoCapitalize`, `keyboardType`, etc.) to `TextInput`.
- `screens/OnboardingScreen.tsx`: Added `NativeStackNavigationProp<RootStackParamList>` typing to `useNavigation()`.
- `screens/__tests__/ProfileScreen.preservation.test.tsx` & `screens/__tests__/ProfileScreen.bugcondition.test.tsx`: Added `ThemeContext` mock (`useTheme`) so all 6 Jest suites (33 tests) pass.

### Added
- `docs/ARCHITECTURE.md`: Documented the approved Duolingo-style roadmap, Python (FastAPI) microservice architecture, Amazon DynamoDB database design, and Git PR workflow.
- `CHANGELOG.md`: Added project changelog to track every branch and release.
- `.github/workflows/ci.yml`: Added GitHub Actions CI pipeline for TypeScript type-checking and Jest automated tests on PRs and branch pushes.
