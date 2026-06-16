"use server";

import { db } from "@/lib/prisma";

export async function getPatientFullDataById(id: string) {
  try {
    const patient = await db.patient.findUnique({
      where: { userID: id },
      include: {
        appointments: {
          include: { doctor: true },
          orderBy: { createdAt: "desc" },
        },
        medicalRecords: {
          include: { doctor: true },
          orderBy: { createdAt: "desc" },
        },
        prescriptions: {
          include: { doctor: true },
          orderBy: { dateIssued: "desc" },
        },
        payments: {
          orderBy: { createdAt: "desc" },
        },
        ratings: true,
        vitalSigns: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
        bills: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!patient) return { data: null };

    const totalAppointments = patient.appointments.length;
    const lastVisit =
      patient.appointments.length > 0 ? patient.appointments[0].date : null;

    return {
      data: {
        ...patient,
        totalAppointments,
        lastVisit,
      },
    };
  } catch (error) {
    console.error("Error fetching patient data:", error);
    return { data: null };
  }
}

export async function getPatientMedicalHistory(patientId: string) {
  const records = await db.medicalRecord.findMany({
    where: { patient: { userID: patientId } },
    include: {
      doctor: true,
      appointment: true,
      vitalSigns: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return records;
}

export async function getPatientAppointments(patientId: string) {
  const appointments = await db.appointment.findMany({
    where: { patient: { userID: patientId } },
    include: { doctor: true },
    orderBy: { date: "desc" },
  });

  return appointments;
}
