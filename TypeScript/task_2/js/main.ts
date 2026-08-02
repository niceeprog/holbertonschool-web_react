export interface DirectorInterface {
  workFromHome(): string;
  getCoffeeBreak(): string;
  workDirectorTasks(): string;
}

export interface TeacherInterface {
  workFromHome(): string;
  getCoffeeBreak(): string;
  workTeacherTasks(): string;
}

export class Director implements DirectorInterface {
  workFromHome = (): string => 'Working from home';
  getCoffeeBreak = (): string => 'Getting a coffee break';
  workDirectorTasks = (): string => 'Getting to director tasks';
}

export class Teacher implements TeacherInterface {
  workFromHome = (): string => 'Cannot work from home';
  getCoffeeBreak = (): string => 'Cannot have a break';
  workTeacherTasks = (): string => 'Getting to work';
}

export function createEmployee(salary: number | string): Director | Teacher {
  const numericSalary = typeof salary === 'string' ? parseFloat(salary) : salary;
  return numericSalary < 500 ? new Teacher() : new Director();
}


export function isDirector(employee: Director | Teacher): employee is Director {
  return employee instanceof Director;
}

export function executeWork(employee: Director | Teacher): string {
  return isDirector(employee)
    ? employee.workDirectorTasks()
    : employee.workTeacherTasks();
}

export type Subjects = 'Math' | 'History';

const SUBJECT_MESSAGES: Record<Subjects, string> = {
  Math: 'Teaching Math',
  History: 'Teaching History',
};

export function teachClass(todayClass: Subjects): string {
  return SUBJECT_MESSAGES[todayClass];
}

console.log(teachClass('Math'));
console.log(teachClass('History'));