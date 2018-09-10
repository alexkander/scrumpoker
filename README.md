# Requerimientos

Bower, Gulpjs, NodeJS, Cordova.

# Instalación

```
$ bower install
$ npm install
```

# Lenvantar servidor de esarrollo

```
$ gulp prepare  # Iniciar todo desde cero
$ gulp server   # No realiza la limpieza
```

# Compilar proyecto

```
$ gulp dist
```

El resultado queda en la carpeta `dist/`

# Lenvantar servidor de prueba de version compilada

```
$ gulp server:dist   # No realiza la limpieza
```

# Correr para Android/iOS
```
$ gulp dist
$ cordova platform add android
$ cordova platform add ios
$ cordova run android
```
