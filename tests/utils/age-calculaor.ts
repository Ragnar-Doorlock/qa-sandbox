export function calculateAge(dob: string, today: string = new Date().toLocaleDateString('en-CA')): number {
    const [birthYear, birthMonth, birthDay] = dob.split('-').map(Number);
    const [year, month, day] = today.split('-').map(Number);

    let age = year - birthYear;

    const hadBirthdayThisYear = month > birthMonth || (month === birthMonth && day >= birthDay);
    if (!hadBirthdayThisYear) {
        age -= 1;
    }

    return age;
}
