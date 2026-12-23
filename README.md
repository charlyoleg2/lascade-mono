Lascade-mono
============


Presentation
------------

*Lascade-mono* is the top-monorepo of the web-app *lascade-ui* and its server *lascade-srv*.

This monorepo contains the following *javascript* packages:

1. lascade-lib: shared code for the UI and Backend
2. lascade-ui: the web-UI for *citizens*
3. lascade-srv: the server run by *collecteurs*
4. lascade-sprint: a bunch of cli-tools to complete the process

*lascade-srv* and *lascade-sprint* are published on *npm*.
The *lascade-ui* is served by *lascade-srv* and is also available on the github-page.


Concept
-------

The *Lascade* eco-system helps to organize and run the following process:

- carte d'identité
- connections aux collecteurs
- certifications mutuelles
- calcul du hasard
- confirmation et contrôle des résultats


Links
-----

- [lascade-ui](https://charlyoleg2.github.io/lascade-mono/) : public instance of the UI
- [sources](https://github.com/charlyoleg2/lascade-mono) : git-repository
- [pkg](https://www.npmjs.com/package/lascade-srv) : the server executable as npm-package


Usage
-----

The server *lascade-srv* create and populate a *sqlite* file.

```bash
npm i lascade-srv
npx lascade-srv --db=certif-party-2026-12-23.sqlite
```


Getting started for Dev
-----------------------

```bash
git clone https://github.com/charlyoleg2/lascade-mono
cd lascade-mono
npm i
npm run ci
npm run run
```

Other useful commands:
```bash
npm run clean
npm run ls-workspaces
npm -w lascade-lib run build
npm -w lascaed-ui run dev
```

Prerequisite
------------

- [node](https://nodejs.org) version 24.0.0 or higher
- [npm](https://docs.npmjs.com/cli/v11/commands/npm) version 12.0.0 or higher


Publish a new release
---------------------

```bash
npm run versions
git commit -am 'increment sub versions'
npm version patch
git push
git push origin v1.2.3
```

