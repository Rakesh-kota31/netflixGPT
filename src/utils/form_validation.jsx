
export const validate = (email, password) => {
    const email_pattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const password_pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

    if (email_pattern.test(email)){
        if(password_pattern.test(password)){
            return null;
        }
        else{
            return "Password doesn't match the requirement";
        }
    }
    else
    {
        return "Email is wrong";
    }
}