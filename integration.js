import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1,
  iterations: 1,
};

const BASE_URL = 'https://reqres.in';

export default function () {
  // API Create
  let createPayload = JSON.stringify({
    name: 'morpheus',
    job: 'leader',
  });

  let createRes = http.post(`${BASE_URL}/api/users`, createPayload, {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  check(createRes, {
    'Create API status is 201': (res) => res.status === 201,
    'Create API response name matches request': (res) => JSON.parse(res.body).name == 'morpheus',
    'Create API response job matches request': (res) => JSON.parse(res.body).job == 'leader'
  });

  // API Update
  let updatePayload = JSON.stringify({
    name: 'morpheus',
    job: 'zion resident',
  });

  let updateRes = http.put(`${BASE_URL}/api/users/2`, updatePayload, {
    headers: {
      'Content-Type': 'application/json',
    },
  });

  check(updateRes, {
    'Update API status is 200': (res) => res.status === 200,
    'Update API response name matches request': (res) => JSON.parse(res.body).name === 'morpheus',
    'Update API response job matches request': (res) => JSON.parse(res.body).job === 'zion resident',
  });
}
