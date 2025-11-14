import {generateRsaOaepKeyPair} from "@/utils/crypto-hybrid.utils.ts";

export const toU8 = (s: string) => new TextEncoder().encode(s);
export const fromU8 = (b: ArrayBuffer | Uint8Array) =>
    new TextDecoder().decode(b instanceof Uint8Array ? b : new Uint8Array(b));

// --- base64url (for compact JSON fields) ---
export function b64uEncode(buf: ArrayBuffer): string {
    const bin = String.fromCharCode(...new Uint8Array(buf));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function b64uDecode(s: string): ArrayBuffer {
    const pad = s.length % 4 ? "=".repeat(4 - (s.length % 4)) : "";
    const b64 = (s + pad).replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
}

// --- PEM helpers (standard base64, not url-safe) ---
function ab2b64(buf: ArrayBuffer): string {
    const bytes = new Uint8Array(buf);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
}
function b642ab(b64: string): ArrayBuffer {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
}
function wrap64(s: string) {
    return s.replace(/(.{64})/g, "$1\n");
}
function stripPem(pem: string) {
    return pem.replace(/-----(BEGIN|END) [^-]+-----/g, "").replace(/\s+/g, "");
}

// Export/import RSA keys as PEM (SPKI public, PKCS#8 private)
export async function exportPublicKeySpkiPem(key: CryptoKey) {
    const spki = await crypto.subtle.exportKey("spki", key);
    const b64 = ab2b64(spki);
    return `-----BEGIN PUBLIC KEY-----\n${wrap64(b64)}\n-----END PUBLIC KEY-----`;
}
export async function exportPrivateKeyPkcs8Pem(key: CryptoKey) {
    const pkcs8 = await crypto.subtle.exportKey("pkcs8", key);
    const b64 = ab2b64(pkcs8);
    return `-----BEGIN PRIVATE KEY-----\n${wrap64(b64)}\n-----END PRIVATE KEY-----`;
}
export async function importPublicKeySpkiPem(pem: string) {
    const der = b642ab(stripPem(pem));
    return crypto.subtle.importKey(
        "spki",
        der,
        { name: "RSA-OAEP", hash: "SHA-256" },
        false,
        ["wrapKey"] // we’ll use wrapKey to encrypt the AES key
    );
}
export async function importPrivateKeyPkcs8Pem(pem: string) {
    const der = b642ab(stripPem(pem));
    return crypto.subtle.importKey(
        "pkcs8",
        der,
        { name: "RSA-OAEP", hash: "SHA-256" },
        false,
        ["unwrapKey"] // we’ll use unwrapKey to decrypt the AES key
    );
}

// Optional: fingerprint a public key (kid) = SHA-256(SPKI DER) base64url
export async function fingerprintPublicKeySpkiPem(pem: string) {
    const der = b642ab(stripPem(pem));
    const dig = await crypto.subtle.digest("SHA-256", der);
    return b64uEncode(dig);
}

export async function makeAndDownloadKeypair() {
    const kp = await generateRsaOaepKeyPair();
    const pubPem = await exportPublicKeySpkiPem(kp.publicKey);
    const privPem = await exportPrivateKeyPkcs8Pem(kp.privateKey);

    console.log("Public Key PEM:\n", pubPem);
    console.log("Private Key PEM:\n", privPem);

    // Helper function to trigger file download
    const downloadFile = (filename: string, content: string) => {
        const blob = new Blob([content], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Trigger downloads for public and private keys
    downloadFile("public_key.pem", pubPem);
    downloadFile("private_key.pem", privPem);
}

