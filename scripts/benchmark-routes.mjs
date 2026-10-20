import http from 'http';

const routes = ['/', '/services', '/works', '/pricing', '/contact', '/about', '/blog', '/process', '/faq'];

async function fetchRoute(route) {
  return new Promise((resolve) => {
    const start = Date.now();
    http.get(`http://localhost:3000${route}`, (res) => {
      res.on('data', () => {});
      res.on('end', () => {
        const duration = Date.now() - start;
        resolve({ route, status: res.statusCode, duration });
      });
    }).on('error', (err) => {
      resolve({ route, status: 'ERROR', error: err.message, duration: 0 });
    });
  });
}

async function run() {
  console.log('--- Initial (Cold) Route Fetch ---');
  for (const r of routes) {
    const res = await fetchRoute(r);
    console.log(`Route ${r.padEnd(12)} -> Status: ${res.status} in ${res.duration}ms`);
  }

  console.log('\n--- Repeat (Warm Cache) Route Fetch ---');
  for (const r of routes) {
    const res = await fetchRoute(r);
    console.log(`Route ${r.padEnd(12)} -> Status: ${res.status} in ${res.duration}ms`);
  }
}

run();
