import { Interest } from "./interests.type";
import { Occupation } from "./occupation.type";

type ValidUser = {
    firstName: string,
    lastName: string,
    dob: string,
    occupation: Occupation,
    interests: Interest[],
}

export const validUser: ValidUser = {
    firstName: 'Noname',
    lastName: 'Anon',
    dob: '2001-09-11',
    occupation: 'Engineer',
    interests: [
        'manual',
        'automation',
        'performance',
        'localization',
        'api',
    ],
};
