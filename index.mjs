export const handler = async (event) => {
  console.log("My event", JSON.parse(event.body))
  if(event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      body: JSON.stringify("Hello from Lambda GET API")
    }
  }

  console.log("My event", event.httpMethod)
  if(event.httpMethod === 'POST') {
    return {
      statusCode: 200,
      body: JSON.stringify('Hello from Lambda POST')
    }
  }

  if(event.httpMethod === 'PUT') {
    return {
      statusCode: 200,
      body: JSON.stringify("Hello from Lambda PUT")
    }
  }

  if(event.httpMethod === 'DELETE') {
    return {
      statusCode: 200,
      body: JSON.stringify("Hello from Lambda DELETE")
    }
  }
};
