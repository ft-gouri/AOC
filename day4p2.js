const hasAdjacentDigits = (password) => {
    for (let index = 0; index < password.length - 1; index++) {
        if (
            password[index] === password[index + 1] &&
            password[index] !== password[index - 1] &&
            password[index + 1] !== password[index + 2]
        ) {
            return true;
        }
    }

    return false;
};

const neverDecreases = (password) => {
    for (let index = 0; index < password.length - 1; index++) {
        if (password[index] > password[index + 1]) {
            return false;
        }
    }

    return true;
};

const isValidPassword = (password) => {
    const digits = String(password);

    return hasAdjacentDigits(digits) && neverDecreases(digits);
};

const countPasswords = (start, end) => {
    let count = 0;

    for (let password = start; password <= end; password++) {
        if (isValidPassword(password)) {
            count++;
        }
    }

    return count;
};

console.log(countPasswords(240920, 789857));
