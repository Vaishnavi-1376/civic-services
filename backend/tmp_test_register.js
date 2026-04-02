const fetch = globalThis.fetch;
const body = {
  name: 'Test User Debug',
  email: `debug${Date.now()}@example.com`,
  password: 'Password123'
};

fetch('http://localhost:8080/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})
  .then(async res => {
    console.log('status', res.status);
    const text = await res.text();
    console.log('body:', text);
  })
  .catch(err => {
    console.error('error', err);
  });
