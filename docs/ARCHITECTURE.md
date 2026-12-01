# Nimbus Architecture & Implementation Plan

## Overview

**Nimbus** is a gamified AWS learning mobile application inspired by Duolingo's interactions, animations, and retention loops, built on a modular **Python (FastAPI)** microservice backend and **Amazon DynamoDB**.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Mobile App** | React Native 0.81 + Expo 54 + TypeScript |
| **Navigation & State** | React Navigation 7, React Contexts + AsyncStorage (offline-first cache) |
| **Backend Services** | Python 3.12 + FastAPI (Microservices) |
| **Database** | Amazon DynamoDB (DynamoDB Local via Docker for dev & CI) |
| **Containerization** | Docker + Docker Compose |
| **CI/CD & Testing** | GitHub Actions, Jest + `fast-check`, TypeScript `tsc`, Pytest |

---

## Microservice Architecture

```
Mobile App (Expo / React Native)
        │
        ▼
  API Gateway (FastAPI / Nginx)
   ├── auth-service          (Sign up, login, JWT, Argon2/bcrypt, Resend email verification)
   ├── user-service          (Profiles, avatars, learning paths, settings, badges, social graph)
   ├── content-service       (Lessons, modules, adventures, job roles, certification paths)
   ├── gamification-service  (XP engine, levels, streaks, hearts, boosters, quests, leaderboards)
   └── notification-service  (Streak reminders, level-up/badge alerts, friend activity)
        │
        ▼
  Amazon DynamoDB
```

---

## Phased Roadmap

1. **Phase 1 — Foundation, Automated Tests & CI/CD (`chore/ci-test-baseline`)**
   - Install dependencies, verify TypeScript & Jest baseline tests.
   - Configure GitHub Actions CI pipeline, architecture documentation, and `CHANGELOG.md`.
2. **Phase 2 — Duolingo UI, Animations & Interactive Player (`feat/duolingo-experience`)**
   - Add `react-native-reanimated`, `lottie-react-native`, `expo-haptics`, `expo-av`.
   - Winding learning path map, 3D-pressable buttons, hearts/lives system, new quiz types (match pairs, CLI/policy builder, scenario), animated feedback drawer, daily quests, and celebration modals.
3. **Phase 3 — Python (FastAPI) Microservices & DynamoDB (`feat/microservices-core`)**
   - Scaffold `services/` with FastAPI microservices, DynamoDB table schemas & migrations, Docker Compose (with DynamoDB Local), and Pytest suites.
4. **Phase 4 — Mobile-to-Microservices Integration & Offline Sync (`feat/api-integration`)**
   - Connect mobile contexts/services to the API Gateway with JWT auth, optimistic UI, and `AsyncStorage` offline fallback.
5. **Phase 5 — AWS Content Expansion & Production Hardening (`feat/content-and-production`)**
   - Expand lessons & adventures across all 11 AWS services, performance profiling, security audit, and EAS production build config.

---

## Git & Release Policy

- **Never push directly to `main`.**
- Every phase/feature is developed on a dedicated sub-branch.
- Before creating a new sub-branch, all automated tests and checks must pass, a Pull Request must be reviewed, and the branch must be cleanly merged into `main` without errors or conflicts.
