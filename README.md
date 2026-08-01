# MovieApp

A cross-platform movie browsing app in React Native — authentication, searchable and
genre-filterable listings, and multi-screen navigation, with all shared state in Redux Toolkit.

**Stack:** React Native 0.85 · Expo 56 · React 19 · TypeScript · Redux Toolkit · React Navigation

## Running it

```bash
npm install
npm start          # then scan the QR code with Expo Go
npm run android    # or build to a device/emulator
npm run ios
```

## How it is put together

```
src/
  navigation/AppNavigator.tsx    native stack, auth flow vs browsing flow
  screens/LoginScreen.tsx        credential entry, validation, dispatches login
  screens/HomeScreen.tsx         listings, search input, genre filter chips
  store/
    store.ts                     configureStore, typed RootState/AppDispatch
    hooks.ts                     typed useAppSelector / useAppDispatch
    slices/authSlice.ts          session state
    slices/moviesSlice.ts        catalogue, search term, selected genre
  types/navigation.ts            route param list, typed navigation props
```

**Two decisions worth explaining:**

*Session state lives in Redux, not in props.* The auth flow and the browsing flow are separate
navigators, so threading the user through navigation params would mean every screen in between
has to know about it. A slice means any screen can read session state directly and it stays
consistent when the user logs out from anywhere.

*Filtering is a `createSelector` memo, not a filter in the render body.* `moviesSlice` stores the
catalogue, the search string and the selected genre as three independent pieces of state, and a
memoised selector derives the visible list from them. Typing in the search box does not re-filter
the array unless the inputs actually changed, and the two filters compose without either knowing
about the other.

## Known limitations

The catalogue is a local seeded array rather than a remote API, so there is no network layer,
no loading or error states, and no pagination. Fetching from a real movie API — with the
loading/empty/error handling that implies — is the next thing this needs.

## License

MIT
