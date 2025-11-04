const fs = require('fs').promises;
const EventEmitter = require('events');

const emitter = new EventEmitter();

// Step 1: Function to simulate delayed network fetch
async function fetchWeatherData() {
  console.log('Fetching weather data...');

  // Step 2: Simulate network delay using setTimeout inside a Promise
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Step 3: Read the local JSON file using fs.promises
  const data = await fs.readFile('./weather.json', 'utf-8');
  const weather = JSON.parse(data);

  // Step 4: Emit event after data is “fetched”
  emitter.emit('dataFetched', weather);
}

// Step 5: Listen for the emitted event
emitter.on('dataFetched', (weather) => {
  console.log('\n✅ Weather Data Received!');
  console.log(`City: ${weather.city}`);
  console.log(`Temperature: ${weather.temperature}°C`);
  console.log(`Condition: ${weather.condition}`);
});

// Step 6: Call the async function
fetchWeatherData();
