// Run apna-jobs-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "queries": [
    "Python Developer"
  ],
  "includeDetails": true,
  "maxItems": 10
};
const run = await client.actor('kamerozkan/apna-jobs-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
