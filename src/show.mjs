import { requests, listRequests } from "./requests.mjs";

const status = process.argv[2];
for (const request of listRequests(requests, status)) {
  console.log(`${request.id}  ${request.title.padEnd(20)} ${request.status}`);
}
