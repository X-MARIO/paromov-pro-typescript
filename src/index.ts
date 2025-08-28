type User = {
    readonly id: number;
    readonly name: string;
}

const users: User[] = [
    {
        id: 1,
        name: 'Pavel'
    },
    {
        id: 2,
        name: 'Sasha'
    }
]

type OnlyStringObjectKeys<T> = {
    [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];

function sortByStringKey<T extends Record<string, any>>(objs: T[], key: OnlyStringObjectKeys<T>): T[] {
    return [...objs].sort((a, b) => a[key].localeCompare(b[key]));
}

const sortedUsers = sortByStringKey(users, 'name');