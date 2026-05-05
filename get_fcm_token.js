const { JWT } = require('google-auth-library');

// Ye values aapke diye huye Service Account JSON se hain
const serviceAccount = {
  "client_email": "firebase-adminsdk-fbsvc@hdfc-nitin-sree-apcd006.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDF1ePUBmJbHAvy\nFnqnWvDnpynhGKVrX6MiMAgVTmuiXBsilMQjcUsoUQlqZqz7bPU79C5YHPD0otwV\n5FYuilvqR0DTIj5y3Hm8AEj64YkNdfj3kUHFbV5eZl32iX4TGnFCFm4euvoGShB3\ndKBDQVNNPVBnh8uk7A5phXuHIEtm9OSINu1PWGL0X29ufvDIwc/6IdvSIHqPx1w+\nybYNsA2jBP5RH5L2S1J8p0tLNHmJBJJJY61EXZNzvjkKxKxSHy+Vg2+BN11ddkCQ\nol7YtAg0KQieLC+LH2Gnjwc2S0GtFb8qWZAdIHVHzoxX3eRFuAP6/1KPJaW/z4oe\nLRASznx/AgMBAAECggEADqP/kkdOrBNtRuMm/I+cWGhkjwX15/ZR6kvHrVv6Vy+d\nyndb9IuD1l345mjm0EyF8YPmkhrCMjiDNROK1TLkDnhrcbSNDo8Ga0VSIU7jh519\naUTUqzmmzDGjLoWKUPuZ+hwS1i9cJW8BvPVijtecxJCPDLpd9byKbIC2XY+kROAl\nTDmdwjKkXECxnn1uEH0cO76o5KwvKtE86Dc3nVVk4HaZCQMUmHkt/87tL9fXs6Sc\n3kNPdmcGOh8aWw9Jl+KBmbUWvbMi3Uwc0MOUCNg2uGjpoP3vs+04SpwYeaSRn3Cy\naa18k2hqJxnt85MtqxrCoydWlv1hQald5nR6dHzcQQKBgQDx1uBDf5k8L2fJyVue\nZIG1pwatyYU/F1fngcjBQuFjN507Nsh7BK1Zg5FImhhy1jwpNNMd2f0h/0eHlJDq\nWLv3V8FNsw8YXv0xnHjVaGbOTUUlXzSkaSM2+Tly2qt+8tP/wHAxjIoOZY7w/zUo\nnlAzr9G2z+Xjc54qCHo+rMqY8QKBgQDRa2epFRVDwMtr1mHk0T02415/dgXCA/k8\nSe3biFo21Mn3Rgnx25DAcUcm91zeSxl1fbMzYFJ5oPFWPkU/U25U1rBEfscDM/Gc\nJ/mROnMKyT7HYZ2rVoI5rjVTBpZnaWAopO3KMiiHopZTzE0JBQVVUAkYgoy0TsyU\n+7WDwXjsbwKBgQDKBO+OMxb0eb0/iR8pr1fTQNWJcyAF1iAuWfIzzwSsdxa3Ekpi\nyUNt1UQV2/O0alYTLfd1plWYgsFj9q0ftkQ+mGX33C4t85uaR9WAoBfRGic60s8M\n0G8ESyi8UwKTp5GEwWJ3Yakp4ZiIpQfpCGaC5spO5lhpqnljL3W+yWTsYQKBgCKQ\nqLZmrXDWZHzzEItU4daqZpGBKGgigcOqrCC8+67rJj6zB7cst1KcH9NVprVmDdiv\nm6FSN6qtnsfOVV2jZqWIHeXgSvbDXxCYJIAM9qoEF2GPQhfimnHsyA5hGvgMk3uB\n5WGnL7tbYZaJNPnVI1E2eZnbCmBEVU4N0aLijxPvAoGAbz5+5Nxs7bdXZrNA+gCR\nl0yj5p6LVKORn9f5C/f9+6gDlt3fLQRFQrcJWphWPX5OLHGyvEdc8rE//uEUiSTf\nZ85FDRhFRAR40dMjnlvH5LgtrGVztiuF9qUXYxnjxhFuqCoJQoiN3lw4hSitAigO\nQw2amFafWyqaBEUbM+z1ix4=\n-----END PRIVATE KEY-----\n",
  };

async function getAccessToken() {
  const client = new JWT({
    email: serviceAccount.client_email,
    key: serviceAccount.private_key,
    scopes: ['https://www.googleapis.com/auth/firebase.messaging'],
  });

  try {
    const tokens = await client.authorize();
    console.log('\n--- AAPKA NAYA FCM ACCESS TOKEN ---');
    console.log(tokens.access_token);
    console.log('------------------------------------\n');
    console.log('Is token ko copy karein aur script.js mein FCM_ACCESS_TOKEN ki jagah paste karein.');
    console.log('Yaad rahe: Ye token 1 ghante baad expire ho jayega.');
  } catch (error) {
    console.error('Error fetching access token:', error);
  }
}

getAccessToken();