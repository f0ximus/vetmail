import {createFileRoute, useNavigate} from '@tanstack/react-router'
import {FormFileUpload} from "@/components/molecules/form-file-upload.tsx";
import {Form} from "@/components/ui/form.tsx";
import {documentAccept, documentFileSchema} from "@/components/molecules/form-file-upload.utils.ts";
import {
    AppointmentData,
    type CatComplementaryData,
    catComplementaryDataSchema
} from "@/routes/book-appointment/-steps.utils.ts";
import {Button} from "@/components/ui/button.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Card, CardContent, CardFooter} from "@/components/ui/card.tsx";
import {xmlToJson} from '@/utils/xml.utils';
import { useBookAppointmentStore } from '@/routes/book-appointment/-steps.store';
import {importPrivateKeyPkcs8Pem} from "@/utils/crypto-utils.ts";
import {openWithPrivateKey, SealedEnvelope} from "@/utils/crypto-hybrid.utils.ts";

function FormImportAppointment() {
    const navigate = useNavigate()

    const form = useForm<CatComplementaryData>({
        defaultValues: {},
        resolver: zodResolver(catComplementaryDataSchema),
    })

    const { setDataFromJson } = useBookAppointmentStore();

    const onSubmit = async () => {
        console.log('Form submitted');
        const payloadFile = form.getValues("payloadfile") as unknown as File;
        const payloadAsXml = await (payloadFile ? payloadFile.text() : Promise.resolve(''));
        const payloadAsJson = xmlToJson(payloadAsXml);
        let appointmentData: AppointmentData = {} as AppointmentData;

        const privateKeyFile = form.getValues("privateKey") as unknown as File;
        const privateKeyPem = await (privateKeyFile ? privateKeyFile.text() : Promise.resolve(''));

        try {
            if (!privateKeyPem.trim()) {
                console.warn("Invalid PRIVATE key (PEM), importing unencrypted");
                console.log("JSON payload (Cleartext):\n" + JSON.stringify(payloadAsJson, null, 2));
                appointmentData = payloadAsJson as AppointmentData;
            }else{
                console.log("Decrypting data using private PEM: ", privateKeyPem);
                const envelope = payloadAsJson as SealedEnvelope;
                const privKey = await importPrivateKeyPkcs8Pem(privateKeyPem);
                const decryptedPayloadAsJson = await openWithPrivateKey(envelope, privKey);
                console.log("JSON payload (Decrypted):\n" + JSON.stringify(decryptedPayloadAsJson, null, 2));
                appointmentData = decryptedPayloadAsJson as AppointmentData;
            }
        } catch (e) {
            console.error(e);
            alert("Decryption failed: " + (e as Error).message);
        }
        setDataFromJson(appointmentData);
        await navigate({ to: '/book-appointment/step-1' })
    };

    return (

        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col items-center justify-center mb-12">
                <h1 className="text-4xl font-bold text-center text-primary">Import your vet history</h1>
                <p className="mt-4 text-xl text-gray-600 text-center max-w-2xl">Retrieve and edit your appointments history</p>
            </div>

            <div className="flex justify-center">
                <Card className="min-w-xl justify-center max-w-2xl text-center">
                    <CardContent className={"grid gap-4 justify-center"}>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="flex flex-col gap-8 mt-4 justify-center">

                                    <FormFileUpload
                                        accept={documentAccept}
                                        name="payloadfile"
                                        testId="file-upload-xml"
                                        isRequired={false}
                                        form={form}
                                        label="Upload your XML vet file"
                                        schema={documentFileSchema}
                                    />

                                    <FormFileUpload
                                        accept={documentAccept}
                                        name="privateKey"
                                        testId="file-upload-privatekey"
                                        isRequired={false}
                                        form={form}
                                        label="Upload your private key"
                                        schema={documentFileSchema}
                                    />

                                    <Button testId="submit" type="submit" data-testid="next" onClick={onSubmit}>
                                        Import
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                    <CardFooter />
                </Card>
            </div>

            <div className="mt-16 text-center text-gray-500">
                <p>Need assistance? Contact our clinic at (555) 123-4567</p>
            </div>
        </div>
    )
}

export const Route = createFileRoute('/import-appointment')({
    component: FormImportAppointment,
})

