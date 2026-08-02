
declare const MajorCreditBrand: unique symbol;
declare const MinorCreditBrand: unique symbol;

export type MajorCredits = {
  credits: number;
  readonly [MajorCreditBrand]: typeof MajorCreditBrand;
};

export type MinorCredits = {
  credits: number;
  readonly [MinorCreditBrand]: typeof MinorCreditBrand;
};


export const createMajorCredits = (credits: number): MajorCredits =>
  ({ credits }) as MajorCredits;

export const createMinorCredits = (credits: number): MinorCredits =>
  ({ credits }) as MinorCredits;


export function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return createMajorCredits(subject1.credits + subject2.credits);
}

export function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return createMinorCredits(subject1.credits + subject2.credits);
}