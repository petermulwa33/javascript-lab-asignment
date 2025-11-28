function createLoginTracker(userinfo){

    let attemptCount = 0;

    const loginatempt = (passordAtempt) => {
        attemptCount++;

        if (passordAtempt > 3) {
            return `User ${userinfo.username} is locked out after ${attemptCount} failed login attempts.`;

        }

        if (passordAtempt === userinfo.passord) {
            return "login successful";
            
         } else {
                return `attempt ${attemptCount}: incorrect password ,login failed.`;

         }
    };
    return loginatempt;

}

const userinfo = {
    username: "peter",
    passord: 1234
};

const login = createLoginTracker(userinfo);

console.log(login(1111));
console.log(login(2222));
console.log(login(1234));

