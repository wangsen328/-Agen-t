export default async function handler(req, res) {
  const response = await fetch('https://api.coze.cn/open_api/v2/token', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer pat_97l9wz19QZvrN4k7d4rP2YAbHjt0RtqjjW6wUWftZJRUx5Xw5hQBFuOnyaaxjTWK',
      'Content-Type': 'application/json'
    }
  });

  const data = await response.json();

  res.status(200).json({
    token: data.access_token
  });
}