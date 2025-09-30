import { AppointmentData } from "@/routes/book-appointment/-steps.utils.ts";

function objectToXml(obj: any, indent = "  "): string {
    return Object.entries(obj)
        .map(([key, value]) => {
            if (typeof value === "object" && value !== null) {
                return `${indent}<${key}>\n${objectToXml(value, indent + "  ")}${indent}</${key}>`;
            } else {
                return `${indent}<${key}>${value}</${key}>`;
            }
        })
        .join("\n");
}

export function exportXml(data: AppointmentData) {
    const xmlData = `<?xml version="1.0" encoding="UTF-8"?>
        \n<appointment>
        \n${objectToXml(data, "  ")}
        \n</appointment>`;

    const blob = new Blob([xmlData], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "appointment.xml";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
