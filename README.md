# Plantilla NativeScript + Angular con navegación por Drawer (corregida)

Plantilla de aplicación NativeScript con Angular que incluye un componente
`RadSideDrawer` para la navegación lateral. Está basada en la plantilla oficial
[`@nativescript/template-drawer-navigation-ng`](https://github.com/NativeScript/nativescript-app-templates/tree/main/packages/template-drawer-navigation-ng),
pero con los ajustes necesarios para que **compile y arranque** con Angular 22 y
`@nativescript/core` 9.

## Qué incluye

- Navegación con drawer lateral (`RadSideDrawer`).
- Cinco páginas en blanco enlazadas al drawer: `home`, `browse`, `featured`,
  `search`, `settings`.
- Tema personalizable basado en `@nativescript/theme`.
- Estilos con SASS (común + específicos por plataforma).

## Requisitos

- Node.js 18 o superior.
- NativeScript CLI: `npm i -g nativescript`.
- Para Android: Android Studio + un emulador o dispositivo con depuración USB.
- Para iOS: Xcode (solo en macOS).

Verifica tu entorno con:

```shell
ns doctor
```

## Crear una app desde esta plantilla

Ejecuta el siguiente comando para crear una app nueva a partir de esta plantilla
(usa el código de la rama `main` de este repositorio):

```shell
ns create mi-app --template github:angelmartz/template-drawer-navigation-ng
```

> Requiere que el repositorio tenga una etiqueta (tag) `9.x`. La CLI de
> NativeScript resuelve la plantilla como `...@^9.0.0`, así que necesita un tag
> semver compatible (por ejemplo `v9.1.0`). Cada release de la plantilla debe ir
> acompañado de su tag.

También puedes apuntar a la URL git completa o a un tarball local:

```shell
ns create mi-app --template git+https://github.com/angelmartz/template-drawer-navigation-ng.git#v9.1.0

# o, tras clonar el repo:
npm pack ./template-drawer-navigation-ng
ns create mi-app --template ./template-drawer-navigation-ng-9.1.0.tgz
```

El `npm install` que corre `ns create` aplica automáticamente el parche de
`nativescript-ui-sidedrawer` (script `postinstall`), así que la app queda lista
para compilar.

## Ejecutar este repositorio directamente

```shell
git clone https://github.com/angelmartz/template-drawer-navigation-ng.git
cd template-drawer-navigation-ng

# instalar dependencias (aplica también los parches)
npm install

# Android
ns run android

# iOS
ns run ios
```

Para una compilación limpia si algo queda en caché:

```shell
ns run android --clean
```

## Correcciones aplicadas respecto a la plantilla original

Estos cambios son la razón de ser de este repositorio. La plantilla oficial no
compila tal cual con las versiones actuales de Angular y `@nativescript/core`.

### 1. Componentes `standalone` dentro de un `NgModule`

Desde Angular 19, `standalone: true` es el valor por defecto de todo
`@Component`. La plantilla sigue una arquitectura basada en `NgModule`
(`declarations: [...]`), lo que provoca el error `NG6008` y, en tiempo de
ejecución, un fallo del compilador JIT.

**Solución:** se añadió `standalone: false` a los seis decoradores `@Component`
(`AppComponent` y las cinco páginas).

### 2. `RadSideDrawer` incompatible con `@nativescript/core` 9

`nativescript-ui-sidedrawer@15.2.4` define `_isRootView` como un *getter* sin
*setter*. El constructor de `ViewBase` en `@nativescript/core` 9 hace
`this._isRootView = false`, lo que lanza:

```
TypeError: Cannot set property _isRootView of [object Object] which has only a getter
```

**Solución:** se parcha el plugin añadiéndole un *setter* no-op. El parche está
versionado en `patches/nativescript-ui-sidedrawer+15.2.4.patch` y se reaplica
automáticamente en cada `npm install` mediante
[`patch-package`](https://www.npmjs.com/package/patch-package) (script
`postinstall`).

> Nota: `nativescript-ui-sidedrawer` ya no recibe mantenimiento. El parche
> desbloquea el desarrollo, pero a mediano plazo conviene migrar a
> `@nativescript-community/ui-drawer`.

## Estructura del proyecto

| Ruta | Descripción |
|------|-------------|
| `src/app/app.component.*` | Configura el `RadSideDrawer` como vista raíz y el router outlet. |
| `src/app/<página>/` | Cada una de las cinco páginas (componente + módulo + routing). |
| `src/_app-common.scss` | Estilos globales comunes a Android e iOS. |
| `src/app.android.scss` | Estilos globales solo para Android. |
| `src/app.ios.scss` | Estilos globales solo para iOS. |
| `patches/` | Parches de dependencias aplicados con `patch-package`. |

## Estilos

La plantilla usa SASS y las clases del tema core de NativeScript. Consulta la
[documentación de `@nativescript/theme`](https://github.com/NativeScript/theme)
para personalizarlo.

## Licencia

Apache-2.0, igual que la plantilla original de NativeScript.
