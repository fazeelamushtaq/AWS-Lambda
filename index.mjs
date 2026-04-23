import mongoose from "mongoose"
mongoose.connect("mongodb://localhost:27017/lambda")

.then(() => console.log("Database Connected"))

.catch(() => console.log("Failed to connect with Database"))

export const handler = async (event) => {
  try {
    console.log("My event", JSON.parse(event.body))
    if(event.httpMethod === 'GET') {
      return {
        statusCode: 200,
        body: JSON.stringify("Hello from Lambda GET API")
      }
    }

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
    
  } catch (err) {
    return {
      statusCode: 200,
      body: JSON.stringify(err.message)
    }
  }
};
