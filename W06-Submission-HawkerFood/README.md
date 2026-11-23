# W06-Submission-HawkerFood - Week 6 Submission

Continues my Week 5 Exercise 4 app (Hawker Favourites, a SectionList of Singapore hawker food).
For Week 6 the app now lets the user Add, Edit and Delete food items, using React Navigation.

## Screens
- **Home.js** - the hawker food SectionList (3 sections, each with its own colour, icon and item count).
  "Add Food" button goes to the Add screen. Tapping a dish goes to the Edit screen and passes
  its index, section (type), name, price and description as route params.
- **Add.js** - TextInputs for name, price and description, and a Picker for the category.
  Submit pushes the new item into the right section of `datasource` and goes back to Home.
- **Edit.js** - inputs are filled in from the route params. Save updates the item,
  Delete removes it with `splice()` after a Yes/No confirmation Alert.
- **Navigation.js** - native stack navigator with Home, Add and Edit (default header hidden,
  each screen has its own top bar).
- **Data.js** - the shared `datasource`, exported so every screen can use it.
- **App.js** - only shows `<Navigation/>`.

All screens are styled with StyleSheet and Flexbox (row layouts for the list cards and the
Save/Delete buttons, `flex: 1` containers, rounded inputs and buttons).
New items added by the user don't have a photo, so the list shows the section's icon instead.

## Run
```
npm install
npx expo start
```
Press `a` to open it on the Android emulator (or scan the QR code with Expo Go).
