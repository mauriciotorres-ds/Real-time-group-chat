import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({});

export const handler = async (event) => {
  const connectionId = event.requestContext.connectionId;
  const tableName = "ChatConnections";

  // DATA SCIENCE TIP: Set a TTL (Time To Live) 
  // We calculate 'now + 2 hours' in Epoch seconds.
  const twoHoursFromNow = Math.floor(Date.now() / 1000) + (2 * 60 * 60);

  const input = {
    TableName: tableName,
    Item: {
      connectionId: { S: connectionId },
      ttl: { N: twoHoursFromNow.toString() }
    },
  };

  try {
    await client.send(new PutItemCommand(input));
    return { statusCode: 200, body: "Connected." };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: "Failed to connect: " + JSON.stringify(err) };
  }
};