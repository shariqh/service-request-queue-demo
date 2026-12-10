# Service request queue (demonstration)

A fictional queue of public-service requests used to show one change moving from an
issue to a reviewed pull request. All records are made up. There is no deployment.

```
npm test          # run the checks (Node.js 20 or newer, no dependencies)
npm start         # print the queue
npm start OPEN    # print only open requests (after the filter is added)
```

Pull requests run `npm test` through the **Filter tests** workflow.

Licensed under the MIT License. See [LICENSE](LICENSE).
