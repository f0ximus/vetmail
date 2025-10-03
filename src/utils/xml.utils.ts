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

export function parseXmlToObject(xmlString: string): any {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, "application/xml");

    const xmlToObject = (node: Element): any => {
        const obj: any = {};
        node.childNodes.forEach(child => {
            if (child.nodeType === 1) { // Element node
                const childElement = child as Element;
                const childObject = xmlToObject(childElement);
                if (obj[childElement.tagName]) {
                    if (!Array.isArray(obj[childElement.tagName])) {
                        obj[childElement.tagName] = [obj[childElement.tagName]];
                    }
                    obj[childElement.tagName].push(childObject);
                } else {
                    obj[childElement.tagName] = childObject;
                }
            } else if (child.nodeType === 3 && child.nodeValue?.trim()) { // Text node
                obj["#text"] = child.nodeValue.trim();
            }
        });
        return Object.keys(obj).length === 1 && obj["#text"] ? obj["#text"] : obj;
    };

    return xmlToObject(xmlDoc.documentElement);
}
