import type { SQSHandler } from 'aws-lambda';
import { markCompleted } from '../../infraestructure/aws/dynamoRepo';

export const handler: SQSHandler = async (event) => {
  for (const rec of event.Records) {
    const body = JSON.parse(rec.body);
    const detail = typeof body.Detail === 'string' ? JSON.parse(body.Detail) : body.detail || body.Detail;
    const appointmentId = detail.appointmentId || detail?.appointmentId;
    if (appointmentId) await markCompleted(appointmentId);
  }
};
