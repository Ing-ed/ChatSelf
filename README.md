# ChatSelf

Offline-first personal notes and journal app built with **React Native** and **Expo**, structured around a chat-style timeline for text entries and photos.

## Overview

ChatSelf lets users capture quick notes and images as chronological chat-like entries stored locally on the device, with support for exporting and importing entries as `.chs` files.

## Key Features

- **Chat-style entries:** Add text notes and capture or pick photos (`expo-camera`, `expo-image-picker`).
- **Local storage:** Persists entries, images, and user preferences locally via `expo-file-system`.
- **Import / Export (`.chs`):** Package entries (including Base64-encoded images) to share via `expo-sharing` and re-import them via file picker or deep linking (`expo-linking`).
- **Basic customization:** Configure auto-save behavior, default save prefix, and accent/primary colors in settings.

## Tech Stack

- **Framework:** React Native, Expo (`~57` / SDK 57), React `19`
- **Device & Media:** `expo-camera`, `expo-image-picker`, `expo-file-system`, `expo-sharing`, `expo-document-picker`, `expo-linking`
- **UI:** `react-native-paper`, custom `StyleSheet` components

## Project Structure

```text
├── App.js / Root.jsx        # App initialization, deep linking, and main chat list
├── Context/
│   └── Contexto.jsx         # Global state, file I/O, import/export, and settings
├── Components/
│   ├── MyModal.jsx          # Chat entry view, text/photo input, auto-save & share
│   ├── TakeImage.jsx        # Camera capture and gallery picker
│   ├── Entry.jsx / Dialog.jsx / SettingsModal.jsx
└── app.json / eas.json      # Expo & EAS build configuration
