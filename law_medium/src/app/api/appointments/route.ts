import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const APPOINTMENTS_FILE = path.join(process.cwd(), "data", "appointments.json");

function ensureDataDir() {
  const dir = path.dirname(APPOINTMENTS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(APPOINTMENTS_FILE)) {
    fs.writeFileSync(APPOINTMENTS_FILE, "[]", "utf-8");
  }
}

function readAppointments(): Appointment[] {
  ensureDataDir();
  const raw = fs.readFileSync(APPOINTMENTS_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeAppointments(appointments: Appointment[]) {
  ensureDataDir();
  fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2), "utf-8");
}

interface Appointment {
  id: string;
  leadId?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  appointmentDate: string;
  appointmentTime: string;
  practiceArea: string;
  attorney?: string;
  notes?: string;
  status: "scheduled" | "reminded" | "completed" | "cancelled";
  reminderSent: boolean;
  createdAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const appointment: Appointment = {
      id: `apt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      leadId: body.leadId,
      clientName: body.clientName,
      clientEmail: body.clientEmail,
      clientPhone: body.clientPhone,
      appointmentDate: body.appointmentDate,
      appointmentTime: body.appointmentTime,
      practiceArea: body.practiceArea,
      attorney: body.attorney,
      notes: body.notes,
      status: "scheduled",
      reminderSent: false,
      createdAt: new Date().toISOString(),
    };

    const appointments = readAppointments();
    appointments.push(appointment);
    writeAppointments(appointments);

    return NextResponse.json({ success: true, appointment }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create appointment" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const appointments = readAppointments();
    return NextResponse.json({ appointments, total: appointments.length });
  } catch {
    return NextResponse.json({ error: "Failed to read appointments" }, { status: 500 });
  }
}

// PATCH - send reminders for upcoming appointments
export async function PATCH() {
  try {
    const appointments = readAppointments();
    const now = new Date();
    const remindersSent: string[] = [];

    const updated = appointments.map((apt) => {
      if (apt.status !== "scheduled" || apt.reminderSent) return apt;

      const aptDate = new Date(`${apt.appointmentDate}T${apt.appointmentTime}`);
      const hoursUntil = (aptDate.getTime() - now.getTime()) / (1000 * 60 * 60);

      // Send reminder 24 hours before appointment
      if (hoursUntil > 0 && hoursUntil <= 24) {
        // In production, send reminder email/SMS here:
        //
        // await sendReminderEmail(apt.clientEmail, {
        //   name: apt.clientName,
        //   date: apt.appointmentDate,
        //   time: apt.appointmentTime,
        //   attorney: apt.attorney,
        // });

        console.log(`Reminder sent for appointment ${apt.id}: ${apt.clientName} on ${apt.appointmentDate} at ${apt.appointmentTime}`);

        remindersSent.push(apt.id);
        return { ...apt, reminderSent: true, status: "reminded" as const };
      }

      return apt;
    });

    writeAppointments(updated);

    return NextResponse.json({
      success: true,
      remindersSent: remindersSent.length,
      ids: remindersSent,
    });
  } catch {
    return NextResponse.json({ error: "Failed to process reminders" }, { status: 500 });
  }
}
