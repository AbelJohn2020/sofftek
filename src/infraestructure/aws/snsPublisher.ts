import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const client = new SNSClient({ region: "us-east-1", endpoint: "http://localhost:4566" });

export async function publishAppointment(message: any, countryISO: string) {
  const TopicArn = process.env.SNS_TOPIC_ARN;
  if (!TopicArn) throw new Error("SNS_TOPIC_ARN no definido");

  await client.send(
    new PublishCommand({
      Message: JSON.stringify(message),
      TopicArn,
      MessageAttributes: {
        countryISO: {
          DataType: "String",
          StringValue: countryISO
        }
      }
    })
  );
}
