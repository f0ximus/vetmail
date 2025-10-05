import { b64uEncode, b64uDecode } from "./crypto-utils";
const AES = { name: "AES-GCM" as const, length: 256, ivBytes: 12 };

export async function generateRsaOaepKeyPair() {
    return crypto.subtle.generateKey(
        {
            name: "RSA-OAEP",
            modulusLength: 2048, // consider 3072 for higher margin
            publicExponent: new Uint8Array([0x01, 0x00, 0x01]),
            hash: "SHA-256",
        },
        true,
        ["wrapKey", "unwrapKey"]
    );
}

export type SealedEnvelope = {
    v: 1;
    enc: "AES-GCM";
    wrap: "RSA-OAEP";
    hash: "SHA-256";
    iv: string; // b64u
    ct: string; // b64u (GCM tag is embedded)
    ek: string; // b64u wrapped AES key (raw)
    // Optional: identify recipient pub key
    kid?: string; // base64url fingerprint
};

/** Encrypts JSON-serializable `data` for a single recipient public key. */
export async function sealForRecipient(
    data: unknown,
    recipientPublicKey: CryptoKey
): Promise<SealedEnvelope> {
    // 1) Create content key (AES-GCM) and random IV
    const aesKey = await crypto.subtle.generateKey(
        { name: AES.name, length: AES.length },
        true, // must be extractable for wrapKey('raw')
        ["encrypt", "decrypt"]
    );
    const iv = crypto.getRandomValues(new Uint8Array(AES.ivBytes));

    // 2) Encrypt payload
    const plaintext = new TextEncoder().encode(JSON.stringify(data));
    const ctBuf = await crypto.subtle.encrypt({ name: AES.name, iv }, aesKey, plaintext);

    // 3) Wrap (encrypt) the raw AES key with recipient's RSA-OAEP(SHA-256)
    const wrapped = await crypto.subtle.wrapKey("raw", aesKey, recipientPublicKey, {
        name: "RSA-OAEP",
    });

    return {
        v: 1,
        enc: "AES-GCM",
        wrap: "RSA-OAEP",
        hash: "SHA-256",
        iv: b64uEncode(iv.buffer),
        ct: b64uEncode(ctBuf),
        ek: b64uEncode(wrapped),
    };
}

/** Decrypts an envelope using recipient's RSA private key. */
export async function openWithPrivateKey(
    envelope: SealedEnvelope,
    recipientPrivateKey: CryptoKey
) {
    console.log("Opening envelope:", envelope);
    if (
        // envelope.v !== 1 ||
        envelope.enc !== "AES-GCM" ||
        envelope.wrap !== "RSA-OAEP" ||
        envelope.hash !== "SHA-256"
    ) {
        throw new Error("Unsupported envelope");
    }

    // 1) Unwrap AES key (raw) from ek
    const wrapped = b64uDecode(envelope.ek);
    const aesKey = await crypto.subtle.unwrapKey(
        "raw",
        wrapped,
        recipientPrivateKey,
        { name: "RSA-OAEP" },
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
    );

    // 2) Decrypt content
    const iv = new Uint8Array(b64uDecode(envelope.iv));
    const ct = b64uDecode(envelope.ct);
    const ptBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, aesKey, ct);
    const json = new TextDecoder().decode(ptBuf);
    return JSON.parse(json);
}
