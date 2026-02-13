// Password strength analyzer
function checkStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;

    if (score <= 2) return "❌ Weak";
    if (score <= 4) return "⚠ Medium";
    return "✅ Strong";
}

// SHA-256 encryption
async function encrypt(password) {
    const encoded = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
}

// Registration
async function register() {
    const user = document.getElementById("regUser").value;
    const pass = document.getElementById("regPass").value;

    const strength = checkStrength(pass);
    document.getElementById("strength").innerText =
        "Password Strength: " + strength;

    if (strength.includes("Weak")) {
        return;
    }

    const encryptedPass = await encrypt(pass);
    localStorage.setItem(user, encryptedPass);

    alert("Registration Successful!");
}