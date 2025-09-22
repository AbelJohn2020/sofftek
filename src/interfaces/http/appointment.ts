import type { APIGatewayProxyHandlerV2 } from 'aws-lambda';
import { randomUUID } from 'crypto';
import { createSchema } from '../../domanin/validate';
import { createPending, listByInsured } from '../../infraestructure/aws/dynamoRepo';
import { publishAppointment } from '../../infraestructure/aws/snsPublisher';

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    if (event.requestContext.http.method === 'POST') {
      const body = JSON.parse(event.body || '{}');
      const parsed = createSchema.parse(body);

      const appointmentId = randomUUID();
      const now = new Date().toISOString();
      const requestId = Buffer.from(`${parsed.insuredId}|${parsed.scheduleId}|${parsed.countryISO}`).toString('base64');

      await createPending({
        appointmentId,
        insuredId: parsed.insuredId,
        scheduleId: parsed.scheduleId,
        countryISO: parsed.countryISO,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
        requestId
      });

      await publishAppointment({ appointmentId, ...parsed }, parsed.countryISO);

      return {
        statusCode: 202,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appointmentId, status: 'pending' })
      };
    }

    const insuredId = event.queryStringParameters?.insuredId;
    if (!insuredId) {
      return { statusCode: 400, body: JSON.stringify({ message: 'insuredId es requerido' }) };
    }
    const limit = event.queryStringParameters?.limit ? Number(event.queryStringParameters.limit) : 50;
    const nextToken = event.queryStringParameters?.nextToken;
    const res = await listByInsured(insuredId, limit, nextToken);
    return { statusCode: 200, body: JSON.stringify(res) };

  } catch (err: any) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Error', error: err.message }) };
  }
};
