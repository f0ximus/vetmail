import {createFileRoute} from '@tanstack/react-router'
import {FormFileUpload} from "@/components/molecules/form-file-upload.tsx";
import {Form} from "@/components/ui/form.tsx";
import {documentAccept, documentFileSchema} from "@/components/molecules/form-file-upload.utils.ts";
import {type CatComplementaryData, catComplementaryDataSchema} from "@/routes/book-appointment/-steps.utils.ts";
import {Button} from "@/components/ui/button.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Card, CardContent, CardFooter} from "@/components/ui/card.tsx";

function DataImportForm() {

    const form = useForm<CatComplementaryData>({
        defaultValues: {},
        resolver: zodResolver(catComplementaryDataSchema),
    })

    const onSubmit = () => {
        // navigate({ to: '/book-appointment/step-3' })
        console.log('Form submitted');
    }

    return (

        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col items-center justify-center mb-12">
                <h1 className="text-4xl font-bold text-center text-primary">Import your vet history</h1>
                <p className="mt-4 text-xl text-gray-600 text-center max-w-2xl">Retrieve and edit your appointments history</p>
            </div>

            <div className="flex justify-center">
                <Card className="w-lg justify-center max-w-2xl text-center">
                    <CardContent className={"grid gap-4 justify-center"}>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="flex flex-col gap-8 mt-4 justify-center">
                                    <FormFileUpload accept={documentAccept}
                                                    name="file"
                                                    testId="file"
                                                    isRequired={false}
                                                    form={form}
                                                    label="Upload your XML vet file"
                                                    schema={documentFileSchema}/>

                                    <Button testId="submit" type="submit" data-testid="next">
                                        Import and continue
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
    component: DataImportForm,
})
