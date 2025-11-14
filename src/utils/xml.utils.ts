import {SealedEnvelope} from "@/utils/crypto-hybrid.utils.ts";

export function jsonToXml(data: SealedEnvelope | any): string {
    function jsonToXmlRecursive(obj: any, indent = "  "): string {
        return Object.entries(obj)
            .map(([key, value]) => {
                if (typeof value === "object" && value !== null) {
                    return `${indent}<${key}>\n${jsonToXmlRecursive(value, indent + "  ")}${indent}</${key}>`;
                } else {
                    return `${indent}<${key}>${value}</${key}>`;
                }
            })
            .join("\n");
    }
    return `<?xml version="1.0" encoding="UTF-8"?>
        \n<xml>
        \n${jsonToXmlRecursive(data, "  ")}
        \n</xml>`;
}

export function xmlToJson(xmlString: string): any {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, "application/xml");

    const xmlToJsonRecursive = (node: Element): any => {
        const obj: any = {};
        node.childNodes.forEach(child => {
            if (child.nodeType === 1) { // Element node
                const childElement = child as Element;
                const childObject = xmlToJsonRecursive(childElement);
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

    return xmlToJsonRecursive(xmlDoc.documentElement);
}
