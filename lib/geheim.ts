import {createDecipheriv, scryptSync} from "node:crypto";

/*
 * De geheime boodschap staat hier versleuteld. Alleen met de juiste code in de
 * environment variable GEHEIME_CODE kan de server hem ontsleutelen. De code
 * zelf staat nergens in de repository.
 *
 * Eigen boodschap of code? Draai: node scripts/versleutel.mjs "code" "boodschap"
 */
const VERSLEUTELD = {
    salt: "3xr2ZQpLEi7lthB/PwIZIg==",
    iv: "ER4uwWCXXcFs8Npm",
    tag: "eW6PNErYQKLpmfwkFQfyzw==",
    data: "sgjLpjKpscanfYKRYiVwfTufZTKhDwFHdyWsTy8ageoK8Eptz4D2JxfvayXn7h6xtve/0bdCLFF5Xd6+EymP5TsJLsi9wgdoILxw3InLH/Wg8cyPI53+SI9OJgaKBUtvTSfzwD+96+c4m3PLvL5SpZ3pqSsY4WJ/Wq4JuTyF1gSJzpYs8WZJjGd0ISAKI64tfg=="
};

export type GeheimResultaat =
    | { ontgrendeld: true; boodschap: string }
    | { ontgrendeld: false; melding: string };

export function ontsleutelGeheim(code: string | undefined): GeheimResultaat {
    if (!code) {
        return {ontgrendeld: false, melding: "De environment variable GEHEIME_CODE is niet ingesteld."};
    }

    try {
        const sleutel = scryptSync(code, Buffer.from(VERSLEUTELD.salt, "base64"), 32);
        const decipher = createDecipheriv("aes-256-gcm", sleutel, Buffer.from(VERSLEUTELD.iv, "base64"));
        decipher.setAuthTag(Buffer.from(VERSLEUTELD.tag, "base64"));
        const boodschap = Buffer.concat([
            decipher.update(Buffer.from(VERSLEUTELD.data, "base64")),
            decipher.final(),
        ]).toString("utf8");
        return {ontgrendeld: true, boodschap};
    } catch {
        // Met een verkeerde code klopt de authenticatietag niet en faalt het ontsleutelen.
        return {ontgrendeld: false, melding: "GEHEIME_CODE is ingesteld, maar de code klopt niet."};
    }
}
