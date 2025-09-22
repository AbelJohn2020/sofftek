import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, UpdateCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import type { AppointmentItem } from "../../domanin/dto/domain.dto";

const client = new DynamoDBClient({
  region: "us-east-1",
  endpoint: "http://localhost:4566",
});

const ddb = DynamoDBDocumentClient.from(client);
const TableName = process.env.DDB_TABLE!;

export async function createPending(item: AppointmentItem & { requestId: string }) {
  await ddb.send(
    new PutCommand({
      TableName,
      Item: item,
      ConditionExpression: 'attribute_not_exists(appointmentId) AND attribute_not_exists(requestId)'
    })
  );
}

export async function markCompleted(appointmentId: string) {
  await ddb.send(
    new UpdateCommand({
      TableName,
      Key: { appointmentId },
      UpdateExpression: 'SET #s = :completed, updatedAt = :now',
      ExpressionAttributeNames: { '#s': 'status' },
      ExpressionAttributeValues: {
        ':completed': 'completed',
        ':now': new Date().toISOString()
      }
    })
  );
}

export async function listByInsured(insuredId: string, limit = 50, nextToken?: string) {
  const params: any = {
    TableName,
    IndexName: 'GSI1',
    KeyConditionExpression: 'insuredId = :iid',
    ExpressionAttributeValues: { ':iid': insuredId },
    Limit: limit
  };

  if (nextToken) {
    params.ExclusiveStartKey = JSON.parse(Buffer.from(nextToken, 'base64').toString());
  }

  const res = await ddb.send(new QueryCommand(params));

  return {
    items: res.Items ?? [],
    nextToken: res.LastEvaluatedKey
      ? Buffer.from(JSON.stringify(res.LastEvaluatedKey)).toString('base64')
      : undefined
  };
}
