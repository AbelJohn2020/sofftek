import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';
const eb = new EventBridgeClient({});
const EventBusName = process.env.EVENT_BUS_NAME!;

export async function publishCompleted(appointmentId: string) {
  await eb.send(new PutEventsCommand({
    Entries: [{
      EventBusName,
      Source: 'appointments.country',
      DetailType: 'AppointmentStatus',
      Detail: JSON.stringify({ appointmentId, status: 'completed' })
    }]
  }));
}
