Ref-uis
=======


Presentation
------------

*lascade-srv* is the mini-server package for enabling the local installation of the web-ui.

Usually, this mini-server package lascade-srv is part of a mono-repo containing an other package for the web-ui and potentially an *universal* library backing the web-ui.


Requirements
------------

- [node](https://nodejs.org) > 22.0.0
- [npm](https://docs.npmjs.com/cli) > 11.0.0


Installation
------------

```bash
npm i -D lascade-srv
```


Usage
-----

```bash
npx lascade-srv
npx lascade-srv --help
```


Usage without installation
--------------------------

```bash
npx lascade-srv
npx --package=lascade-srv lascade-srv
npx --package=lascade-srv lascade-srv --help
```

