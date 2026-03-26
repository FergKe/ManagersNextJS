"use client"

import FormLeftSide from "./FormLeftSide";
import { useForm, FormProvider, SubmitHandler } from "react-hook-form";
import { challengeFormSchema } from "@/app/forms/ChallengeFormSchema";
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FormRightSide from "./FormRightSide";
import { createChallenge, updateChallenge } from "@/app/actions/challengeActions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type FormValues = z.infer<typeof challengeFormSchema>

export default function CreateChallengeForm ({ initialData }: { initialData?: any }) {
    const router = useRouter();
    const methods = useForm({
        resolver: zodResolver(challengeFormSchema) as any,
        defaultValues: initialData || {
            title: "",
            category: "",
            description: "",
            level:"easy",
            code: { functionName: "", codeString: ""},
            tests: []
        },
        mode: "onSubmit"
    });
    
    const onSubmit = async (values: any) => {
        const res = initialData?.id ? await updateChallenge(initialData.id, values) : await createChallenge(values);
        if (res.success) {
            toast.success(initialData?.id ? "Challenge updated successfully" : "Challenge created successfully");
            router.push("/");
        } else {
            toast.error(res.error || `Failed to ${initialData?.id ? "update" : "create"} challenge`);
        }
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div id="container" className="flex w-full ">
                    <FormLeftSide />
                    <FormRightSide />
                </div>
            </form>
        </FormProvider>
    );
};