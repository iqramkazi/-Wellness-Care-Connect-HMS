/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { db } from "@/lib/prisma";

export async function getAdminDashboardStats() {
  try {
    const [totalPatient, totalDoctors, totalAppointments, appointments] =
      await Promise.all([
        db.patient.count(),
        db.doctor.count(),
        db.appointment.count(),
        db.appointment.findMany({
          include: { patient: true, doctor: true },
          orderBy: { createdAt: "desc" },
          take: 5,
        }),
      ]);

    const appointmentCounts = {
      PENDING: await db.appointment.count({ where: { status: "PENDING" } }),
      SCHEDULED: await db.appointment.count({
        where: { status: "SCHEDULED" },
      }),
      COMPLETED: await db.appointment.count({
        where: { status: "COMPLETED" },
      }),
      CANCELLED: await db.appointment.count({
        where: { status: "CANCELLED" },
      }),
    };

    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const monthlyAppointments = await db.appointment.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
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

    return {
      totalPatient,
      totalDoctors,
      totalAppointments,
      appointmentCounts,
      monthlyData,
      availableDoctors,
      last5Records: appointments,
    };
  } catch (error) {
    console.error("Error fetching admin dashboard stats:", error);
    return {
      totalPatient: 0,
      totalDoctors: 0,
      totalAppointments: 0,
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

export async function getAllPatients(page = 1, limit = 10, search = "") {
  const where = search
    ? {
        OR: [
          {
            first_name: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            last_name: { contains: search, mode: "insensitive" as const },
          },
          { email: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [patients, total] = await Promise.all([
    db.patient.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { id: "desc" },
    }),
    db.patient.count({ where }),
  ]);

  return { patients, total, totalPages: Math.ceil(total / limit) };
}

export async function getAllDoctors(page = 1, limit = 10, search = "") {
  const where = search
    ? {
        OR: [
          {
            first_name: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            last_name: { contains: search, mode: "insensitive" as const },
          },
          {
            specialization: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
        ],
      }
    : {};

  const [doctors, total] = await Promise.all([
    db.doctor.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { id: "desc" },
    }),
    db.doctor.count({ where }),
  ]);

  return { doctors, total, totalPages: Math.ceil(total / limit) };
}

export async function getAllStaff(page = 1, limit = 10, search = "") {
  const where = search
    ? {
        OR: [
          {
            first_name: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            last_name: { contains: search, mode: "insensitive" as const },
          },
        ],
      }
    : {};

  const [staff, total] = await Promise.all([
    db.staff.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { id: "desc" },
    }),
    db.staff.count({ where }),
  ]);

  return { staff, total, totalPages: Math.ceil(total / limit) };
}

export async function getAllAppointments(page = 1, limit = 10) {
  const [appointments, total] = await Promise.all([
    db.appointment.findMany({
      include: { patient: true, doctor: true },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    db.appointment.count(),
  ]);

  return { appointments, total, totalPages: Math.ceil(total / limit) };
}
