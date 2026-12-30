// citoyen.ts

import * as zz from 'zod';

const zCitoyen = zz.object({
	familyNameCurrent: zz.string().trim().min(1),
	familyNameBirth: zz.string().trim().min(1),
	firstName: zz.string().trim().min(1),
	otherName: zz.string().trim().min(1),
	birthDate: zz.iso.date(),
	birthCountry: zz.string().trim().min(1),
	birthCity: zz.string().trim().min(1),
	residenceCity: zz.string().trim().min(1),
	residenceRegistrationDate: zz.iso.date()
});

type tCitoyen = zz.infer<typeof zCitoyen>;

const cCitoyen0: tCitoyen = {
	familyNameCurrent: '',
	familyNameBirth: '',
	firstName: '',
	otherName: '',
	birthDate: '1900-01-01',
	birthCountry: '',
	birthCity: '',
	residenceCity: '',
	residenceRegistrationDate: '1900-01-01'
};

const zErrField = zz.object({
	familyNameCurrent: zz.boolean(),
	familyNameBirth: zz.boolean(),
	firstName: zz.boolean(),
	otherName: zz.boolean(),
	birthDate: zz.boolean(),
	birthCountry: zz.boolean(),
	birthCity: zz.boolean(),
	residenceCity: zz.boolean(),
	residenceRegistrationDate: zz.boolean()
});

type tErrField = zz.infer<typeof zErrField>;

const cErrField0: tErrField = {
	familyNameCurrent: false,
	familyNameBirth: false,
	firstName: false,
	otherName: false,
	birthDate: false,
	birthCountry: false,
	birthCity: false,
	residenceCity: false,
	residenceRegistrationDate: false
};

interface tValidCitoyen {
	ok: boolean;
	errMsg: string;
	errField: tErrField;
	citoyen: tCitoyen;
}

const cValidCitoyen0: tValidCitoyen = {
	ok: true,
	errMsg: '',
	errField: cErrField0,
	citoyen: cCitoyen0
};

function validCitoyen(
	iFamilyNameCurrent: string,
	iFamilyNameBirth: string,
	iFirstName: string,
	iOtherName: string,
	iBirthDate: string,
	iBirthCountry: string,
	iBirthCity: string,
	iResidenceCity: string,
	iResidenceRegistrationDate: string
): tValidCitoyen {
	const tmpCitoyen: tCitoyen = {
		familyNameCurrent: iFamilyNameCurrent,
		familyNameBirth: iFamilyNameBirth,
		firstName: iFirstName,
		otherName: iOtherName,
		birthDate: iBirthDate,
		birthCountry: iBirthCountry,
		birthCity: iBirthCity,
		residenceCity: iResidenceCity,
		residenceRegistrationDate: iResidenceRegistrationDate
	};
	const zodVal = zCitoyen.safeParse(tmpCitoyen);
	const rValidCitoyen = structuredClone(cValidCitoyen0);
	if (!zodVal.success) {
		rValidCitoyen.ok = false;
		rValidCitoyen.errMsg = zz.prettifyError(zodVal.error);
	} else {
		rValidCitoyen.citoyen = zodVal.data;
	}
	// additional validations
	let err2 = false;
	if (iFamilyNameCurrent === '') {
		rValidCitoyen.errField.familyNameCurrent = true;
		err2 = true;
	}
	if (iFamilyNameBirth === '') {
		rValidCitoyen.errField.familyNameBirth = true;
		err2 = true;
	}
	if (iFirstName === '') {
		rValidCitoyen.errField.firstName = true;
		err2 = true;
	}
	if (iOtherName === '') {
		rValidCitoyen.errField.otherName = true;
		err2 = true;
	}
	if (iBirthDate === '') {
		rValidCitoyen.errField.birthDate = true;
		err2 = true;
	}
	if (iBirthCountry === '') {
		rValidCitoyen.errField.birthCountry = true;
		err2 = true;
	}
	if (iBirthCity === '') {
		rValidCitoyen.errField.birthCity = true;
		err2 = true;
	}
	if (iResidenceCity === '') {
		rValidCitoyen.errField.residenceCity = true;
		err2 = true;
	}
	if (iResidenceRegistrationDate === '') {
		rValidCitoyen.errField.residenceRegistrationDate = true;
		err2 = true;
	}
	if (err2) {
		rValidCitoyen.ok = false;
	}
	return rValidCitoyen;
}

export type { tCitoyen, tErrField, tValidCitoyen };
export { zCitoyen, zErrField, cErrField0, cCitoyen0, cValidCitoyen0, validCitoyen };
