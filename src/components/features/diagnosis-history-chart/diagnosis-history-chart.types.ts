export interface VitalReadingTypes {
  value: number;
  levels: string;
}

export interface BloodPressureTypes {
  systolic: VitalReadingTypes;
  diastolic: VitalReadingTypes;
}

export interface DiagnosisHistoryItemTypes {
  month: string;
  year: number;
  blood_pressure: BloodPressureTypes;
  heart_rate: VitalReadingTypes;
  respiratory_rate: VitalReadingTypes;
  temperature: VitalReadingTypes;
}
