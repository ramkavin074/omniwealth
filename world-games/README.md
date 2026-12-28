# Global Cup Arena

An original football and cricket game. It is one file, `index.html`, and needs no server.
It is separate from OmniWealth and has its own `package.json`.

## Website

`npm run web` also writes the game to `../public/arena/`, which the site serves at `/arena`.
Run it and commit the result after changing `index.html`.

## Android app

Needs Node, Java 21 and the Android SDK.

```bash
npm install
npm run sync
cd android && ./gradlew assembleDebug     # APK for testing on a phone
```

The APK is written to `android/app/build/outputs/apk/debug/`.

## Google Play

The app ID is `com.omniwealth.globalcuparena`. It cannot change after the first upload.
Play needs a signed release bundle (`.aab`) and your own developer account.
`store/icon-512.png` is the store icon. Raise `versionCode` in `android/app/build.gradle` for every upload.
