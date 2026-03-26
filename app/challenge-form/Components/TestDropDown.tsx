import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";


export default function TestDropDown () {


    return (
        <div className="flex gap-2">
                <button>
                    delete
                </button>
                <div className="flex gap-2">
                    <div>
                        <Label htmlFor="type" className="mb-3">Type</Label>
                        <Select>
                            <SelectTrigger name="type" id="type" className="w-full mb-4">
                                <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Types</SelectLabel>
                                    <SelectItem value="number">Number</SelectItem>
                                    <SelectItem value="string">String</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <Label htmlFor="value" className="mb-3">Value</Label>
                        <Input id="value" name="value" type="number" placeholder="0" />
                    </div>
                    <div>
                        <Label htmlFor="name" className="mb-3">Name</Label>
                        <Input id="name" name="name" type="text"></Input>
                    </div>
                    <div>
                        <Label htmlFor="output" className="mb-3">Output</Label>
                        <Input id="output" name="output" type="number" />
                    </div>
                    <div>
                        <Label htmlFor="weight" className="mb-3">Weight</Label>
                        <Input id="weight" name="weight" type="number" />
                    </div>
                </div>
            </div>
    );
};