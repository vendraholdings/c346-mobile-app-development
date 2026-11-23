# Week 6 Demo - Recording Steps + Narration Script

Video must be in your own voice. Aim for about 60 to 90 seconds.

## 1. Start the app on the emulator
```
cd ~/Documents/Desktop-Files/School/C346/work/W06-Submission-HawkerFood
npm install
npx expo start
```
Press `a` in Terminal. The Pixel 8 emulator opens the app in Expo Go.
Use the emulator, not the web version (the Delete confirmation Alert only works on the phone).
If a "Try out your stylus" popup shows when you tap a text box, tap Cancel once before recording.

## 2. Record
- Mac: press `Cmd + Shift + 5` > Options > Microphone: pick your mic > Record Selected Portion,
  drag the box around the emulator, then Record. Stop with the stop button in the menu bar.
- Windows (school PC): Clipchamp > Record and Create > Screen > pick the Android Emulator window,
  speak while you demo, Stop > Save and edit > Export (turn off Save in the cloud) > Save to your computer.
  (Full steps are in "How to screen record with MS Clipchamp.pdf" in the Week 07 Lesson 14 zip.)

## 3. Narration script (read while doing the actions in brackets)

> Hi, this is my Week 6 submission. I picked my Hawker Favourites app from Exercise 4 last week
> and added Add, Edit and Delete using React Navigation.
>
> [Scroll the Home screen slowly]
> This is the Home screen. It's a SectionList of Singapore hawker food in three sections:
> Rice and Noodles, Snacks and Sides, and Desserts. Each section header has its own colour,
> an icon and a count of how many items are inside.
>
> [Tap Add Food]
> When I tap Add Food, the stack navigator brings me to the Add screen.
> [Type "Mee Goreng", "$4.00", "Fried yellow noodles", pick Rice & Noodles, tap Submit]
> I fill in the name, price and description, choose the category in the Picker and press Submit.
> The item is pushed into that section and I'm brought back to Home. You can see Mee Goreng
> at the bottom of Rice and Noodles, and the count went up to 5.
>
> [Tap Mee Goreng]
> Tapping any dish opens the Edit screen. The index, section and details are passed as route
> params, so the text boxes are already filled in.
> [Change the price to $4.50, tap Save]
> I'll change the price and press Save, and Home shows the new price.
>
> [Tap Mee Goreng again, tap Delete, tap No, tap Delete again, tap Yes]
> To delete, I press Delete. A confirmation alert asks if I'm sure. If I press No nothing happens,
> and if I press Yes the item is removed with splice and the count goes back to 4.
>
> All the screens are styled with StyleSheets and Flexbox, like the row layout for each card and
> the Save and Delete buttons side by side. That's my app, thank you.

## 4. Submit (you do this)
- Save the video as e.g. `C346_Week06_Demo.mp4`.
- Upload `~/Desktop/C346_Week06_Submission.zip` + the video to the Week 06 submission folder on PoliteMall.
- GitHub: the app is in the `W06-Submission-HawkerFood` folder of the repo. Add the video there
  too if you want it on GitHub (or put a link to it in the README).
- Due Saturday 28 Nov, 23:59.
