export type TestsArray = {
    type: "number" | "string",
    value: number,
    name: string, 
    output: number,
    weight: number
}

export type ChallengeType = {
    id: string,
    title: string,
    category: string,
    description: string
    level: "easy" | "medium" | "hard",
    code: object,
    tests: TestsArray[],
    createdAt: string
};