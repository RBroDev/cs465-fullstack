export interface Trip {
    id: number, // Internal primary key in MongoDB
    code: string,
    name: string,
    length: string,
    start: Date,
    resort: string,
    perPerson: number,
    image: string,
    description: string
}