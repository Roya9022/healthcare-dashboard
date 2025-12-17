export const fetchPatients = async () => {
  const username = 'coalition';
  const password = 'skills-test';

  const encoded = btoa(`${username}:${password}`);

  const res = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
    headers: {
      Authorization: `Basic ${encoded}`,
    },
  });

  const data = await res.json();
  return data;
};
