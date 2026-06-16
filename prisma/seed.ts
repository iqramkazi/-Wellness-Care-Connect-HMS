// @ts-nocheck
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const db = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Create Doctors
  const doctors = await Promise.all([
    db.doctor.create({
      data: {
        first_name: "Rajesh",
        last_name: "Sharma",
        specialization: "Cardiology",
        licenseNumber: "MH-CARD-2024-001",
        phone: "9876543210",
        email: "dr.rajesh@careconnect.com",
        department: "Cardiology",
        designation: "Senior Consultant",
        bio: "15+ years experience in cardiac care and interventional cardiology.",
        type: "FULL",
        status: "ACTIVE",
        userID: "doctor_rajesh_001",
        colorCode: "#ef4444",
      },
    }),
    db.doctor.create({
      data: {
        first_name: "Priya",
        last_name: "Patel",
        specialization: "Dermatology",
        licenseNumber: "MH-DERM-2024-002",
        phone: "9876543211",
        email: "dr.priya@careconnect.com",
        department: "Dermatology",
        designation: "Consultant",
        bio: "Specialist in skin disorders, cosmetic dermatology, and laser treatments.",
        type: "FULL",
        status: "ACTIVE",
        userID: "doctor_priya_002",
        colorCode: "#8b5cf6",
      },
    }),
    db.doctor.create({
      data: {
        first_name: "Amit",
        last_name: "Verma",
        specialization: "Orthopedics",
        licenseNumber: "MH-ORTH-2024-003",
        phone: "9876543212",
        email: "dr.amit@careconnect.com",
        department: "Orthopedics",
        designation: "HOD",
        bio: "Expert in joint replacement surgery and sports medicine.",
        type: "FULL",
        status: "ACTIVE",
        userID: "doctor_amit_003",
        colorCode: "#10b981",
      },
    }),
    db.doctor.create({
      data: {
        first_name: "Sneha",
        last_name: "Kulkarni",
        specialization: "Pediatrics",
        licenseNumber: "MH-PED-2024-004",
        phone: "9876543213",
        email: "dr.sneha@careconnect.com",
        department: "Pediatrics",
        designation: "Senior Consultant",
        bio: "Child healthcare specialist with focus on neonatal and adolescent care.",
        type: "FULL",
        status: "ACTIVE",
        userID: "doctor_sneha_004",
        colorCode: "#f59e0b",
      },
    }),
    db.doctor.create({
      data: {
        first_name: "Mohammed",
        last_name: "Khan",
        specialization: "General Medicine",
        licenseNumber: "MH-GEN-2024-005",
        phone: "9876543214",
        email: "dr.mohammed@careconnect.com",
        department: "General Medicine",
        designation: "Consultant",
        bio: "General physician with expertise in internal medicine and preventive healthcare.",
        type: "PART",
        status: "ACTIVE",
        userID: "doctor_mohammed_005",
        colorCode: "#3b82f6",
      },
    }),
  ]);

  console.log(`Created ${doctors.length} doctors`);

  // Create Staff
  const staff = await Promise.all([
    db.staff.create({
      data: {
        first_name: "Anita",
        last_name: "Deshmukh",
        role: "Nurse",
        phone: "9988776601",
        email: "anita.nurse@careconnect.com",
        department: "Cardiology",
        status: "ACTIVE",
        colorCode: "#ec4899",
      },
    }),
    db.staff.create({
      data: {
        first_name: "Suresh",
        last_name: "Jadhav",
        role: "Nurse",
        phone: "9988776602",
        email: "suresh.nurse@careconnect.com",
        department: "Orthopedics",
        status: "ACTIVE",
        colorCode: "#06b6d4",
      },
    }),
    db.staff.create({
      data: {
        first_name: "Meera",
        last_name: "Nair",
        role: "Lab Technician",
        phone: "9988776603",
        email: "meera.lab@careconnect.com",
        department: "Laboratory",
        status: "ACTIVE",
        colorCode: "#8b5cf6",
      },
    }),
    db.staff.create({
      data: {
        first_name: "Vikram",
        last_name: "Singh",
        role: "Receptionist",
        phone: "9988776604",
        email: "vikram.reception@careconnect.com",
        department: "Front Desk",
        status: "ACTIVE",
        colorCode: "#f59e0b",
      },
    }),
    db.staff.create({
      data: {
        first_name: "Fatima",
        last_name: "Sheikh",
        role: "Pharmacist",
        phone: "9988776605",
        email: "fatima.pharma@careconnect.com",
        department: "Pharmacy",
        status: "ACTIVE",
        colorCode: "#10b981",
      },
    }),
  ]);

  console.log(`Created ${staff.length} staff members`);

  // Get all patients from DB
  const patients = await db.patient.findMany();

  if (patients.length > 0) {
    const patient = patients[0];

    // Create Appointments
    const appointments = await Promise.all([
      db.appointment.create({
        data: {
          date: new Date("2026-03-25"),
          time: "10:00",
          status: "COMPLETED",
          type: "GENERAL",
          note: "Regular health checkup",
          patientID: patient.id,
          doctorID: doctors[4].id,
        },
      }),
      db.appointment.create({
        data: {
          date: new Date("2026-03-28"),
          time: "14:30",
          status: "COMPLETED",
          type: "SPECIALIST",
          note: "Skin rash consultation",
          patientID: patient.id,
          doctorID: doctors[1].id,
        },
      }),
      db.appointment.create({
        data: {
          date: new Date("2026-04-01"),
          time: "11:00",
          status: "SCHEDULED",
          type: "FOLLOW_UP",
          note: "Follow up for skin treatment",
          patientID: patient.id,
          doctorID: doctors[1].id,
        },
      }),
      db.appointment.create({
        data: {
          date: new Date("2026-04-05"),
          time: "09:30",
          status: "PENDING",
          type: "GENERAL",
          note: "Knee pain consultation",
          patientID: patient.id,
          doctorID: doctors[2].id,
        },
      }),
      db.appointment.create({
        data: {
          date: new Date("2026-04-10"),
          time: "16:00",
          status: "PENDING",
          type: "SPECIALIST",
          note: "Cardiac checkup",
          patientID: patient.id,
          doctorID: doctors[0].id,
        },
      }),
    ]);

    console.log(`Created ${appointments.length} appointments`);

    // Create Medical Records
    const records = await Promise.all([
      db.medicalRecord.create({
        data: {
          diagnosis: "Mild Hypertension",
          treatment: "Prescribed Amlodipine 5mg daily. Lifestyle changes advised.",
          notes: "Patient BP was 140/90. Advised low sodium diet and daily walking.",
          lab_test: "Complete Blood Count, Lipid Profile",
          lab_result: "CBC normal. Cholesterol slightly elevated at 220 mg/dL.",
          patientID: patient.id,
          doctorID: doctors[4].id,
          appointmentID: appointments[0].id,
        },
      }),
      db.medicalRecord.create({
        data: {
          diagnosis: "Contact Dermatitis",
          treatment: "Topical corticosteroid cream. Avoid allergen contact.",
          notes: "Rash on forearms, likely due to new detergent. Patch test recommended.",
          lab_test: "Skin Patch Test",
          lab_result: "Positive reaction to fragrance mix.",
          patientID: patient.id,
          doctorID: doctors[1].id,
          appointmentID: appointments[1].id,
        },
      }),
    ]);

    console.log(`Created ${records.length} medical records`);

    // Create Vital Signs
    await Promise.all([
      db.vitalSigns.create({
        data: {
          blood_pressure: "140/90",
          heart_rate: "78 bpm",
          temperature: "98.4°F",
          weight: "72 kg",
          height: "170 cm",
          respiratory_rate: "16/min",
          oxygen_saturation: "98%",
          patientID: patient.id,
          medicalRecordID: records[0].id,
        },
      }),
      db.vitalSigns.create({
        data: {
          blood_pressure: "130/85",
          heart_rate: "72 bpm",
          temperature: "98.6°F",
          weight: "72 kg",
          height: "170 cm",
          respiratory_rate: "15/min",
          oxygen_saturation: "99%",
          patientID: patient.id,
          medicalRecordID: records[1].id,
        },
      }),
    ]);

    console.log("Created vital signs");

    // Create Prescriptions
    await Promise.all([
      db.prescription.create({
        data: {
          medicationList: "1. Amlodipine 5mg - Once daily morning\n2. Atorvastatin 10mg - Once daily night",
          dosage: "As prescribed",
          duration: "30 days",
          notes: "Review after 1 month. Monitor BP weekly.",
          patientID: patient.id,
          doctorID: doctors[4].id,
          appointmentID: appointments[0].id,
        },
      }),
      db.prescription.create({
        data: {
          medicationList: "1. Betamethasone cream 0.1% - Apply twice daily\n2. Cetirizine 10mg - Once daily",
          dosage: "As prescribed",
          duration: "14 days",
          notes: "Avoid contact with irritants. Use fragrance-free products.",
          patientID: patient.id,
          doctorID: doctors[1].id,
          appointmentID: appointments[1].id,
        },
      }),
    ]);

    console.log("Created prescriptions");

    // Create Payments
    await Promise.all([
      db.payment.create({
        data: {
          amount: 500,
          method: "UPI",
          status: "SUCCESS",
          patientID: patient.id,
          appointmentID: appointments[0].id,
        },
      }),
      db.payment.create({
        data: {
          amount: 800,
          method: "CARD",
          status: "SUCCESS",
          patientID: patient.id,
          appointmentID: appointments[1].id,
        },
      }),
    ]);

    console.log("Created payments");

    // Create Bills
    await Promise.all([
      db.patientBill.create({
        data: {
          items: [
            { description: "General Consultation", amount: 400 },
            { description: "Blood Test (CBC + Lipid)", amount: 600 },
          ],
          total: 1000,
          discount: 100,
          tax: 50,
          grandTotal: 950,
          status: "PAID",
          patientID: patient.id,
          appointmentID: appointments[0].id,
        },
      }),
      db.patientBill.create({
        data: {
          items: [
            { description: "Dermatology Consultation", amount: 600 },
            { description: "Skin Patch Test", amount: 400 },
            { description: "Medication", amount: 200 },
          ],
          total: 1200,
          discount: 0,
          tax: 60,
          grandTotal: 1260,
          status: "PAID",
          patientID: patient.id,
          appointmentID: appointments[1].id,
        },
      }),
    ]);

    console.log("Created bills");

    // Create Ratings
    await Promise.all([
      db.rating.create({
        data: {
          rating: 5,
          comment: "Dr. Mohammed is very thorough and caring. Excellent experience!",
          patientID: patient.id,
          doctorID: doctors[4].id,
        },
      }),
      db.rating.create({
        data: {
          rating: 4,
          comment: "Dr. Priya diagnosed my skin issue quickly. Very knowledgeable.",
          patientID: patient.id,
          doctorID: doctors[1].id,
        },
      }),
    ]);

    console.log("Created ratings");
  } else {
    console.log("No patients found - skipping appointments and records.");
  }

  console.log("\nSeed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
