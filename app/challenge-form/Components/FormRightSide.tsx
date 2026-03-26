import FuncNamePlusCreate from "./FuncNamePlusCreate"
import DropDowns from "./DropDowns"
import CodeBox from "./CodeBox"
import TestComponent from "./TestComponent"
import { Label } from "@/components/ui/label"
import { FaPlus } from "react-icons/fa6"
import { useFieldArray, useFormContext } from "react-hook-form"


export default function FormRightSide () {
    const { control } = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "tests"
    });

    const addTests = (e: React.MouseEvent) => {
        e.preventDefault();
        append({ testType: "string", testName: "", testValue: 0, testOutput: 0, testWeight: 0 });
    }

    return (
        <div className="w-full px-4">
            <FuncNamePlusCreate />
            <DropDowns /> 
            <CodeBox />
            <div className="flex justify-between mb-4">
                <Label>Tests *</Label>

                <button onClick={addTests} className="h-8 px-2 rounded-sm bg-cla-primary text-white">
                    <FaPlus />
                </button>

            </div>
            {fields.map((field, index) => (
                <TestComponent key={field.id} index={index} remove={remove} />
            ))}
        </div>
    )
}