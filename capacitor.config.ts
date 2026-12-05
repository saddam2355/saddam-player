/**
 * Capacitor configuration — used by .github/workflows/build-apk.yml
 * to wrap this exact web build into a real Android APK.
 * appId / appName appear on the device once installed.
 */
const config = {
  appId: "tv.saddamplayer.app",
  appName: "SADDAM PLAYER TV",
  webDir: "dist",
  android: {
    backgroundColor: "#08090b",
    allowMixedContent: true,
  },
  server: {
    androidScheme: "https",
  },
};

export default config;
