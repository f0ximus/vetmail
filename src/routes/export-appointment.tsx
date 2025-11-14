import {createFileRoute} from '@tanstack/react-router'
import {FormFileUpload} from "@/components/molecules/form-file-upload.tsx";
import {Form} from "@/components/ui/form.tsx";
import {documentAccept, documentFileSchema} from "@/components/molecules/form-file-upload.utils.ts";
import {type CatComplementaryData, catComplementaryDataSchema} from "@/routes/book-appointment/-steps.utils.ts";
import {Button} from "@/components/ui/button.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Card, CardContent, CardFooter} from "@/components/ui/card.tsx";
import {jsonToXml} from '@/utils/xml.utils';
import { useBookAppointmentStore } from '@/routes/book-appointment/-steps.store';
import {importPublicKeySpkiPem} from "@/utils/crypto-utils.ts";
import {sealForRecipient} from "@/utils/crypto-hybrid.utils.ts";
import {downloadDataAsFile} from "@/utils/file.utils.ts";

function FormExportAppointment() {
    const { data } = useBookAppointmentStore();
    const form = useForm<CatComplementaryData>({
        defaultValues: {},
        resolver: zodResolver(catComplementaryDataSchema),
    })

    const onSubmit = async () => {
        const publicKeyFile = form.getValues("publicKey") as unknown as File;
        const recipientPubPem = await (publicKeyFile ? publicKeyFile.text() : Promise.resolve(''));
        let xmlData = "";
        let fileName = "appointment.xml";
        console.log({data});

        try {
            if (!recipientPubPem.trim()) {
                console.warn("Invalid recipient's PUBLIC key (PEM), exporting unencrypted");
                xmlData = jsonToXml(data);
            }else{
                console.log("Encrypting data using pub PEM: ", recipientPubPem);
                const pubKey = await importPublicKeySpkiPem(recipientPubPem);
                const envelope = await sealForRecipient(data, pubKey);
                xmlData = jsonToXml(envelope);
                fileName = "appointment.enc.xml";
            }
        } catch (e) {
            console.error(e);
            alert("Encryption failed: " + (e as Error).message);
        }
        downloadDataAsFile(xmlData, fileName, "application/xml");
    };

    return (

        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col items-center justify-center mb-12">
                <h1 className="text-4xl font-bold text-center text-primary">Export your vet history</h1>
                <p className="mt-4 text-xl text-gray-600 text-center max-w-2xl">Get an archive of your appointments history</p>
            </div>

            <div className="flex justify-center">
                <Card className="min-w-xl justify-center max-w-2xl text-center">
                    <CardContent className={"grid gap-4 justify-center"}>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="flex flex-col gap-8 mt-4 justify-center">

                                    <FormFileUpload
                                        accept={documentAccept}
                                        name="publicKey"
                                        testId="file-upload-publickey"
                                        isRequired={false}
                                        form={form}
                                        label="Upload your recipient's public key"
                                        schema={documentFileSchema}
                                    />

                                    <Button testId="submit" type="submit" data-testid="next" onClick={onSubmit}>
                                        Export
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

export const Route = createFileRoute('/export-appointment')({
    component: FormExportAppointment,
})

