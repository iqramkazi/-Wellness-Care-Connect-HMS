/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function getDoctorDashboardStats() {
  try {
    const { userId } = await auth();
    const doctor = await db.doctor.findUnique({ where: { userID: userId! } });

    const [totalPatient, totalNurses, totalAppointment] = await Promise.all([
      db.patient.count(),
      db.staff.count({ where: { role: "Nurse" } }),
      db.appointment.count({ where: { doctorID: doctor?.id } }),
    ]);

    const appointmentCounts = {
      PENDING: await db.appointment.count({
        where: { doctorID: doctor?.id, status: "PENDING" },
      }),
      SCHEDULED: await db.appointment.count({
        where: { doctorID: doctor?.id, status: "SCHEDULED" },
      }),
      COMPLETED: await db.appointment.count({
        where: { doctorID: doctor?.id, status: "COMPLETED" },
      }),
      CANCELLED: await db.appointment.count({
        where: { doctorID: doctor?.id, status: "CANCELLED" },
      }),
    };

    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const monthlyAppointments = await db.appointment.findMany({
      where: { doctorID: doctor?.id, createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true, status: true },
    });

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const monthlyData = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
      const month = monthNames[d.getMonth()];
      const monthAppts = monthlyAppointments.filter(
        (a: any) =>
          a.createdAt.getMonth() === d.getMonth() &&
          a.createdAt.getFullYear() === d.getFullYear()
      );
      return {
        name: month,
        appointments: monthAppts.length,
        completed: monthAppts.filter((a: any) => a.status === "COMPLETED").length,
      };
    });

    const availableDoctors = await db.doctor.findMany({
      where: { status: "ACTIVE" },
      take: 5,
      select: {
        id: true,
        first_name: true,
        last_name: true,
        specialization: true,
        img: true,
        colorCode: true,
      },
    });

    const last5Records = await db.appointment.findMany({
      where: { doctorID: doctor?.id },
      include: { patient: true, doctor: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    return {
      totalPatient,
      totalNurses,
      totalAppointment,
      appointmentCounts,
      monthlyData,
      availableDoctors,
      last5Records,
    };
  } catch (error) {
    console.error("Error fetching doctor dashboard stats:", error);
    return {
      totalPatient: 0,
      totalNurses: 0,
      totalAppointment: 0,
      appointmentCounts: {
        PENDING: 0,
        SCHEDULED: 0,
        COMPLETED: 0,
        CANCELLED: 0,
      },
      monthlyData: [],
      availableDoctors: [],
      last5Records: [],
    };
  }
}

export async function getDoctorById(id: string) {
  const doctor = await db.doctor.findUnique({
    where: { userID: id },
    include: {
      appointments: {
        include: { patient: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
      ratings: {
        include: { patient: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  const avgRating = doctor?.ratings.length
    ? doctor.ratings.reduce((sum: number, r: any) => sum + r.rating, 0) /
      doctor.ratings.length
    : 0;

  return { doctor, avgRating };
}
