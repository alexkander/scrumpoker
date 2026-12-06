# Scrum Cards — AngularJS version

Requirements: Node.js 10, Cordova (only for Android/iOS). Full documentation, including how to
run it with Docker: [docs/legacy-angularjs.md](../docs/legacy-angularjs.md).

## Install

```
$ npm install
```

## Start the development server

```
$ gulp prepare  # Start everything from scratch
$ gulp server   # Does not clean
```

## Build

```
$ gulp dist
```

The output goes to `dist/`.

## Serve the built version

```
$ gulp server:dist   # Does not clean
```

## Run on Android/iOS

```
$ gulp dist
$ cordova platform add android
$ cordova platform add ios
$ cordova run android
```
