// Loads the reference data once. Every section reads it from here.
const load = async (path) => (await fetch(path)).json();

export const [data, places] = await Promise.all([load("data/data.json"), load("data/places.json")]);
export const claims = Object.fromEntries(data.claims.map((claim) => [claim.id, claim]));
export const tests = Object.fromEntries(data.tests.map((test) => [test.id, test]));
