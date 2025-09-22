import mysql from 'mysql2/promise';

function resolveUrl(countryISO: 'PE'|'CL') {
  const url = countryISO === 'PE' ? process.env.MYSQL_PE_URL! : process.env.MYSQL_CL_URL!;
  return url;
}

export async function insertAppointmentMySQL(a: {
  appointmentId: string; insuredId: string; scheduleId: number; countryISO: 'PE'|'CL';
}) {
  const url = resolveUrl(a.countryISO);
  const conn = await mysql.createConnection(url);
  try {
    await conn.execute(
      `INSERT INTO appointments (appointment_id, insured_id, schedule_id, country_iso, status)
       VALUES (?, ?, ?, ?, 'completed')
       ON DUPLICATE KEY UPDATE appointment_id = appointment_id`,
      [a.appointmentId, a.insuredId, a.scheduleId, a.countryISO]
    );
  } finally {
    await conn.end();
  }
}
