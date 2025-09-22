import type { SQSHandler } from 'aws-lambda';
import { insertAppointmentMySQL } from '../../infraestructure/db/mysqlRepo';
import { publishCompleted } from '../../infraestructure/aws/ebPublisher';

export const handler: SQSHandler = async (event) => {
  for (const rec of event.Records) {
    const msg = JSON.parse(rec.body);
    const payload = typeof msg.Message === 'string' ? JSON.parse(msg.Message) : msg;
    const { appointmentId, insuredId, scheduleId } = payload;
    await insertAppointmentMySQL({ appointmentId, insuredId, scheduleId, countryISO: 'CL' });
    await publishCompleted(appointmentId);
  }
};
