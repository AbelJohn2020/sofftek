import type domainType = require("./domain.type");

export class CreateInput {
  insuredId!: string;
  scheduleId!: number;
  countryISO!: domainType.CountryISO;
}

export class AppointmentItem {
  appointmentId!: string;
  insuredId!: string;
  scheduleId!: number;
  countryISO!: domainType.CountryISO;
  status!: domainType.Status;
  createdAt!: string;
  updatedAt!: string;
}