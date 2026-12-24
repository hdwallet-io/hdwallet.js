# Contributing to hdwallet.js

First off, thank you for taking the time to contribute!
Before implementing a change, please open an [issue](https://github.com/hdwallet-io/hdwallet.js/issues) to discuss your idea with the maintainers.

## Development

To get started, just fork this repo, clone it locally, and run:

```shell
npm install
```

## Pull Request

Please keep the number of pull requests small, so each one can be reviewed and merged:

- Open at most **3 pull requests** at a time. Wait for them to be reviewed before opening more.
- Group related fixes into **one pull request**, with each fix as its own commit (`Fix: ...`, `Add: ...`).
- Rebase on the latest `master` before opening it, and run the tests (see [Testing](#testing)).

Pull requests beyond these limits may be closed with a request to combine them.

Add notes for pushing your branch:

> When you are ready to generate a pull request, either for preliminary review, 
or for consideration of merging into the project you must first push your local 
topic branch back up to GitHub.

Include a note about submitting the PR:

> Once you've committed and pushed all of your changes to GitHub, go to the page 
for your fork on GitHub, select your development branch, and click the pull request 
button. If you need to make any adjustments to your pull request, just push the updates 
to your branch. Your pull request will automatically track the changes on your 
development branch and update.

```commandline
git push origin new-feature
```

- Fork the repository and make a branch for your translation.
- Ensure any install or build dependencies are removed before the end of the layer when doing a build.
- Include any relevant documentation updates

GitHub's documentation for working on pull requests is [available here](https://help.github.com/articles/about-pull-requests).

## Testing

You can run the tests with:

```shell
npm run test
```

To see the coverage:

```shell
npm run test:coverage
```

The tests of the browser builds (`tests/dist.test.ts`) need the builds of your changes first:

```shell
npm run build && npm run dist
```

## License

Distributed under the [MIT](https://github.com/hdwallet-io/hdwallet.js/blob/master/LICENSE) license. See ``LICENSE`` for more information.
