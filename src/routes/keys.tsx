import {createFileRoute} from '@tanstack/react-router'
import {Form} from "@/components/ui/form.tsx";
import {type CatComplementaryData, catComplementaryDataSchema} from "@/routes/book-appointment/-steps.utils.ts";
import {Button} from "@/components/ui/button.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Card, CardContent, CardFooter} from "@/components/ui/card.tsx";
import {makeAndDownloadKeypair} from "@/utils/crypto-utils.ts";

function FormExportAppointment() {
    const form = useForm<CatComplementaryData>({
        defaultValues: {},
        resolver: zodResolver(catComplementaryDataSchema),
    })

    const onSubmit = async () => {
        await makeAndDownloadKeypair();
    };

    return (

        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col items-center justify-center mb-12">
                <h1 className="text-4xl font-bold text-center text-primary">Manage your crypto keys</h1>
                <p className="mt-4 text-xl text-gray-600 text-center max-w-2xl">Generate your secure keys</p>
            </div>

            <div className="flex justify-center">
                <Card className="min-w-xl justify-center max-w-2xl text-center">
                    <CardContent className={"grid gap-4 justify-center"}>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="flex flex-col gap-8 mt-4 justify-center">
                                    <Button testId="submit" type="submit" data-testid="next" onClick={onSubmit}>
                                        Download a new keypair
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

export const Route = createFileRoute('/keys')({
    component: FormExportAppointment,
})
