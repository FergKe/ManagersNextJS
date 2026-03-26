import ChallengeItem from "./ChallengeItem";
import { ChallengeType } from "@/app/types/types";
import { getChallenges } from "@/app/actions/challengeActions";

export default async function ChallengesList() {
    const challenges: ChallengeType[] = await getChallenges();

    return (
        <div className="flex-1 min-h-0 overflow-y-auto shadow rounded-b-lg">
            <table className="w-full table-fixed">
                <thead>
                    <tr>
                        <th className="font-normal text-left px-2 h-10 w-34 text-slate-600">
                            Title
                        </th>
                        <th className="font-normal text-left px-2 h-10  text-slate-600">
                            Category
                        </th>
                        <th className="font-normal text-left px-2 h-10  text-slate-600">
                            Difficulty
                        </th>
                        <th className="font-normal text-left px-2 h-10  text-slate-600">
                            Created at
                        </th>
                        <th className="font-normal text-left px-2 h-10 text-slate-600">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {challenges.map((challenge: ChallengeType) => <ChallengeItem item={challenge} key={challenge.id} />)}
                    <tr>
                        <td colSpan={5} className="text-center font-noto text-slate-600 span h-12">
                            Your challenges list
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};