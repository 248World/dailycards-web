import type { Card } from './types.ts';

const D = 'APIs explained';

const RAW: Omit<Card,'publishOn'>[] = [
  {
    id: 'api-01', deck: D, tag: '01 THE IDEA', title: 'Think of a waiter',
    intro: 'You do not walk into the kitchen. You ask, and someone brings back the result.',
    items: [
      { head: 'You', body: 'The app that wants something.', tone: 'yellow' },
      { head: 'Waiter', body: 'The API. It carries your request and brings the answer.', tone: 'blue' },
      { head: 'Kitchen', body: 'The server that does the work.', tone: 'orange' },
    ],
    note: 'API stands for Application Programming Interface: a set of rules for how one program asks another for something.',
  },
  {
    id: 'api-02', deck: D, tag: '02 WHY IT MATTERS', title: 'You use APIs daily',
    items: [
      { head: 'Weather app', body: 'Asks a weather service for the forecast.', tone: 'yellow' },
      { head: 'Login with Google', body: 'Your app asks Google to confirm who you are.' },
      { head: 'Online payment', body: 'A shop asks a payment company to charge your card.' },
      { head: 'Maps in a taxi app', body: 'The app asks a map service for the route.', tone: 'orange' },
    ],
    note: 'Nobody rebuilds weather or maps from scratch. They connect to someone who already has it.',
  },
  {
    id: 'api-03', deck: D, tag: '03 THE ORDER', title: 'Parts of a request',
    items: [
      { head: 'URL', body: 'Where you are asking.' },
      { head: 'Method', body: 'What you want to do.' },
      { head: 'Headers', body: 'Extra details, such as who you are and what format you want.' },
      { head: 'Body', body: 'The data you send. Reading requests usually have none.' },
    ],
  },
  {
    id: 'api-04', deck: D, tag: '04 THE ADDRESS', title: 'Inside a URL',
    code: 'https://api.example.com/v1/weather?city=Accra&units=metric',
    items: [
      { head: 'Base URL', body: 'https://api.example.com is the service\u2019s front door.', tone: 'yellow' },
      { head: 'Endpoint', body: '/v1/weather is the specific thing you want. v1 is the version.' },
      { head: 'Query parameters', body: 'After the ?, extra options joined by &. Here: city and units.', tone: 'orange' },
    ],
    note: 'The example address is made up.',
  },
  {
    id: 'api-05', deck: D, tag: '05 THE VERBS', title: '4 common methods',
    items: [
      { head: 'GET', body: 'Read something. Example: view a profile.', tone: 'yellow' },
      { head: 'POST', body: 'Create something. Example: publish a comment.' },
      { head: 'PATCH', body: 'Change part of something. Example: edit your bio.' },
      { head: 'DELETE', body: 'Remove something. Example: delete a photo.', tone: 'orange' },
    ],
  },
  {
    id: 'api-06', deck: D, tag: '06 THE DETAILS', title: 'What headers do',
    intro: 'Headers are labels attached to your request, like writing on an envelope.',
    items: [
      { head: 'Content-Type', body: 'Tells the server what format you are sending, often JSON.', tone: 'yellow' },
      { head: 'Accept', body: 'Tells the server what format you want back.' },
      { head: 'Authorization', body: 'Carries your key or token to prove who you are.', tone: 'orange' },
    ],
  },
  {
    id: 'api-07', deck: D, tag: '07 THE ANSWER', title: 'What comes back',
    intro: 'Many APIs reply in JSON: names paired with values.',
    code: '{\n  "city": "Monrovia",\n  "temp_c": 24,\n  "sunny": true\n}',
    items: [
      { head: 'Text', body: 'Sits inside quotes.' },
      { head: 'Numbers and true/false', body: 'Written without quotes.' },
    ],
    note: 'This is a made-up example.',
  },
  {
    id: 'api-08', deck: D, tag: '08 THE SIGNALS', title: 'Status codes',
    items: [
      { head: '200 OK', body: 'It worked.', tone: 'yellow' },
      { head: '401 Unauthorized', body: 'You have not proved who you are. Check your key.' },
      { head: '404 Not Found', body: 'Nothing lives at that address.' },
      { head: '429 Too Many Requests', body: 'Slow down and try again later.' },
      { head: '500 Server Error', body: 'The problem is on their side.', tone: 'orange' },
    ],
  },
  {
    id: 'api-09', deck: D, tag: '09 THE KEY', title: 'API keys and tokens',
    intro: 'Most APIs need to know who is calling, so they give you a key.',
    items: [
      { head: 'API key', body: 'A long secret string, sent in a header or the URL.', tone: 'yellow' },
      { head: 'Token', body: 'A key that expires and is often tied to a user login.' },
      { head: 'Keep it secret', body: 'Never put keys in screenshots, public code or videos.', tone: 'orange' },
    ],
    note: 'If a key leaks, delete it in the service\u2019s dashboard and make a new one.',
  },
  {
    id: 'api-10', deck: D, tag: '10 THE RULES', title: 'Limits and pages',
    items: [
      { head: 'Rate limits', body: 'Services cap how many requests you can make per minute. Go over and you get a 429.', tone: 'yellow' },
      { head: 'Pagination', body: 'Big lists come in chunks. Ask for page 2, then page 3.' },
      { head: 'Caching', body: 'Save answers that rarely change instead of asking again.', tone: 'orange' },
    ],
    note: 'Read the limits in the docs before building anything big.',
  },
  {
    id: 'api-11', deck: D, tag: '11 YOUR TURN', title: 'Try a real one now',
    intro: 'Paste this into your browser. No key or sign-up needed.',
    code: 'https://api.github.com/users/octocat',
    items: [
      { head: 'Look for', body: '\u201Clogin\u201D: the username of GitHub\u2019s demo account.', tone: 'yellow' },
      { head: 'Then', body: 'Swap octocat for another GitHub username and compare.' },
      { head: 'What you just did', body: 'A GET request, answered with JSON and a 200 status.', tone: 'orange' },
    ],
  },
  {
    id: 'api-12', deck: D, tag: '12 THE TOOLS', title: 'Ways to call an API',
    items: [
      { head: 'Browser', body: 'Fine for simple GET requests.', tone: 'yellow' },
      { head: 'Postman or similar', body: 'Apps for building requests with headers and bodies.' },
      { head: 'curl', body: 'A terminal command for quick tests.' },
      { head: 'n8n HTTP Request node', body: 'Call any API inside an automated workflow.', tone: 'blue' },
    ],
    note: 'Docs often show a ready-made curl command you can copy.',
  },
  {
    id: 'api-13', deck: D, tag: '13 AVOID THESE', title: 'Beginner mistakes',
    items: [
      { head: 'Wrong method', body: 'Using GET when the docs say POST.', tone: 'yellow' },
      { head: 'Missing header', body: 'Forgetting Content-Type or Authorization.' },
      { head: 'Ignoring the status', body: 'Always check the code before reading the data.' },
      { head: 'Exposed keys', body: 'Posting secrets publicly.', tone: 'orange' },
    ],
  },
  {
    id: 'api-14', deck: D, tag: '14 RECAP', title: 'The whole thing',
    items: [
      { head: '1', body: 'An API lets one app ask another for something.', tone: 'yellow' },
      { head: '2', body: 'A request has a URL, method, headers and sometimes a body.' },
      { head: '3', body: 'The reply has a status code and usually JSON.' },
      { head: '4', body: 'Keys prove who you are. Keep them private.', tone: 'orange' },
    ],
    note: 'Try one new API this week and read its docs.',
  },
  {
    id: 'api-15', deck: D, tag: '15 QUICK QUIZ', title: 'Did you get it?',
    items: [
      { head: '1', body: 'Which method reads data?' },
      { head: '2', body: 'What does 404 mean?' },
      { head: '3', body: 'What does the ? in a URL start?' },
      { head: '4', body: 'Where should API keys never appear?' },
    ],
  },
];


// Seed cards, one per day ending yesterday, so the site is never empty.
const day = (offset: number) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};
export const SEED: Card[] = RAW.map((c, i) => ({ ...c, publishOn: day(i - RAW.length) }));
