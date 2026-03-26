"use client"

import { ChallengeType } from "@/app/types/types";
import Link from "next/link";
import { BsFillPencilFill, BsTrashFill } from "react-icons/bs";
import { deleteChallenge } from "@/app/actions/challengeActions";
import { toast } from "sonner";

type challengeTableProp = {
    item: ChallengeType
};

export default function ChallengeItem ({item}: challengeTableProp) {
    const handleDelete = async () => {
        if (confirm("Are you sure you want to delete this challenge?")) {
            const res = await deleteChallenge(item.id);
            if (res.success) {
                toast.success("Challenge deleted successfully");
            } else {
                toast.error(res.error || "Failed to delete challenge");
            }
        }
    };

    return (
        <tr>
            <td className="border-2 border-slate-200 text-center h-14">
                {item.title}
            </td>
            <td className="border-2 border-slate-200 text-center h-14">
                {item.category}
            </td>
            <td className="border-2 border-slate-200 text-center h-14">
                {item.level}
            </td>
            <td className="border-2 border-slate-200 text-center h-14">
                {item.createdAt}
            </td>
            <td className="border-2 border-slate-200 text-center h-14">
                <Link href={`/challenge-form-edit/${item.id}`} className=" inline-flex items-center px-3 h-10 bg-cla-primary mx-1 rounded-sm cursor-pointer">
                    <BsFillPencilFill color="white" /> 
                </Link>
                <button onClick={handleDelete} className="px-3 h-10 bg-red-500 mx-1 rounded-sm cursor-pointer">
                    <BsTrashFill color="white" />
                </button>
            </td>
        </tr>
    );
};